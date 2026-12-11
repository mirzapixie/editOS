#!/usr/bin/env bash
# Turn a HeyGen/talking-head cut-out (VP9 with alpha, e.g. cutout.webm from tools/remove_bg) into the
# palette's avatar frame sequence: 30 fps, 1080x1920 RGBA WebP, avatar/f_00000.webp ...
# usage: tools/prep_avatar.sh <cutout.webm> [start_seconds] [frames=307]
set -e
IN="$1"; SS="${2:-0}"; N="${3:-307}"
D="$(cd "$(dirname "$0")/.." && pwd)/avatar"; mkdir -p "$D"; rm -f "$D"/f_*.webp
ffmpeg -v error -y -c:v libvpx-vp9 -ss "$SS" -i "$IN" -vf "fps=30,scale=1080:1920" -frames:v "$N" \
  -c:v libwebp -lossless 0 -quality 82 -pix_fmt yuva420p -start_number 0 "$D/f_%05d.webp"
echo "wrote $(ls "$D" | wc -l) frames to $D"
