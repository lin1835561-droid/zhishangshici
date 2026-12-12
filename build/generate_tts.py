"""Regenerate the voice files listed in the poetry manifests using Edge TTS."""

import argparse
import ast
import asyncio
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

import edge_tts

from check_polyphone import apply_pron, load_pron


ROOT = Path(__file__).resolve().parent.parent
VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+0%"
GOOSE_LINE = "鹅，鹅，鹅。"
NORMALIZE = re.compile(r"[^\u4e00-\u9fffA-Za-z0-9]")
SAY = re.compile(r"""\bsay\s*:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')""")


def spoken_texts(folder, voices):
    """Keep the pauses in older scripts whose manifest keys omit punctuation."""
    punctuated = {}
    for text in voices:
        key = NORMALIZE.sub("", text)
        if text != key:
            punctuated[key] = text
    source = (folder / "poem.js").read_text(encoding="utf-8")
    for literal in SAY.findall(source):
        try:
            text = ast.literal_eval(literal)
        except (SyntaxError, ValueError):
            continue
        punctuated[NORMALIZE.sub("", text)] = text
    return punctuated


def collect(poem_ids, clips, replacements):
    requests = {}
    for poem_id in sorted(set(poem_ids) | set(clips)):
        folder = ROOT / "poems" / poem_id
        manifest = json.loads((folder / "manifest.json").read_text(encoding="utf-8"))
        voices = manifest["voices"]
        punctuated = spoken_texts(folder, voices)
        found = set()
        for text, relpath in voices.items():
            output = (ROOT / relpath).resolve()
            if output.parent != (folder / "voice").resolve() or output.suffix != ".mp3":
                raise ValueError(f"Invalid voice path: {relpath}")
            if poem_id not in poem_ids and output.name not in clips[poem_id]:
                continue
            found.add(output.name)
            spoken = punctuated.get(NORMALIZE.sub("", text), text)
            requests[output] = apply_pron(spoken, replacements)
        missing = clips.get(poem_id, set()) - found
        if missing:
            raise ValueError(f"{poem_id}: unknown clips {', '.join(sorted(missing))}")
    return requests


def trailing_silence(ffmpeg, source):
    """Measure silence at the end by inspecting the reversed audio."""
    probe = subprocess.run([
        ffmpeg, "-hide_banner", "-nostats", "-i", str(source),
        "-af", "areverse,silencedetect=noise=-48dB:d=0.045", "-f", "null", "-"
    ], capture_output=True, text=True, check=True)
    edge = re.search(r"silence_start: ([0-9.]+).*?silence_end: ([0-9.]+)",
                     probe.stderr, re.DOTALL)
    return float(edge[2]) if edge and float(edge[1]) <= 0.001 else 0.0


def set_act_tail(ffmpeg, raw, result):
    silence = trailing_silence(ffmpeg, raw)
    if 0.25 <= silence <= 0.35:
        return raw
    trim = f"areverse,atrim=start={silence:.6f},areverse," if silence else ""
    subprocess.run([
        ffmpeg, "-v", "error", "-i", str(raw), "-af", trim + "apad=pad_dur=0.29",
        "-c:a", "libmp3lame", "-b:a", "48k", str(result)
    ], check=True)
    return result


def join_goose_line(ffmpeg, source, explanation, result):
    """Extract the initial é from three Xiaoxiao readings of 额头."""
    probe = subprocess.run([
        ffmpeg, "-hide_banner", "-nostats", "-i", str(source),
        "-af", "silencedetect=noise=-35dB:d=0.025", "-f", "null", "-"
    ], capture_output=True, text=True, check=True)
    silence = [(float(a), float(b)) for a, b in re.findall(
        r"silence_start: ([0-9.]+).*?silence_end: ([0-9.]+)", probe.stderr, re.DOTALL
    )]
    # Long pauses mark words. The short closure of /t/ follows each vowel.
    vowels = []
    for (before, start), (end, after) in zip(silence, silence[1:]):
        if start - before >= .16 and .11 <= end - start <= .30 and after - end < .16:
            vowels.append((max(0, start - .015), end + .015))
    if len(vowels) != 3:
        raise RuntimeError("Could not isolate three second-tone é syllables")
    cmd = [ffmpeg, "-v", "error", "-i", str(source)]
    if explanation:
        cmd += ["-i", str(explanation)]
    filters = ["[0:a]asplit=3[s0][s1][s2]"]
    for i, (start, end) in enumerate(vowels):
        pause = .25 if i < 2 else (.19 if explanation else .30)
        filters.append(
            f"[s{i}]atrim=start={start:.6f}:end={end:.6f},asetpts=PTS-STARTPTS,"
            f"afade=t=in:d=0.006,afade=t=out:st={end-start-.012:.6f}:d=0.012,"
            f"atempo=0.74,apad=pad_dur={pause}[v{i}]"
        )
    narration = "[1:a]" if explanation else ""
    count = len(vowels) + bool(explanation)
    filters.append(f"[v0][v1][v2]{narration}concat=n={count}:v=0:a=1[out]")
    cmd += ["-filter_complex", ";".join(filters), "-map", "[out]",
            "-c:a", "libmp3lame", "-b:a", "48k", str(result)]
    subprocess.run(cmd, check=True)


async def synthesize(text, rate, raw):
    for attempt in range(5):
        try:
            await edge_tts.Communicate(
                text, VOICE, rate=rate, connect_timeout=25, receive_timeout=24
            ).save(str(raw))
            if raw.stat().st_size < 1000:
                raise RuntimeError("The speech service returned an empty clip")
            return
        except (OSError, RuntimeError, edge_tts.exceptions.EdgeTTSException):
            if attempt == 4:
                raise
            await asyncio.sleep(1.5 * (attempt + 1))


async def render_all(requests, ffmpeg, concurrency):
    gate = asyncio.Semaphore(concurrency)

    async def render(output, text):
        async with gate:
            output.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory(dir=output.parent) as folder:
                raw = Path(folder) / "raw.mp3"
                if output.parent.parent.name == "yonge" and text.startswith(GOOSE_LINE):
                    # In isolation Xiaoxiao lowers the pitch of these vowels even with commas.
                    # Use its spoken second tone in context, with the poem's declarative pauses.
                    carrier = Path(folder) / "carrier.mp3"
                    await synthesize("额头，额头，额头。", "-24%", carrier)
                    rest = text.removeprefix(GOOSE_LINE)
                    explanation = Path(folder) / "explanation.mp3" if rest else None
                    if explanation:
                        await synthesize(rest, RATE, explanation)
                    await asyncio.to_thread(join_goose_line, ffmpeg, carrier, explanation, raw)
                else:
                    await synthesize(text, RATE, raw)
                result = raw
                if output.stem.startswith("act"):
                    result = await asyncio.to_thread(
                        set_act_tail, ffmpeg, raw, Path(folder) / "act.mp3"
                    )
                result.replace(output)
            print(output.relative_to(ROOT).as_posix(), flush=True)

    results = await asyncio.gather(
        *(render(path, text) for path, text in requests.items()), return_exceptions=True
    )
    failed = [(path, result) for path, result in zip(requests, results)
              if isinstance(result, Exception)]
    for path, error in failed:
        print(f"{path.relative_to(ROOT)}: {type(error).__name__}: {error}", file=sys.stderr)
    return not failed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--all", action="store_true", help="Regenerate voices for the entire catalog")
    parser.add_argument("--poem", action="append", default=[], help="Poem ID, repeatable")
    parser.add_argument("--clip", action="append", default=[], metavar="POEM/FILE.mp3")
    parser.add_argument("--ffmpeg", default="ffmpeg")
    parser.add_argument("--jobs", type=int, choices=range(1, 13), default=3)
    args = parser.parse_args()
    clips = {}
    for spec in args.clip:
        poem_id, sep, name = spec.partition("/")
        if not sep or not re.fullmatch(r"[A-Za-z0-9_]+", poem_id) or not re.fullmatch(r"[A-Za-z0-9_]+\.mp3", name):
            parser.error(f"Invalid clip: {spec}")
        clips.setdefault(poem_id, set()).add(name)
    if any(not re.fullmatch(r"[A-Za-z0-9_]+", poem_id) for poem_id in args.poem):
        parser.error("Invalid poem ID")
    if args.all and (args.poem or clips):
        parser.error("--all cannot be combined with --poem or --clip")
    if not args.all and not args.poem and not clips:
        parser.error("Select --all or at least one poem or clip")
    check = [sys.executable, "-X", "utf8", str(ROOT / "build/check_polyphone.py")]
    if args.all:
        subprocess.run(check, check=True)
        catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
        poem_ids = {poem["id"] for poem in catalog["poems"]}
    else:
        poem_ids = set(args.poem)
        for poem_id in sorted(poem_ids | set(clips)):
            subprocess.run([*check, f"--poem={poem_id}"], check=True)
    replacements, _ = load_pron()
    requests = collect(poem_ids, clips, replacements)
    if any(path.stem.startswith("act") or (path.parent.parent.name == "yonge" and text.startswith(GOOSE_LINE))
           for path, text in requests.items()):
        try:
            subprocess.run([args.ffmpeg, "-version"], stdout=subprocess.DEVNULL, check=True)
        except (OSError, subprocess.CalledProcessError) as error:
            parser.error(f"FFmpeg could not start ({error}); pass its executable with --ffmpeg")
    return 0 if asyncio.run(render_all(requests, args.ffmpeg, args.jobs)) else 1


if __name__ == "__main__":
    sys.exit(main())
