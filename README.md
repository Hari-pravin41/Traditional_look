# SVARNA — The Gopuram

Scroll-film storefront built around the lavender-saree temple photo.

- `public/frames` was generated from that photo by zooming a virtual camera: wide, face, earrings, necklace, ring hand.
  Close-ups are softer than a real video, so replace the film when you have one:
  `npm run frames -- my-video.mp4` (needs ffmpeg; rewrites `public/frames`, `src/film.ts`, `public/og.jpg`).
- `public/media/*.webp` are crops of the same photo. Swap in product photos when you have them.
- If a new video lands the jewellery elsewhere, tune `FOCAL` in `src/lib/timeline.ts`.

Run: `npm install` then `npm run dev`.
