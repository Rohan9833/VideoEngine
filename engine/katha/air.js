// Katha Layer 6 — AIR (additive fog + particles).
// Background alive, no slideshow feel: dust in sun, fireflies at night,
// embers near fire, petals, snow, rain streaks. Chosen from place=/time=/fx=.
// Base aura.js bits (snow/embers/petals/confetti fx) stay untouched; this is
// the always-on atmosphere underneath them.
import * as T from 'three'

export const AIR_PRESETS = {
  dust:      { color: 0xffe9b8, size: .07, opacity: .5,  rise: .12, drift: .25, fog: null },
  fireflies: { color: 0xb8ff9a, size: .11, opacity: .85, rise: .2,  drift: .5,  fog: null },
  embers:    { color: 0xff9a4a, size: .09, opacity: .9,  rise: .85, drift: .35, fog: null },
  petals:    { color: 0xffb8d8, size: .13, opacity: .8,  rise: -.28, drift: .7, fog: null },
  snow:      { color: 0xffffff, size: .1,  opacity: .9,  rise: -.55, drift: .4, fog: [0xcfe0f2, 30, 130] },
  rain:      { color: 0xaac8e8, size: .06, opacity: .65, rise: -2.6, drift: .15, fog: [0x5a6a7c, 26, 110] },
  ash:       { color: 0xcfc4b8, size: .08, opacity: .7,  rise: -.18, drift: .45, fog: [0x6a5a52, 30, 120] },
  spores:    { color: 0xa8ffc8, size: .09, opacity: .75, rise: .16, drift: .4,  fog: null }
}

export function airPresetFor(shot = {}, fx = {}) {
  if ('rain' in fx) return 'rain'
  if ('snow' in fx || shot.place === 'snow') return 'snow'
  if ('embers' in fx || shot.place === 'volcano' || shot.time === 'blood') return 'embers'
  if ('petals' in fx) return 'petals'
  if (shot.place === 'forest') return shot.time === 'night' ? 'fireflies' : 'spores'
  if (shot.place === 'shrine') return 'petals'
  if (shot.place === 'moon') return 'dust'
  if (['night', 'dream'].includes(shot.time)) return 'fireflies'
  if (shot.time === 'storm') return 'rain'
  return 'dust'
}

export function createAir(S, count = 650) {
  const pos = new Float32Array(count * 3), seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - .5) * 46
    pos[i * 3 + 1] = Math.random() * 15 + .3
    pos[i * 3 + 2] = -Math.random() * 34 + 9
    seed[i] = Math.random() * 100
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  const mat = new T.PointsMaterial({
    color: 0xffe9b8, size: .08, transparent: true, opacity: .55,
    depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true
  })
  const points = new T.Points(geo, mat); points.name = 'katha-air'; points.frustumCulled = false
  S.add(points)
  let current = ''
  return {
    points, presetFor: airPresetFor,
    apply(shot, t, fx = {}) {
      const name = airPresetFor(shot, fx), p = AIR_PRESETS[name]
      if (name !== current) {
        current = name
        mat.color.set(p.color); mat.size = p.size; mat.opacity = p.opacity
        mat.blending = ['snow', 'rain', 'ash'].includes(name) ? T.NormalBlending : T.AdditiveBlending
        mat.needsUpdate = true
      }
      // Deterministic drift from time: same frame t always looks the same,
      // so renders are reproducible shot to shot.
      const a = geo.attributes.position.array
      for (let i = 0; i < count; i++) {
        const s = seed[i]
        a[i * 3 + 1] = .3 + ((s * 7.13 + t * p.rise) % 15 + 15) % 15
        a[i * 3] += Math.sin(t * p.drift + s) * .0016
        if (a[i * 3] > 24) a[i * 3] = -24; if (a[i * 3] < -24) a[i * 3] = 24
      }
      geo.attributes.position.needsUpdate = true
      points.rotation.y = Math.sin(t * .05) * .02
      // Fog: only tighten when weather asks; never fight scene.js TIME fog.
      if (p.fog && S.fog) { S.fog.color.set(p.fog[0]); S.fog.near = Math.min(S.fog.near, p.fog[1]); S.fog.far = Math.min(S.fog.far, p.fog[2]) }
      return name
    }
  }
}
