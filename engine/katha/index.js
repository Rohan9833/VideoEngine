// Katha 7 Layers — orchestrator (additive only).
//
// SpiritReels base stays complete: script format, director, town places,
// people + walking/fighting pose(), character maker/accessories, aura fx,
// audio/voice/captions. Nothing is removed or replaced. These layers only
// ADD on top, driven by the script tags already in every line:
//   place= -> Shapes dressing + Colour place tint + Air preset
//   time=  -> Sun script + Colour script + lamp/air choice
//   mood=  -> Colour mood shift + Sun boost + People expression table
//   cam=   -> Camera preset acting
//   fx=    -> Air weather (rain/snow/embers/petals)
//
// Order matters (Rohan's Katha plan): shapes -> clay -> sun -> colour ->
// people -> air -> camera. Style is surface; layers are the system.
import { makeClay } from './clay.js'
import { createShapes } from './shapes.js'
import { createSun } from './sun.js'
import { createColour } from './colour.js'
import { createPeople } from './people.js'
import { createAir } from './air.js'
import { createCamera } from './camera.js'

export { CUSTOM_CAST, EXPRESSIONS, expressionFor } from './people.js'
export { COLOUR_SCRIPTS, colourScript } from './colour.js'
export { SUN_SCRIPTS } from './sun.js'
export { AIR_PRESETS, airPresetFor } from './air.js'
export { CAMERA_PRESETS, cameraPreset } from './camera.js'

export const KATHA_LAYERS = [
  '1 Shapes — prop/set dressing per place=',
  '2 Clay — CC0 + painted material textures',
  '3 Sun — time=/mood= lighting scripts, practicals, shafts',
  '4 Colour — grade scripts per time=/mood=/place=',
  '5 People — custom cast, expressions, contact shadows',
  '6 Air — fog + dust/fireflies/embers/petals/snow/rain',
  '7 Camera — cam= preset breathing/dolly/fov/roll'
]

export function createKatha({ S, R, IM, lighting, cam } = {}) {
  const clay = makeClay(IM || {})                    // 2 Clay (materials first for shapes)
  const shapes = createShapes(S, clay)               // 1 Shapes
  const sun = createSun(S, R, lighting)              // 3 Sun
  const colour = createColour()                      // 4 Colour
  const people = createPeople(S)                     // 5 People
  const air = createAir(S)                           // 6 Air
  const camera = createCamera()                      // 7 Camera
  let current = {}
  return {
    layers: KATHA_LAYERS, clay, shapes, sun, colour, people, air, camera,
    // Call once per frame from scene.js setup(), after the base director
    // has placed people/camera for the shot. ctx: {cast, crowd, fx}
    apply(shot, t, u = 0, ctx = {}) {
      current = shot || {}
      shapes.apply(current, t)
      sun.apply(current, t)
      people.apply(ctx.cast || {}, ctx.crowd || [], current, t)
      air.apply(current, t, ctx.fx || {})
      if (cam) camera.apply(cam, current, t, u)
      return current
    },
    // Call over the final 2D canvas, after the existing lighting grade.
    grade(g2, W, H, shot = current) { colour.grade(g2, W, H, shot) }
  }
}
