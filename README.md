# Rohan Engine

Fresh engine for Rohan's animated story Shorts. **Base = SpiritReels, complete.**
Nothing was removed or replaced — only added.

## Base kept (SpiritReels, GPL-3.0)
- Walking / running / fighting / basic animations (`engine/people.js` pose system:
  walk, run, punch, kick, block, stagger, combo, beam, teleport, powerup, …)
- Character maker + accessories (`engine/custom.js`, `studio.js`, `maker.js`) —
  create people from accessories, do not use predefined characters as-is
- Script format (`[place= time= who= do= mood= fx= cam=] line`), director, beats
- Audio: Kokoro voice, music, SFX (`voice/`, `music/`, `engine/music.js` in full repo)
- Town set, aura/fx, items, CC0 textures (`assets/`, Poly Haven)

## Added (the missing part: lighting)
- `engine/lighting.js` — additive layer only:
  - Soft shadows (PCFSoft, 4096 map, radius), ACES filmic tone mapping
  - Rim/back light (character separation), warm bounce practical
  - Air layer: drifting dust/firefly particles catching light
  - Colour grade + vignette overlay per mood (dusk/day/night/blood)
  - Glow sprites (bloom substitute, additive halos for lamps/aura)
- `engine/scene.js` patched with 3 additive lines (import, addLighting, grade)
- `demo.html` — 10s proof: custom characters walk in, face-off, fight
  (punch/block/kick/stagger), power-up aura + ring, dusk street with lamps,
  lit windows, gate, trees, crates; sun + rim + fog + air + grade; captions
- `render-demo.cjs` — headless frame renderer (CDP, 24fps)

## Katha layers mapping
Shapes = town/set geometry · Clay = cloth/brick/wood CC0 textures ·
Sun = directional + hemi + rim + bounce · Colour = grade/vignette ·
People = custom accessory characters · Air = fog + particles ·
Camera = script cam tags / push-in

## Run
```
python3 -m http.server 8791
# open http://localhost:8791/  (SpiritReels studio, full base)
# open http://localhost:8791/demo.html?t=6  (lighting demo frame)
node render-demo.cjs   # render demo frames
```

## Licence
GPL-3.0 (see LICENSE). SpiritReels by Aryanbhagat23. If this engine is
distributed, source must be shared. Videos made with it are Rohan's.
Textures CC0 Poly Haven; voice Kokoro Apache-2.0 (see CREDITS.md).
Town/Roblox character textures were NOT copied in (licence); characters are
created from SpiritReels accessories instead.

## Honest limits
- Demo rendered software WebGL (swiftshader), 540×960 upscaled to 1080×1920
- Glow is sprite halos, not true bloom post-processing
- Demo audio is pad+SFX; full Kokoro voice lives in the base studio app
- Animation is SpiritReels pose system (good basics, not mocap/keyframed acting)
