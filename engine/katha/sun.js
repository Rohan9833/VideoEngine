// Katha Layer 3 — SUN / LIGHTING, extended (additive).
// engine/lighting.js already added soft shadows + rim + bounce. This adds
// per time=/mood= direction, practical lights and visible light shafts.
// It never removes or replaces the base TIME lighting in scene.js; it only
// nudges intensities after scene.js has set them for the shot.
import * as T from 'three'

export const SUN_SCRIPTS = {
  day:   { rim: 0xbfe0ff, rimI: 1.1, bounceI: 8,  shaft: .05, exposure: 1.08 },
  dusk:  { rim: 0xffb878, rimI: 2.0, bounceI: 22, shaft: .14, exposure: 1.14 },
  night: { rim: 0x8fb4ff, rimI: 2.4, bounceI: 26, shaft: .07, exposure: 1.1 },
  blood: { rim: 0xff5a4a, rimI: 2.6, bounceI: 30, shaft: .1,  exposure: 1.12 },
  dream: { rim: 0xffb8e8, rimI: 2.1, bounceI: 20, shaft: .16, exposure: 1.16 },
  storm: { rim: 0xc8dcf0, rimI: 1.5, bounceI: 12, shaft: .04, exposure: 1.04 }
}
const MOOD_BOOST = { shock: 1.35, angry: 1.2, sad: .82, happy: 1.08 }

export function createSun(S, R, lighting) {
  // Two practicals (lamp/window feel) placed wide so faces stay modelled.
  const practicalL = new T.PointLight(0xffc070, 0, 34, 1.7); practicalL.position.set(-6, 5, -2)
  const practicalR = new T.PointLight(0xffc070, 0, 34, 1.7); practicalR.position.set(6, 5, -2)
  S.add(practicalL, practicalR)
  // Light shafts: additive cones, cheap god-ray substitute (no post chain).
  const shaftMat = new T.MeshBasicMaterial({
    color: 0xffe0b0, transparent: true, opacity: .06, depthWrite: false,
    blending: T.AdditiveBlending, side: T.DoubleSide, fog: false
  })
  const shafts = new T.Group(); shafts.name = 'katha-sun-shafts'
  for (const [x, z, rz] of [[-5, -9, .32], [3.5, -12, .26], [7, -6, .38]]) {
    const cone = new T.Mesh(new T.ConeGeometry(2.6, 17, 20, 1, true), shaftMat)
    cone.position.set(x, 8.5, z); cone.rotation.z = rz; shafts.add(cone)
  }
  S.add(shafts)
  return {
    practicalL, practicalR, shafts,
    apply(shot, t) {
      const s = SUN_SCRIPTS[shot.time] || SUN_SCRIPTS.dusk
      const boost = MOOD_BOOST[shot.mood] || 1
      if (lighting?.rim) { lighting.rim.color.set(s.rim); lighting.rim.intensity = s.rimI * boost * (1 + Math.sin(t * .8) * .07) }
      if (lighting?.bounce) lighting.bounce.intensity = s.bounceI * boost
      if (lighting?.tick) lighting.tick(t)
      const practical = ['night', 'blood', 'dusk'].includes(shot.time) ? 20 : 5
      practicalL.intensity = practicalR.intensity = practical * boost
      practicalL.color.set(shot.time === 'blood' ? 0xff6a4a : 0xffc070)
      practicalR.color.copy(practicalL.color)
      shaftMat.opacity = s.shaft * (shot.place === 'basement' || shot.place === 'room' ? .35 : 1)
      shaftMat.color.set(s.rim)
      shafts.visible = shaftMat.opacity > .015
      if (R) R.toneMappingExposure = s.exposure
    }
  }
}
