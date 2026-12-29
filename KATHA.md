# Katha 7 Layers (additive on SpiritReels base)

SpiritReels stays the complete base engine: script format, director,
town places, people + walking/fighting animation, character maker /
accessories, aura effects, voice, music, captions. **Nothing was removed
or replaced.** The Katha layers only add on top, driven by the script tags
already in every line (`place=`, `time=`, `mood=`, `cam=`, `fx=`).

Build order: shapes → clay → sun → colour → people → air → camera.
Style is surface; layers are the system.

| # | Layer | File | What it adds | Driven by |
|---|-------|------|--------------|-----------|
| 1 | Shapes | `engine/katha/shapes.js` | Prop/set dressing for all 15 places: arch, banners, lanterns, crates, benches, pillars, rugs, plants, rocks, fences — foreground/middle/background for parallax | `place=`, `time=` (lamp glow) |
| 2 | Clay / Material | `engine/katha/clay.js` | CC0 photo textures (brick/wood/planks/stone/grass/denim/cloth + normal maps) and painted canvas cloth for banners/rugs/curtains | used by Shapes |
| 3 | Sun / Lighting | `engine/katha/sun.js` (+ existing `engine/lighting.js`) | Soft shadows, rim/back light, bounce, practical lights, light shafts, exposure per time of day | `time=`, `mood=` |
| 4 | Colour | `engine/katha/colour.js` | Grade scripts: clean day, golden dusk, blue night, blood danger, dream pink, grey storm + mood/place tints, centre glow, vignette | `time=`, `mood=`, `place=` |
| 5 | People | `engine/katha/people.js` | Custom cast presets built from accessories (Aarav/Meera/Ruvan/Sana/Veer, new names, never predefined as-is), expression table for `mood=`/`do=`, contact shadows for hero **and** background cast (one style, same quality) | `mood=`, `do=`, `character:` lines |
| 6 | Air | `engine/katha/air.js` | Fog tightening + particles: dust, fireflies, embers, petals, snow, rain, ash, spores. Deterministic from frame time, so renders repeat exactly | `place=`, `time=`, `fx=` |
| 7 | Camera | `engine/katha/camera.js` | Preset acting for every `cam=` tag: breathing handheld, dolly energy, fov feel, tiny roll on impact cams. Small on purpose — director framing and 9:16 face safety kept | `cam=` |

Orchestrator: `engine/katha/index.js` (`createKatha`). Integration in
`engine/scene.js` is 4 additive lines: import, create after cast/crowd,
`KATHA.apply(...)` at the end of `setup()`, `KATHA.grade(...)` after the
existing lighting grade.

## Custom characters

Create the person from accessories, then use them — never predefined
characters as-is, and custom names must be new (`leo` is already used):

```
character: aarav skin=brown hair=black style=spiky wear=hoodie top=red legs=navy hat=beanie accent=navy badge=bolt size=small voice=boy extra=scarf as=leo
character: ruvan skin=tan hair=red tips=orange style=messy wear=varsity top=black legs=grey size=big voice=tough extra=smirk,scar as=rex
character: sana skin=peach hair=blue tips=cyan style=pony wear=hoodie top=blue legs=white size=small voice=girl extra=lashes,blush,ribbon as=girl
```

## Proof demo

`demo-katha.html` runs a 4-shot script through the real director + scene
(gate dusk → street night rain → arena fight → castle power-up), so every
layer is tag-driven. Render it with:

```
node render-katha-demo.cjs
ffmpeg -framerate 24 -i demo-katha/frames/f%03d.png -c:v libx264 -pix_fmt yuv420p -r 30 demo-katha/final.mp4
```

## Honest limits

- Glow/shafts are additive sprites/cones, not true bloom or volumetrics.
- Camera acting is subtle by design; it does not reframe director shots.
- Contact shadows support, not replace, the real shadow map.
- Air particles are points, not simulated cloth/rain geometry.
- Demo renders software WebGL at 540×960, upscaled in the MP4.
