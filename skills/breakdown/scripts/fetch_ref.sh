#!/bin/bash
# Breakdown step 0: get the reference and probe it.
# usage: fetch_ref.sh <url | local file> <job_dir>
# Writes job_dir/ref/source.mp4, ref/audio.wav (if the reel has sound), ref/probe.txt, ref/frames/0001.png... (every frame).
# Instagram / Pinterest / YouTube go through yt-dlp. If the cloud is blocked (login wall, 403), download on Sarath's Mac
# (yt-dlp there, or the Pinterest v1.pinimg.com/videos/.../720w.mp4 link) and pass the local file instead.
set -euo pipefail
SRC=$1; JOB=$2; mkdir -p "$JOB/ref"; OUT="$JOB/ref/source.mp4"
if [ -f "$SRC" ]; then cp "$SRC" "$OUT"
else
  command -v yt-dlp >/dev/null || { echo "yt-dlp missing: pip install yt-dlp"; exit 2; }
  yt-dlp -q --no-playlist -f "bv*+ba/b" --merge-output-format mp4 -o "$OUT" "$SRC" \
    || { echo "download failed: fetch it on the Mac and pass the file"; exit 3; }
fi
P=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=width,height,r_frame_rate,nb_read_frames -of csv=p=0 "$OUT")
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")
A=$(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 "$OUT" | head -1)
echo "size,fps,frames: $P | duration $D s | audio: ${A:-none}" | tee "$JOB/ref/probe.txt"
[ -n "$A" ] && ffmpeg -v error -y -i "$OUT" -vn -ac 2 -ar 48000 "$JOB/ref/audio.wav"
mkdir -p "$JOB/ref/frames"; ffmpeg -v error -y -i "$OUT" -vsync 0 "$JOB/ref/frames/%04d.png"
# "on twos" check: share of frames that repeat the previous one (≈0.5 means 15 unique fps inside 30)
python3 - "$OUT" <<'PY' | tee -a "$JOB/ref/probe.txt"
import subprocess, sys, numpy as np
raw = subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-vf','scale=54:96,format=gray','-f','rawvideo','-'])
g = np.frombuffer(raw, np.uint8).reshape(-1, 96, 54).astype(float); d = np.abs(np.diff(g, axis=0)).mean(axis=(1, 2))
rep = float((d < 0.4).mean()); print(f'repeated frames {rep:.0%}' + ('  -> ON TWOS: measure on even frames, animate ours on twos' if rep > .35 else ''))
PY
echo "frames in $JOB/ref/frames (0001.png = frame 0)"
