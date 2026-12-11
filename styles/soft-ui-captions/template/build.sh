#!/bin/sh
# Whole pipeline: plates -> frames -> sound -> Instagram mp4.  usage: sh build.sh [output.mp4]
set -e
cd "$(dirname "$0")"
OUT="${1:-output_instagram.mp4}"
python3 prep.py
python3 render.py 4
python3 mix.py
ffmpeg -v error -y -framerate 30 -i frames/%05d.jpg -i audio/mix.wav -c:v libx264 -profile:v high -level 4.2 -crf 16 -maxrate 16M -bufsize 32M \
  -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$OUT"
echo "wrote $OUT"
