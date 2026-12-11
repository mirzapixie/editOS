#!/bin/bash
# usage: make_video.sh <frames_dir> <out.mp4> [ref.mp4 for side-by-side]
# frames are even-numbered PNGs (animated on twos) -> 30 fps H.264; optional side-by-side with the reference + ref audio
set -e; FR=$1; OUT=$2; REF=$3
ffmpeg -v error -y -framerate 15 -pattern_type glob -i "$FR/f*.png" -vf "fps=30,format=yuv420p" -c:v libx264 -crf 18 "$OUT.silent.mp4"
if [ -n "$REF" ]; then
  ffmpeg -v error -y -i "$OUT.silent.mp4" -i "$REF" -filter_complex "[0:v]scale=720:1280[a];[1:v]scale=720:1280[b];[a][b]hstack=inputs=2[v]" -map "[v]" -map 1:a -c:v libx264 -crf 20 -c:a aac -shortest "${OUT%.mp4}_vs_reference.mp4"
  ffmpeg -v error -y -i "$OUT.silent.mp4" -i "$REF" -map 0:v -map 1:a -c:v copy -c:a aac -shortest "$OUT"
else mv "$OUT.silent.mp4" "$OUT"; fi
rm -f "$OUT.silent.mp4"
