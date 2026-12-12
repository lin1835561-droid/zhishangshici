import os, sys, zipfile

base_apk, dex_path, web_root, out_apk = sys.argv[1:5]
assert os.path.isdir(web_root), f"web_root not found: {web_root}"

with zipfile.ZipFile(base_apk, 'r') as zin, zipfile.ZipFile(out_apk, 'w') as zout:
    for item in zin.infolist():
        zout.writestr(item, zin.read(item.filename))
    zout.write(dex_path, 'classes.dex', compress_type=zipfile.ZIP_DEFLATED)
    count = 0
    for r, _, fs in os.walk(web_root):
        for fn in fs:
            full = os.path.join(r, fn)
            rel = os.path.relpath(full, web_root).replace('\\', '/')
            low = fn.lower()
            ctype = zipfile.ZIP_STORED if low.endswith(('.webp', '.mp3', '.png', '.jpg', '.jpeg')) else zipfile.ZIP_DEFLATED
            zout.write(full, 'assets/web/' + rel, compress_type=ctype)
            count += 1

assert count > 1000, f"Too few web asset files packed: {count}"
print(f"Packed {count} web asset files into APK.")
