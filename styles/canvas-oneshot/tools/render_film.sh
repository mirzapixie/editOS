#!/bin/bash
# render_film.sh <film_dir> <out.mp4> [chunks=4]: renders the film in parallel chunks, joins them, muxes vo_film.wav
set -e
K=$(cd "$(dirname "$0")/.." && pwd); F=$(cd "$1" && pwd); OUT=$2; N=${3:-4}; T=$(mktemp -d)
END=$(python3 -c "import re;print(re.search(r'\"end\": ([\d.]+)',open('$F/spec.js').read())[1])")
for i in $(seq 0 $((N-1))); do
  A=$(python3 -c "print(round($END*$i/$N*30)/30)"); B=$(python3 -c "print(round($END*($i+1)/$N*30)/30)")
  (cd "$K/engine" && node render.mjs stage.html "$T/c$i" --spec "$F/spec.js" --range $A,$B > "$T/log$i" 2>&1) &
done; wait
for i in $(seq 0 $((N-1))); do echo "file '$T/c$i/video.mp4'"; done > "$T/list.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$T/list.txt" -c copy "$T/video.mp4"
ffmpeg -y -loglevel error -i "$T/video.mp4" -i "$F/vo_film.wav" -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
echo "wrote $OUT"; grep -h "PAGE ERROR" "$T"/log* || true
