#!/bin/sh
# editOS install (macOS / Linux). Run once per machine from the repo root:  ./install.sh
set -e
D="$(cd "$(dirname "$0")" && pwd)"; cd "$D"
echo "editOS: installing into $D"
# 1. ffmpeg / ffprobe in bin/ (local copies, the pipeline never uses a global one by accident)
mkdir -p bin
for t in ffmpeg ffprobe; do
  if [ ! -x "bin/$t" ]; then
    if command -v "$t" >/dev/null 2>&1; then ln -sf "$(command -v $t)" "bin/$t"; echo "  $t: linked $(command -v $t)"
    elif command -v brew >/dev/null 2>&1; then brew install ffmpeg && ln -sf "$(command -v $t)" "bin/$t"
    else echo "  $t missing: install ffmpeg (brew install ffmpeg) and run ./install.sh again"; exit 1; fi
  fi
done
# 2. Python venv with the pipeline libs
PY=$(command -v python3.12 || command -v python3.11 || command -v python3)
[ -d .venv ] || "$PY" -m venv .venv
.venv/bin/pip install -q --upgrade pip
.venv/bin/pip install -q -r requirements.txt
# 3. Node tools for the HTML/canvas style engines (headless Chromium renders)
if command -v npm >/dev/null 2>&1; then
  (cd tools && npm install --silent && npx --yes playwright install chromium >/dev/null) || echo "  note: Node/Playwright step failed; style renders need Node 18+ and Playwright Chromium"
else
  echo "  note: Node 18+ not found; needed only for style renders (styles/*/engine/render.mjs)"
fi
chmod +x bin/edos tools/wip.sh
bin/edos doctor || true
echo "editOS ready. Open Claude Code in $D and ask for an edit."
