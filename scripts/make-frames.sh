#!/usr/bin/env bash
# Turns one video into the frame sequence the page scrubs through.
#   npm run frames -- path/to/video.mp4
# Needs ffmpeg. Output: public/frames/d (desktop, 1600px) and public/frames/m
# (phones, 1024px), 12 frames per second, plus src/film.ts with the frame count.
set -euo pipefail

VIDEO="${1:-}"
if [ -z "$VIDEO" ] || [ ! -f "$VIDEO" ]; then
  echo "Usage: npm run frames -- path/to/video.mp4" >&2
  exit 1
fi
command -v ffmpeg >/dev/null || { echo "ffmpeg is not installed" >&2; exit 1; }

FPS=12
cd "$(dirname "$0")/.."
rm -rf public/frames/d public/frames/m
mkdir -p public/frames/d public/frames/m

# Even, 16:9 crop so the Stage's cover-fit maths sees a landscape frame.
ffmpeg -loglevel error -y -i "$VIDEO" \
  -vf "fps=$FPS,crop='min(iw,ih*16/9)':'min(ih,iw*9/16)',scale=1600:-2" \
  -c:v libwebp -quality 78 public/frames/d/c%03d.webp
ffmpeg -loglevel error -y -i "$VIDEO" \
  -vf "fps=$FPS,crop='min(iw,ih*16/9)':'min(ih,iw*9/16)',scale=1024:-2" \
  -c:v libwebp -quality 72 public/frames/m/c%03d.webp

COUNT=$(ls public/frames/d | wc -l | tr -d ' ')
cat > src/film.ts <<TS
/**
 * Describes the frame sequence in public/frames. This file is rewritten by
 * \`npm run frames -- your-video.mp4\`, so you never edit it by hand.
 */
export const FRAME_COUNT = $COUNT;
export const FPS = $FPS;
TS

# Social preview from the first frame.
ffmpeg -loglevel error -y -i public/frames/d/c001.webp -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -q:v 3 public/og.jpg

echo "Done: $COUNT frames at ${FPS} fps ($(awk "BEGIN{printf \"%.1f\", $COUNT/$FPS}") s)."
