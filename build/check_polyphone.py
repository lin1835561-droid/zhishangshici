#!/usr/bin/env python3
"""纸上山河 · 古诗多音字安检门（事前判音 + 词级替换工具）

用法：
  python build/check_polyphone.py                 # 扫描全部 poems/*/manifest.json
  python build/check_polyphone.py --poem=hua      # 只扫描指定一首诗
  python build/check_polyphone.py --apply "曲项向天歌"  # 输出喂给 edge-tts 的定音文本
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRON_PATH = ROOT / "build" / "pron.json"

# 小学 1~6 年级古诗高频易错多音字表（字 -> 常见读音提示）
POLYPHONES = {
    "曲": "qū(弯曲) / qǔ(歌曲)",
    "还": "huán(归还) / hái(仍然)",
    "朝": "zhāo(早晨) / cháo(朝代/朝向)",
    "重": "chóng(重复/层叠) / zhòng(重量)",
    "降": "xiáng(投降/服输) / jiàng(降落)",
    "似": "sì(似乎/像) / shì(似的)",
    "铺": "pū(铺开) / pù(店铺)",
    "间": "jiān(中间) / jiàn(间隔)",
    "行": "xíng(行走) / háng(行列)",
    "斜": "xié(倾斜；古诗统编版今读 xié)",
    "看": "kàn(看见) / kān(看守)",
    "中": "zhōng(中间) / zhòng(击中)",
    "横": "héng(横竖) / hèng(蛮横)",
    "发": "fā(出发) / fà(头发)",
    "长": "cháng(长短) / zhǎng(生长)",
    "少": "shǎo(多少) / shào(年少)",
    "乐": "lè(快乐) / yuè(音乐)",
    "觉": "jué(觉得) / jiào(睡觉)",
    "泊": "bó(停泊) / pō(湖泊)",
    "数": "shù(数量) / shǔ(数数) / shuò(屡次)",
    "为": "wéi(作为/成为) / wèi(为了/因为)",
    "处": "chù(地方) / chǔ(相处)",
    "相": "xiāng(互相) / xiàng(面相)",
    "当": "dāng(应当/正值) / dàng(当作)",
    "好": "hǎo(美好) / hào(喜爱)",
    "空": "kōng(天空/空荡) / kòng(空隙)",
    "更": "gèng(更加) / gēng(打更/更换)",
    "只": "zhǐ(只有) / zhī(一只)",
    "没": "méi(没有) / mò(淹没)",
    "难": "nán(困难) / nàn(灾难)",
    "转": "zhuǎn(转身) / zhuàn(旋转)",
    "传": "chuán(传递) / zhuàn(传记)",
    "塞": "sài(边塞) / sāi(堵塞) / sè(阻塞)",
    "将": "jiāng(将要) / jiàng(将领)",
    "应": "yīng(应该) / yìng(答应/回应)",
    "卷": "juǎn(卷起) / juàn(画卷)",
    "散": "sàn(分散) / sǎn(松散)",
    "藏": "cáng(躲藏) / zàng(宝藏)",
    "薄": "báo(厚薄) / bó(单薄/迫近)",
    "露": "lù(露水) / lòu(露出)",
    "载": "zài(装载) / zǎi(年/记载)",
    "弹": "tán(弹琴) / dàn(子弹)",
    "干": "gān(干燥/干戈) / gàn(树干)",
    "冠": "guān(帽子) / guàn(冠军)",
    "骑": "qí(骑马) / jì(旧读战骑)",
    "咽": "yè(呜咽) / yàn(吞咽) / yān(咽喉)",
    "鲜": "xiān(新鲜) / xiǎn(稀少)",
    "蒙": "méng(蒙蒙) / mēng(蒙骗)",
    "宿": "sù(住宿) / xiǔ(一宿) / xiù(星宿)",
    "恶": "è(凶恶) / wù(厌恶)",
    "盛": "shèng(茂盛) / chéng(盛放)",
    "禁": "jīn(禁不住) / jìn(禁止)",
    "系": "xì(联系) / jì(系鞋带)",
    "折": "zhé(折断) / shé(折本)",
    "调": "diào(声调) / tiáo(调节)",
    "和": "hé(和平) / hè(唱和)",
    "差": "chā(差别) / chà(差不多) / cī(参差)",
    "几": "jǐ(几个) / jī(几乎)",
    "曾": "céng(曾经) / zēng(姓曾)",
    "分": "fēn(分开) / fèn(分量)",
    "强": "qiáng(强大) / qiǎng(勉强)",
    "阁": "gé(楼阁；「阁笔」同搁 gē)"
}


def load_pron():
    data = json.loads(PRON_PATH.read_text(encoding="utf-8"))
    return data.get("replace", {}), data.get("verified", {})


def apply_pron(text, replace_map):
    out = text
    for k in sorted(replace_map.keys(), key=len, reverse=True):
        out = out.replace(k, replace_map[k])
    return out


def extract_poem_texts(manifest_path: Path):
    m = json.loads(manifest_path.read_text(encoding="utf-8"))
    items = []
    title = m.get("title", "")
    author = m.get("author", "")
    if title:
        items.append(("标题", f"{title}（{author}）" if author else title))
    voices = m.get("voices", {})
    # 重点检查 line*.mp3 / title.mp3 对应的诗句原文，以及所有语音里命中 replace 词组的条目
    for text, rel in voices.items():
        fname = Path(rel).name
        if fname.startswith(("line", "title")):
            items.append((fname, text))
    return m.get("id", manifest_path.parent.name), title, items, voices


def check_text(text, replace_map, verified_map):
    replaced_hits = []
    verified_hits = []
    unresolved = []

    covered = [False] * len(text)

    for word, repl in sorted(replace_map.items(), key=lambda kv: len(kv[0]), reverse=True):
        for m in re.finditer(re.escape(word), text):
            for idx in range(m.start(), m.end()):
                covered[idx] = True
            replaced_hits.append((word, repl))

    for word, py in sorted(verified_map.items(), key=lambda kv: len(kv[0]), reverse=True):
        for m in re.finditer(re.escape(word), text):
            for idx in range(m.start(), m.end()):
                covered[idx] = True
            verified_hits.append((word, py))

    for i, ch in enumerate(text):
        if ch in POLYPHONES and not covered[i]:
            snippet = text[max(0, i - 2):min(len(text), i + 3)]
            unresolved.append((ch, snippet, POLYPHONES[ch]))

    return replaced_hits, verified_hits, unresolved


def main():
    parser = argparse.ArgumentParser(description="古诗多音字安检门")
    parser.add_argument("--poem", help="只检查指定诗 id，如 hua / yonge")
    parser.add_argument("--apply", help="传入一句话，输出替换后喂给 TTS 的文本")
    args = parser.parse_args()

    replace_map, verified_map = load_pron()
    if args.apply is not None:
        print(apply_pron(args.apply, replace_map))
        return 0

    manifests = sorted((ROOT / "poems").glob("*/manifest.json"))
    if args.poem:
        manifests = [p for p in manifests if p.parent.name == args.poem]
        if not manifests:
            print(f"未找到诗目：{args.poem}", file=sys.stderr)
            return 2

    total_unresolved = 0
    for mp in manifests:
        pid, title, items, voices = extract_poem_texts(mp)
        poem_unres = []
        poem_repl = set()
        for label, text in items:
            rh, _, ur = check_text(text, replace_map, verified_map)
            for w, r in rh:
                poem_repl.add(f"{w}→{r}")
            for ch, snip, hint in ur:
                poem_unres.append((label, text, ch, snip, hint))

        # 同时扫描 act/tour 语音里是否含 replace_map 里的词组（提醒生成语音时务必走 pron.json）
        extra_repl = set()
        for text, rel in voices.items():
            for w, r in replace_map.items():
                if w in text:
                    extra_repl.add(f"{Path(rel).name}:{w}→{r}")

        status = "✓ 通过" if not poem_unres else f"✗ 待定音 {len(poem_unres)} 处"
        print(f"[{pid}] 《{title}》 {status}")
        if poem_repl:
            print(f"    已定音替换：{', '.join(sorted(poem_repl))}")
        if extra_repl:
            print(f"    含替换词的语音文件：{', '.join(sorted(extra_repl))}")
        for label, text, ch, snip, hint in poem_unres:
            print(f"    ⚠ [{label}] 「{text}」 中的『{ch}』（片段「{snip}」）未定音 -> {hint}")
            total_unresolved += 1

    print("-" * 56)
    if total_unresolved == 0:
        print("全部通过：所有古诗高频多音字均已定音或核验。")
        return 0
    print(f"拦截：发现 {total_unresolved} 处未定音多音字，请先按统编版课本定音并录入 build/pron.json。")
    return 1


if __name__ == "__main__":
    sys.exit(main())
