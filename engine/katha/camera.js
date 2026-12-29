// Katha Layer 7 — CAMERA (additive presets).
// Base scene.js already frames every cam= tag (push/close/low/wide/...).
// This layer only adds the acting on top: breathing handheld, push energy,
// fov feel per preset, tiny roll on impact cams. Small on purpose: faces
// stay in the 9:16 safe area and nothing reframes the director's shot.
export const CAMERA_PRESETS = {
  push:      { fov: -2, breathe: .05, dolly: .5,  roll: 0,     note: 'slow push-in, emotion builds' },
  pull:      { fov: 2,  breathe: .05, dolly: -.5, roll: 0,     note: 'pull back, reveal scale' },
  wide:      { fov: 4,  breathe: .04, dolly: 0,   roll: 0,     note: 'establishing, dressed set' },
  close:     { fov: -4, breathe: .03, dolly: .25, roll: 0,     note: 'face close-up, expression' },
  closeside: { fov: -4, breathe: .03, dolly: .2,  roll: .012,  note: 'side close-up, dialogue' },
  low:       { fov: -1, breathe: .04, dolly: .3,  roll: 0,     note: 'low hero angle, power' },
  side:      { fov: 0,  breathe: .05, dolly: 0,   roll: 0,     note: 'profile tracking' },
  orbit:     { fov: 0,  breathe: .04, dolly: 0,   roll: 0,     note: 'orbit reveal' },
  spin:      { fov: 2,  breathe: .07, dolly: 0,   roll: .05,   note: 'fight spin energy' },
  rise:      { fov: -1, breathe: .04, dolly: .2,  roll: 0,     note: 'rising power shot' },
  crash:     { fov: 3,  breathe: .09, dolly: .6,  roll: -.04,  note: 'impact crash zoom' },
  tilt:      { fov: 0,  breathe: .05, dolly: 0,   roll: .03,   note: 'unease tilt' },
  behind:    { fov: -2, breathe: .05, dolly: .35, roll: 0,     note: 'over-shoulder' },
  fly:       { fov: 2,  breathe: .06, dolly: .4,  roll: .02,   note: 'flying follow' },
  top:       { fov: 3,  breathe: .03, dolly: 0,   roll: 0,     note: 'top-down scale' },
  eyes:      { fov: -6, breathe: .02, dolly: .15, roll: 0,     note: 'eyes extreme close-up' },
  fist:      { fov: -2, breathe: .06, dolly: .3,  roll: .02,   note: 'fist POV fight' },
  sky:       { fov: 4,  breathe: .03, dolly: 0,   roll: 0,     note: 'sky / eye reveal' },
  wall:      { fov: 2,  breathe: .03, dolly: 0,   roll: 0,     note: 'wall text readable' },
  bell:      { fov: 2,  breathe: .03, dolly: 0,   roll: 0,     note: 'bell / sign readable' }
}
export const cameraPreset = cam => CAMERA_PRESETS[cam] || CAMERA_PRESETS.push

export function createCamera() {
  let baseFov = null
  return {
    presets: CAMERA_PRESETS, preset: cameraPreset,
    // Call AFTER scene.js has positioned the camera for this frame.
    apply(cam, shot, t, u = 0) {
      const p = cameraPreset(shot.cam)
      if (baseFov === null) baseFov = cam.fov
      cam.fov += p.fov * .35 // gentle: preset feel, director framing kept
      cam.updateProjectionMatrix()
      const b = p.breathe
      cam.position.x += Math.sin(t * 1.35) * b
      cam.position.y += Math.sin(t * 1.9 + 1.3) * b * .7
      if (p.dolly) { // ease along view direction over the shot
        const e = u * u * (3 - 2 * u)
        cam.translateZ(-p.dolly * e * .35)
      }
      if (p.roll) cam.rotateZ(p.roll * Math.sin(Math.min(1, u * 2) * Math.PI))
      cam.updateMatrixWorld()
    }
  }
}
