#!/bin/sh
# Arma el proyecto Android con Capacitor y lo ajusta. Lo usa GitHub Actions; no hace falta en la Mac.
set -eu
cd "$(dirname "$0")/.."
npm run build
[ -d android ] || npx cap add android
res=android/app/src/main/res
# Avisos puntuales aunque el teléfono esté en reposo (la app es un temporizador).
grep -q USE_EXACT_ALARM android/app/src/main/AndroidManifest.xml || \
  sed -i 's#</manifest>#    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />\n</manifest>#' android/app/src/main/AndroidManifest.xml
# Ícono propio y pantalla de arranque del color de la app (sin el logo de Capacitor).
rm -rf "$res"/mipmap-anydpi-v26
for d in "$res"/mipmap-*; do
  for f in ic_launcher.png ic_launcher_round.png ic_launcher_foreground.png; do [ -f "$d/$f" ] && cp www/assets/icon-512.png "$d/$f"; done
done
find "$res" -name splash.png -exec cp tools/android/splash.png {} \;
# Versión del APK desde package.json (0.2.0 → versionCode 200) para que cada APK se instale encima del anterior.
v=$(node -p "require('./package.json').version")
code=$(node -p "'$v'.split('.').reduce((a, n) => a * 100 + +n, 0)")
sed -i "s/versionCode [0-9]*/versionCode $code/; s/versionName \"[^\"]*\"/versionName \"$v\"/" android/app/build.gradle
npx cap sync android
