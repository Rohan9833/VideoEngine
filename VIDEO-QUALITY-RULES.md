---
name: rohan-video-quality
description: Rohan's personal quality rules for every animated video Jimmy makes for him. Use whenever Rohan asks for an animated/cartoon/Pokemon video, a remake, or says "use my video quality skill" / "follow my list". Covers his 2026-12-10 requests after rejecting a fake-looking V1: realistic detailed trees, road, buildings and person, real-looking Pokemon (Charmander must not look like a monkey), correct Pokeball, running effects, split long stories into parts, take time and render everything with perfection, and get stills approved before full render.
---

# Rohan's Video Quality Rules

Created 2026-12-10 from Rohan's own requests, after he rejected
"The Trainer Who Was Too Late" V1 look-wise. This list is permanent:
apply it to every animated video, without Rohan having to repeat it.
Add new requests to this list whenever Rohan gives them.

## Rohan's requests (his words, 2026-12-10)
1. Trees must not look fake.
2. Road must not look fake.
3. Building must not look fake.
4. Person must not look fake.
5. Pokemon must look real / correct.
6. Pokeball must not look off — it must look correct.
7. Add effects when the player/character is running.
8. Charmander must not look like a monkey.
9. Make long videos in 2 parts (split the story, give each part full time).
10. Take time to render everything with perfection — quality over speed.
11. No slideshow feel — never just 1 object moving on a flat, still screen.
    (Added 2026-12-10 after Part 1 V2 still felt like a slideshow.)
12. Background must also be alive and moving, not a flat still plate.
    (Added 2026-12-10.)
13. If Rohan shows an example video, study and replicate its style/motion
    system for his story. (Added 2026-12-10.)
14. Person must run naturally and look real IN MOTION, not just in a still.
    Weird puppet running = rejected. (Added 2026-12-11 after motion test.)
15. For "The Trainer Who Was Too Late", Rohan chose 2026-12-11: follow the
    downloaded cartoon-3d-short skill EXACTLY — bean-head character in a real
    3D three.js/Remotion world, gliding camera, no captions/HUD. This overrides
    the Skinwalkers HUD/caption style and realistic-person direction for this
    project. Do not abandon the 3D world for flat 2D plates again.
16. Pokemon accuracy is the top fix priority: Rohan approved the v4 skill-style
    motion test 2026-12-11 ("every thing is perfect") EXCEPT "the pokemon looks
    very very bad" — in Part 1/Part 2 make every Pokemon much more species-
    accurate (Charmander lizard/cream belly/tail flame/no ears, Squirtle shell/
    curled tail, Bulbasaur quadruped/bulb/spots, Beedrill stripes/wings/stingers),
    even within bean-head card style. Verify with close-up stills.
17. Voice must sound realistic, not robotic (Rohan, 2026-12-13): use the most
    natural human-sounding narrator voice available (neural TTS over robotic
    Piper), with storyteller delivery — natural pauses, emphasis, varied pace.
    Hindi narration in simple spoken Hindi when Rohan asks for Hindi.
18. Voice must be clearly audible over background (Rohan, 2026-12-13): music/SFX
    low and strongly ducked under narration, voice in front — check on phone-
    speaker levels, not just loudness numbers.

## What each request means in practice
1. **Trees:** layered multi-tone foliage clusters with speckle/detail, bark-textured
   trunks with branches and roots, varied greens, cast shadows, ferns/undergrowth,
   sun rays through leaves, background depth layers. Never a green blob on a stick.
2. **Road/path:** textured surface in perspective — paving slabs with cracks, or dirt
   path with stones, scuffs and edges — plus contact shadows. Never a flat colour strip.
3. **Buildings:** tiled roofs, framed windows with glass, doors, chimneys, signs,
   painted wall texture, ambient occlusion. Interiors: equipment, shelves, screens,
   glass cases, tiled floor, light shafts. Never plain flat boxes.
4. **Person:** correct anime proportions, detailed face/hair, clothing folds, accessories
   (cap, backpack straps, shoes). Real movement: jointed limbs, knees bend, arms swing
   opposite to legs, body bob, feet plant — never sliding/gliding.
5. **Pokemon:** correct anatomy for the species, consistent in every shot.
   Squirtle = blue turtle, brown shell, curled tail. Bulbasaur = green quadruped,
   bulb on back, spots. Beedrill = yellow/black stripes, wings, stingers, compound eyes.
6. **Pokeball:** perfect sphere, red top / white bottom, black centre band,
   concentric centre button, glossy highlight, correct scale in hand, shadow.
7. **Running effects:** dust puffs at feet, speed streaks, sweat drops, wind in
   hair/clothes, leaves kicked up, subtle camera tracking/shake.
8. **Charmander:** orange lizard body, cream segmented belly, short snout with
   nostrils, big eyes, NO round monkey ears, small arms with claws (not long
   monkey arms), sturdy legs, long tail ending in a layered teardrop flame with glow.
9. **2 parts:** if the story is long, split it into Part 1 / Part 2 (or more),
   each with its own full runtime so scenes breathe. Do not crush everything
   into one short rushed video.
10. **Perfection over speed:** take the time it needs. Iterate on stills/frames,
    check every shot critically, fix glitches before delivering. Never rush a
    render just to finish early.
11. **No slideshow:** every shot needs continuous motion — character, camera,
    background and effects all moving together. A single sprite/object moving
    over a flat still background is a failure, even if the still looked good.
12. **Living background:** parallax layers scrolling at different speeds when the
    camera/character moves, trees/leaves swaying, clouds drifting, birds, other
    people/Pokemon moving in the distance, water/grass/light moving, foreground
    elements passing the camera. Background is a world, not a wallpaper plate.
13. **Example video:** when Rohan gives a reference video/link, watch/analyse it
    frame by frame (background motion, camera moves, character animation,
    effects, timing, transitions), write down its motion system, and replicate
    that system with Rohan's own story/characters — do not copy its exact
    footage, script or characters.
14. **Natural running (critical):** true side/three-quarter profile when running
    sideways — never a front-facing sprite puppeted sideways. Full run cycle
    with contact / down / pass / up / flight poses, knees and elbows bending
    naturally, arms swinging opposite to legs, slight forward torso lean,
    head mostly stable (small bob only), hair/clothes/backpack lagging behind.
    Planted foot must move backward at exactly the ground-scroll speed
    (stride length x cadence = scroll speed) — feet sliding/skating or
    mismatched ground speed is the #1 "weird running" tell. Check the cycle
    frame-by-frame at slow speed before delivering; if any pose looks broken,
    redraw it.

## Workflow (mandatory)
0. **Master prompt first (rule 20):** fill `MASTER-PROMPT-TEMPLATE.md`
   in this folder completely — story truth, character sheet, world sheet
   (incl. Rohan's fixed tree once picked), staging/distance, shot list,
   motion rules, negative prompt, style last, QA checklist — and get
   Rohan's approval before stills. A blank/vague section = do not render.
1. **Stills first:** rebuild/create the art, render stills of the key shots
   (at least: main character action, environment, close-up of main Pokemon/character,
   climax effect shot), and show Rohan the stills sheet.
2. **Approval gate:** do NOT render the full video until Rohan approves the look
   from the stills. If he names something fake/off, fix the stills first.
2b. **Motion-test gate:** stills approving the LOOK is not enough — also render a
   short motion test (approx 8-12 seconds, one action shot) showing character +
   camera + living background moving together, and get Rohan's approval on the
   MOTION before rendering full parts. (Added after V2 Part 1 slideshow complaint.)
3. **Then render** each part in full, sequentially (parallel long renders crash).
4. **Verify before delivering:** view sample frames from the final files, check
   duration/resolution/fps, no black/frozen frames, no slideshow feel, audio present.
5. **Label honestly:** if resolution, voice, or detail falls short of what was
   approved, say so plainly in the delivery message — never silently downgrade.

## Reference example Rohan gave (2026-12-10, "Skinwalkers in 100 days", 142s, 720x1280, 30fps)
File: ~/workspace/user/media_library/video/94/94541d9ef3c5eda23d3e05cf94583a0da6b9c810d6cb68a546ac2f2aa8816f72.mp4
Replicate THIS motion system (with Rohan's own story/characters, never its footage/script):
- **Art:** simple flat chibi/vector characters, bold dark outlines, flat colours,
  layered silhouette backgrounds (round tree canopies, pine triangles, city blocks
  with lit windows, moon/stars, fog + spotlight vignette). Detail is LOW — the
  magic is motion density, not realism.
- **Camera never rests:** constant zoom-in / pan / push toward the subject in
  almost every shot; zoom into UI/details for emphasis; cuts every ~2-5 seconds;
  split-screen for choices; flash/zoom transitions.
- **Everything animates in:** titles pop/slide with glow, labels slide in,
  counters count live (days left, budget $ dropping, DNA % rising, sightings,
  missing persons), graphs/waveforms draw live, scan lines sweep faces/bodies,
  money falls, red dots spread across maps, bubbles rise, fog/light shifts,
  characters blink, bob, change expression, walk in/out, crowds multiply,
  question-mark icons pop over heads, doors/locks/shutters animate.
- **HUD/UI always alive:** top-corner counters (DAYS LEFT / BUDGET), status pills,
  breaking-news ticker scrolling at bottom, security-cam grids, analyzer panels.
  Adapt HUD to the story (e.g. Pokemon: TIME LEFT / STARTERS LEFT counters).
- **Captions:** word-by-word / short-phrase captions at bottom centre, bold white
  with black outline, keyword highlighted in colour (yellow/red/green), synced
  to narration. This overrides earlier no-captions defaults when Rohan asks
  to replicate this style.
- **Pacing:** fast narration, a new visual beat every 1-3 seconds, no shot sits
  still while narration continues.

## Never again (V1 mistakes)
- Flat-shaded low-poly primitives for world/characters
- Green-blob trees, flat road strip, plain box buildings
- Monkey-like Charmander, off-model Pokeball
- Sliding/gliding movement, no running effects
- Rendering for hours without Rohan approving the look first

19. War/battle realism (Rohan, 2026-12-14, after Arjuna demo): opponents never stand unrealistically close; research the actual text/event staging before scripting — who is on chariot vs on foot, distance for archery, army/crowd presence, single combat vs army battle, armour/banner/horses. Script must match real war logic and source text, not a staged faceoff.
20. Prompt is the base issue, not style (Rohan, 2026-12-14): every generation starts from a full master prompt — fixed character sheet, fixed tree/world design, ground scale, correct staging/distance, shot-by-shot camera, motion rules, negative prompt, QA checklist. Style (e.g. #16/#60/#79) is only the last surface layer; never prompt style alone.
21. Fixed generation pipeline (Rohan, 2026-12-14): Rohan gives a vague topic -> Agent 1 research finds 10 suitable video topics -> Rohan picks -> Agent 2 very deep complete story research -> Agent 3 writes big ~3-minute extremely detailed prompt -> Agent 4 adds shapes (extremely detailed geometry), clay/material over shapes, sun/lighting/shadow/physics, colour theory + shading in perfect sync, every character fully defined, air + real-world movement, little addons that make blank page real, camera angles/movement. Full spec: PIPELINE.md in this skill folder. Then prompt approval -> stills -> motion test -> render gates.
22. Style selection by Jimmy (Rohan, 2026-12-14): before frame rendering, Jimmy decides which style to choose from all downloaded styles, states number/name + why in master prompt/workspace; Rohan can override before rendering.
23. video-director is a separate agent (Rohan, 2026-12-16): Agent 3 writes his big prompt, then sends it to the video-director agent (uniqaiapp/video-director skill, separate mandatory pass) which returns the final timed-beat storyboard prompt; THAT final prompt is used for Agent 4 + rendering. Agent 3 must not just copy the structure himself. Final rendering always uses our existing workflow, never external Kling/Veo/Wan/Runway unless Rohan asks.
24. Reference lessons — Beanie Mohini + Sohair "Buri Dua" (Rohan, 2026-12-21: "while creating another video remember this"): strong stills first; simple consistent characters; rich face/cloth textures carry simple geometry; dark cinematic colour scripting + vignette/grade hides weak geometry; blurred/layered backgrounds with parallax; slow push-ins/pans, floating particles, fog/glow; close-ups of face/hands/feet/props where it matters; limited hard full-body movement (avoid sliding feet, clipping hair/clothes, continuity changes, backwards walking); big clear captions + voice in front; emotional story with secret, humiliation/danger, mystery, twist and cliffhanger — effects alone do not get views. Never copy reference story/characters/footage.
25. Monsters vs people (Rohan, 2026-12-18/19): monsters angular, edged, detailed and dangerous (v3 approved); human characters smooth and rounded, never pointy/angular, never googly/hideous. Use both libraries together in detailed videos.
26. One character style only (Rohan, 2026-12-21): hero and background characters must all be one style — never mix a realistic model hero with code-built background people. Background characters get the same focus/quality as hero.
27. Sketchfab dropped (Rohan, 2026-12-21): do not use Sketchfab models for his videos — it did not work the way he wanted. Do not re-offer without his direction.
28. English narration (Rohan, 2026-12-21): village story videos — everything in English, all narration and every dialogue. Captions English too.
29. Roblox magic benchmark (Rohan, 2026-12-25, @cahyawihardja "They Thought My Magic Was Weak"): looks good because real Roblox Studio assets — sculpted mesh anime hair, expressive face decals swapped per emotion, painted clothing textures + layered 3D trim, dressed sets, per-scene cinematic lighting/grade, glowing particle magic, close-up 9:16 camera, keyframed acting poses, word captions, humiliation-to-power story. Copy cheap parts first in code: face decals, hair, lighting, close-ups, dressed background, glow effects, captions.

## Rule 30 — Frame QA layer (notmad42 PDF, Rohan 2026-12-29)
Score every key frame /5: thumbnail (readable at 160px), light (one clear key source), colors (loud color 10-15% on subject), shadows (not flat black, detail inside), depth (foreground/midground/background + haze). Any check below 4 = OUT, fix weakest first, re-score. Be honest, no rounding up. Plus scene-uniqueness QA: no repeated scenes/loops, egg breaking only once.

## Rule 31 — Scene script before rendering (Rohan, 2026-12-31)
Before rendering ANY video, first write a complete detailed scene list (scene script) and show it to Rohan. No rendering before this list exists. It must state:
- Total number of scenes in the video
- Every scene in detail, numbered, in order: script line for that scene, place, time of day, mood, who is in the scene, props/creatures, what each character does (movement/action, joints bending), camera angle + camera movement, background (alive/moving elements), light/colors, sound/voice, captions, and how the scene changes to the next scene
- What is unique in each scene (no repeated scene/framing/animation loop)
- Single-time events marked clearly (e.g. stone/egg cracks only once, gate breaks only once)
Format: plain readable text Rohan can read and approve/correct, saved as SCENE-SCRIPT.md in the video folder. Only after this list is written (and Rohan approves or corrects it, when he is in the loop) does rendering start. The render must follow this scene script scene by scene; QA checks the finished video against it.

## Rule 32 — Scene detail depth: objects, seconds, wide shots, distance, detailed mains (Rohan, 2026-12-31)
Expanding Rule 31, every scene script must also have:
- **Object sheets:** every important object (e.g. stone, bangle, coins, gate, heart) explained properly in at least 100 words each: size, shape, material, colour, texture, damage/marks, glow, how it moves, how hands hold it, how it changes scene to scene, close-up details. Same for main characters/creatures.
- **Scene seconds:** every scene states exactly how many seconds it will take (start-end and duration), total runtime added up.
- **Object as main person:** when narration talks about an object, that object is the hero of the frame — biggest, centre, in focus, light on it, camera pushes to it; people become supporting, not covering it.
- **Big area = wide shot first:** scenery/big places start like movies — very wide establishing shot showing full area, then slow zoom/push in to the people. Never start big scenes already close.
- **Real-life distance:** people stand at realistic distance from each other like real life (market crowd spread, opponents far, teacher far from students). Jimmy makes them stand too close — that is wrong. State distances in the scene script (who is how far from whom) and keep gaps, depth layers, empty ground between groups.
- **Very detailed scenes:** every scene explained in very detailed way, no short one-line scene notes.
- **Detailed mains, take time:** beast/monster/dragon and any main-role person are created slowly and very detailed — face, hair/scales, eyes, teeth/claws, clothes/armour, texture, expression changes. Find reference images from Google/image search first, study them, then recreate as close as possible in our style (reference for detail, never copy someone's exact character/footage). Show character/object sheet stills for approval before full render.

## Rule 33 — Voice reference: write for the ear (Signal & Stack, Rohan 2026-12-31)
Rohan's reference: https://youtube.com/shorts/Gj9mZo0VI0o + full tutorial https://www.youtube.com/watch?v=uD1dPVL7Cgk (Signal & Stack; note: ElevenLabs affiliate, narration AI-generated). Use his method for voice from now on:
- Core: robotic voice is usually a script problem, not software. Write for the ear, not the eye. Script is not an essay.
- Short sentences, one idea per sentence.
- Read script aloud (simulate/check) before generating; if a line is hard to say, rewrite it — AI will stumble too.
- Punctuation is pacing control: commas = short pause, periods = longer pause. Deliberate punctuation in voice script, even if captions show clean text.
- Spell out numbers/symbols in words for voice text (ten gold coins, not 10; rupees/dollars written as spoken). Captions may show digits only if Rohan wants.
- Mispronounced names/brands/acronyms: respell phonetically in voice text (e.g. SaaS -> sass), regenerate that line only.
- One consistent narrator voice across videos for channel identity; test voice with our own sample line, not stock demo.
- Generate voice section by section / line by line, never whole long script in one go; listen/check each section for wrong pronunciation, odd pacing, flat lines; fix text first (punctuation/respelling), regenerate that section.
- Voice settings: stability/expressiveness in middle range — too high flat/monotone, too low erratic. Best quality model for final, fast model only for drafts/timing.
- Tool note: reference uses ElevenLabs (paid tiers for commercial use; free tier not for monetized videos per creator). Our default stays free/local voice (Kokoro/neural) applying same script method, unless Rohan explicitly chooses ElevenLabs/paid. Never monetize on a free tier whose terms forbid it; turn on AI label.
- Locked script exception: if Rohan locks exact words, words do not change; apply method only via punctuation-for-voice, line splitting, respelling in voice text, pacing and regeneration — show him any voice-text change.
