$ErrorActionPreference = "Stop"

$jdkHome = if ($env:JAVA_HOME) { $env:JAVA_HOME } else { "C:\Program Files\Java\jdk-21" }
$sdkHome = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } elseif ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } else { "$env:LOCALAPPDATA\Android\Sdk" }
$jdk = "$jdkHome\bin"
$bt = "$sdkHome\build-tools\35.0.0"
$androidJar = "$sdkHome\platforms\android-35\android.jar"

$andr = $PSScriptRoot
$proj = Split-Path -Parent $andr
$work = Join-Path $env:TEMP "zssh_apk_build"
$webSrc = Join-Path $proj "dist\web"

if (Test-Path $work) { Remove-Item $work -Recurse -Force }
New-Item -ItemType Directory -Path "$work\res\mipmap-xxhdpi", "$work\src\com\zhishangshanhe\pad", "$work\res-compiled", "$work\classes", "$work\dex" -Force | Out-Null

# 0. Copy sources to ASCII-only work dir (aapt2 on Windows fails on non-ASCII paths)
Copy-Item "$andr\AndroidManifest.xml" "$work\AndroidManifest.xml" -Force
Copy-Item "$andr\src\com\zhishangshanhe\pad\MainActivity.java" "$work\src\com\zhishangshanhe\pad\MainActivity.java" -Force

# 1. Generate clean launcher icon
$iconPath = "$work\res\mipmap-xxhdpi\ic_launcher.png"
@'
from PIL import Image, ImageDraw, ImageFont
img = Image.new('RGBA', (192, 192), (47, 79, 68, 255))
d = ImageDraw.Draw(img)
d.polygon([(0,192),(0,122),(52,82),(112,118),(164,74),(192,98),(192,192)], fill=(79, 122, 102, 255))
d.polygon([(0,192),(0,142),(68,108),(136,144),(192,118),(192,192)], fill=(122, 162, 134, 255))
d.polygon([(0,192),(0,164),(96,142),(192,162),(192,192)], fill=(235, 228, 210, 255))
d.ellipse((128, 26, 166, 64), fill=(232, 174, 96, 255))
d.rounded_rectangle((28, 26, 86, 84), radius=10, fill=(178, 52, 42, 255))
try:
    f = ImageFont.truetype(r'C:\Windows\Fonts\simkai.ttf', 34)
    d.text((40, 36), '诗', fill=(248, 242, 228, 255), font=f)
except Exception:
    pass
img.save(r'$iconPath')
'@ | python -
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 2. Link resources & compile R.java
Write-Host "[1/5] Compiling resources..."
& "$bt\aapt2.exe" compile --dir "$work\res" -o "$work\res-compiled\res.zip"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

& "$bt\aapt2.exe" link `
    -I $androidJar `
    --manifest "$work\AndroidManifest.xml" `
    -o "$work\base.apk" `
    --java "$work\classes" `
    "$work\res-compiled\res.zip"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 3. Compile Java -> DEX
Write-Host "[2/5] Compiling Java & DEX..."
$javaFiles = Get-ChildItem "$work\src", "$work\classes" -Recurse -Filter "*.java" | Select-Object -ExpandProperty FullName
& "$jdk\javac.exe" -encoding UTF-8 --release 11 -classpath $androidJar -d "$work\classes" $javaFiles
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$classFiles = Get-ChildItem "$work\classes" -Recurse -Filter "*.class" | Select-Object -ExpandProperty FullName
& "$bt\d8.bat" --lib $androidJar --min-api 26 --output "$work\dex" $classFiles
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 4. Pack classes.dex + dist/web into APK
Write-Host "[3/5] Packing classes.dex and dist/web into APK..."
python -X utf8 "$andr\pack_apk.py" "$work\base.apk" "$work\dex\classes.dex" "$webSrc" "$work\unsigned.apk"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

# 5. Zipalign & Sign
Write-Host "[4/5] Zipaligning..."
& "$bt\zipalign.exe" -f 4 "$work\unsigned.apk" "$work\aligned.apk"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$keystore = "$work\debug.keystore"
if (Test-Path "$andr\debug.keystore") {
    Copy-Item "$andr\debug.keystore" $keystore -Force
} else {
    & "$jdk\keytool.exe" -genkeypair -keystore $keystore -storepass android -alias zssh -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ZhiShangShanHe,O=Local,C=CN"
    Copy-Item $keystore "$andr\debug.keystore" -Force
}

Write-Host "[5/5] Signing APK..."
$signedAscii = "$work\zhishangshanhe.apk"
& "$bt\apksigner.bat" sign --ks $keystore --ks-pass pass:android --key-pass pass:android --out $signedAscii "$work\aligned.apk"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$finalApk = "$proj\dist\纸上山河-全集.apk"
Copy-Item $signedAscii $finalApk -Force
$szMB = [math]::Round((Get-Item $finalApk).Length / 1MB, 2)
Write-Host "DONE! APK built: $finalApk ($szMB MB)"
