#!/usr/bin/env bash
# Render S1-S2 preview on the Mac from the local Flow stills.
# usage: bash run_mac.sh <dir with the 24 Flow jpg/png stills> <python with Pillow+numpy> <ffmpeg>
set -euo pipefail
J="$(cd "$(dirname "$0")/.." && pwd)"; SRC="$1"; PY="${2:-python3}"; FF="${3:-ffmpeg}"
mkdir -p "$J/assets/flow" "$J/renders"; cp "$SRC"/*.jpg "$SRC"/*.png "$J/assets/flow/" 2>/dev/null || true
rm -rf "$J/renders/_frames"; "$PY" -I "$J/build/render_s1s2.py" "$J" "$J/renders/_frames" --w 1920
"$FF" -v error -framerate 30000/1001 -i "$J/renders/_frames/%04d.png" -c:v libx264 -pix_fmt yuv420p -crf 18 -y "$J/renders/s1s2_v1.mp4"
# side by side: reference panel (top) vs ours (bottom), ref audio, first 120 frames
"$FF" -v error -i "$J/ref/source.mp4" -i "$J/renders/s1s2_v1.mp4" -filter_complex \
 "[0:v]trim=end_frame=120,setpts=PTS-STARTPTS,scale=960:540[a];[1:v]scale=960:540[b];[a][b]vstack[v]" \
 -map "[v]" -map 0:a? -t 4.0 -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -y "$J/renders/s1s2_vs_reference_v1.mp4"
"$FF" -v error -i "$J/renders/s1s2_vs_reference_v1.mp4" -vf "select='not(mod(n\,8))',scale=480:-2,tile=5x3" -frames:v 1 -y "$J/renders/s1s2_vs_reference_sheet_v1.jpg"
echo done "$J/renders"
