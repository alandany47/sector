#!/bin/sh
# Baja las 2 fotos de cada ejercicio de www/js/data.js desde free-exercise-db (Unlicense)
# y las guarda como WebP de 480 px en www/assets/ej/. Uso: sh tools/fotos.sh
set -eu
cd "$(dirname "$0")/.."
tmp=$(mktemp -d); mkdir -p www/assets/ej
base=https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises
for id in $(grep -o "e('[^']*'" www/js/data.js | cut -d"'" -f2); do
  for n in 0 1; do
    out="www/assets/ej/$id-$n.webp"; [ -f "$out" ] && continue
    curl -sSfL -o "$tmp/x.jpg" "$base/$id/$n.jpg"
    cwebp -quiet -resize 480 0 -q 72 "$tmp/x.jpg" -o "$out"
  done
done
rm -rf "$tmp"; ls www/assets/ej | wc -l; du -sh www/assets/ej
