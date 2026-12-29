# QA Layer — Rule 30 (notmad42, Rohan 2026-12-29)

Score every key frame /5:
- **Thumbnail** — readable at 160px
- **Light** — one clear key source
- **Colors** — loud color 10–15% on subject
- **Shadows** — not flat black, detail inside
- **Depth** — foreground/midground/background + haze

Any check below 4 = **OUT**. Fix weakest first, re-score. Be honest, no rounding up.

Plus scene-uniqueness QA (`egg-video/qa-unique.py`):
- Per-beat perceptual-hash similarity vs previous beat and vs all earlier beats (caption band excluded)
- Within-beat start-vs-end change (no frozen loops)
- Egg breaking exactly once (line 18 hatch); other beasts revealed already-out beside intact eggs
- Native 9:16, captions in safe area, audio 48kHz stereo loud in every 10s block

Staging rule: drive scenes by line index with a unique camera/position/motion
per beat (`engine/katha/beasts.js` CAM storyboard), never text-regex stages
that repeat the same framing across sentences.
