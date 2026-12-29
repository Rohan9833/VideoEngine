// Katha Layer 5 — PEOPLE (additive).
// Base people.js already builds bodies/hair/faces/clothes and pose()
// already swaps face decals by mood. This layer adds what was missing:
//  - custom cast presets built from accessories (never predefined as-is)
//  - one expression table mapping mood=/do= to face + acting notes
//  - contact shadows so hero AND background people sit on the ground
//  - background cast gets the same grounding/quality treatment as hero
import * as T from 'three'

// Custom people for Rohan's stories. Use with character: lines / as= parts,
// e.g. character: aarav ... as=leo. Names are new, not predefined names.
export const CUSTOM_CAST = {
  aarav: { skin: 0xb97a50, eye: '#2f1a10', hair: '#14100e', hair2: '#3a2a20', style: 'spiky', wear: 'hoodie', top: '#d8343a', legs: '#26233a', jeans: 1, hat: 'beanie', hatc: '#1c2748', badge: '#ffe14a', s: .92 },
  meera: { skin: 0xb97a50, eye: '#3f2a18', hair: '#1c1410', style: 'long', wear: 'blouse', top: '#7a2a6e', legs: '#3a2a5e', lash: 1, blush: 1, s: 1.02 },
  ruvan: { skin: 0xe2a679, eye: '#b8322f', hair: '#c92f2f', hair2: '#ff8a4a', style: 'messy', wear: 'varsity', top: '#1d1d26', sleeve: '#e9e6df', legs: '#23232c', smirk: 1, s: 1.08 },
  sana:  { skin: 0xf0c8a8, eye: '#2f6fd6', hair: '#2a4a8a', hair2: '#6ab0ff', style: 'pony', wear: 'hoodie', top: '#2a6ad8', legs: '#e9e6df', lash: 1, blush: 1, s: .9 },
  veer:  { skin: 0x9a6a42, eye: '#241812', hair: '#3a3a3a', style: 'short', wear: 'suit', top: '#3a4148', legs: '#262a30', beard: 1, s: 1.16 }
}

// mood= / do= -> face decal mood the base pose() understands + acting note.
export const EXPRESSIONS = {
  neutral: { face: 'neutral', note: 'calm, blink normal' },
  happy:   { face: 'happy', note: 'smile, brows up' },
  sad:     { face: 'sad', note: 'brows inner-up, mouth down, head low' },
  angry:   { face: 'angry', note: 'brows down-in, glare' },
  shock:   { face: 'shock', note: 'eyes wide, mouth open, freeze beat' },
  laugh:   { face: 'happy', note: 'happy face + laugh pose' },
  cry:     { face: 'sad', note: 'sad face + cry pose, tears fx' },
  powerup: { face: 'shock', note: 'shock face + aura/ring' },
  kneel:   { face: 'sad', note: 'head bowed, respect' },
  bow:     { face: 'neutral', note: 'head bowed, calm' }
}
export const expressionFor = (mood, act) => EXPRESSIONS[mood] || EXPRESSIONS[act] || EXPRESSIONS.neutral

export function createPeople(S) {
  // Soft contact-shadow discs, pooled. Real shadow map stays as-is; these
  // ground the feet on phones / PLAIN mode where shadows are reduced.
  const N = 16, discs = []
  const geo = new T.CircleGeometry(1.05, 28)
  for (let i = 0; i < N; i++) {
    const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: 0x06040e, transparent: true, opacity: .34, depthWrite: false }))
    m.rotation.x = -Math.PI / 2; m.position.y = .03; m.visible = false; m.renderOrder = 1
    S.add(m); discs.push(m)
  }
  return {
    cast: CUSTOM_CAST, expressions: EXPRESSIONS, expressionFor,
    // cast + crowd: everyone visible gets the same grounding (rule 26).
    apply(cast = {}, crowd = [], shot = {}, t = 0) {
      const people = [...Object.values(cast), ...crowd].filter(q => q?.g?.visible)
      const dim = ['night', 'blood'].includes(shot.time) ? .42 : shot.time === 'dusk' ? .38 : .3
      discs.forEach((d, i) => {
        const q = people[i]
        d.visible = !!q
        if (!q) return
        const lift = Math.max(0, q.move?.by || 0)
        d.position.set(q.g.position.x, .03, q.g.position.z)
        const s = (q.L?.s || 1) * Math.max(.45, 1 - lift * .16)
        d.scale.set(s, s * .72, 1)
        d.material.opacity = dim * Math.max(.35, 1 - lift * .22)
      })
    }
  }
}
