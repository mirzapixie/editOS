#!/usr/bin/env bash
# Builds the sound kit used by mix.py with earshot (github.com/Leonxlnx/earshot, MIT): sounds are rendered from code, no models, no network after the clone.
# Usage: bash setup_audio.sh <kit_dir>
set -e
KIT="${1:?kit dir}"; WORK="${EDITOS_CACHE:-$HOME/.cache/editos}"; mkdir -p "$WORK" "$KIT"
[ -d "$WORK/earshot/.git" ] || GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/Leonxlnx/earshot "$WORK/earshot"
[ -x "$WORK/es-venv/bin/earshot" ] || { python3 -m venv "$WORK/es-venv"; "$WORK/es-venv/bin/pip" install -q numpy scipy soundfile soxr librosa pyloudnorm scikit-learn pillow matplotlib; "$WORK/es-venv/bin/pip" install -q --no-deps -e "$WORK/earshot"; }
E="$WORK/es-venv/bin/earshot"
"$E" kit init --preset crisp -o "$KIT/kit.json"
"$E" kit render "$KIT/kit.json" --out "$KIT/_k" && cp -r "$KIT/_k/." "$KIT/" && rm -rf "$KIT/_k"
"$E" sfx render pro_riser/air_gate -o "$KIT/riser.wav" --dur 0.7
"$E" sfx render glitch/chirp -o "$KIT/glitch.wav" --dur 0.38
echo "kit ready: $KIT (roles: $(python3 -c "import json;print(', '.join(json.load(open('$KIT/kit.lock.json'))['roles']))"))"
