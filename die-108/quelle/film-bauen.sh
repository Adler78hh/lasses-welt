#!/bin/bash
# Baut ../die-108.mp4. Braucht node mit playwright, python3 mit numpy, ffmpeg.
set -e; cd "$(dirname "$0")"; T="${1:-$(mktemp -d)}"
for i in 0 1 2 3; do node bilder.js "$T" $i 4 & P="$P $!"; done; for p in $P; do wait $p; done
python3 ton.py "$T/klang.json" "$T/ton.wav"
ffmpeg -y -loglevel error -framerate 24 -i "$T/%05d.jpg" -i "$T/ton.wav" -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart -shortest ../die-108.mp4
