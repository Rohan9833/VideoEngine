// Katha Layer 1 — SHAPES (additive set dressing).
// SpiritReels town.js already builds every place. This only dresses it:
// foreground / middle / background props per place= tag, so no shot is an
// empty stage and the camera gets parallax. Nothing in town.js is changed.
import * as T from 'three'

const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

export function createShapes(S, clay) {
  const root = new T.Group(); root.name = 'katha-shapes'; S.add(root)
  const groups = {}, swayers = [], lamps = []
  const mesh = (p, geo, mat, x, y, z, ry = 0) => {
    const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry
    m.castShadow = m.receiveShadow = true; p.add(m); return m
  }
  const box = (p, w, h, d, mat, x, y, z, ry) => mesh(p, new T.BoxGeometry(w, h, d), mat, x, y, z, ry)
  const cyl = (p, r1, r2, h, mat, x, y, z) => mesh(p, new T.CylinderGeometry(r1, r2, h, 14), mat, x, y, z)

  const crateStack = (p, x, z, seed) => {
    box(p, 1.25, 1.25, 1.25, clay.planks, x, .63, z, rnd(seed) * .7)
    box(p, 1, 1, 1, clay.wood, x + .25, 1.75, z + .1, rnd(seed + 1) * .9)
    cyl(p, .55, .55, 1.3, clay.wood, x + 1.35, .65, z - .3)
  }
  const lantern = (p, x, z, h = 4.4) => {
    cyl(p, .09, .12, h, clay.darkWood, x, h / 2, z)
    const bulbMat = clay.std({ color: 0xfff2cc, emissive: 0xffcf7a, emissiveIntensity: .2, roughness: .4 })
    const bulb = mesh(p, new T.SphereGeometry(.34, 16, 12), bulbMat, x, h + .25, z)
    box(p, .95, .14, .95, clay.roof, x, h + .72, z)
    lamps.push(bulbMat); return bulb
  }
  const banner = (p, x, z, mat, h = 5.2) => {
    cyl(p, .08, .1, h, clay.darkWood, x, h / 2, z)
    const cloth = mesh(p, new T.PlaneGeometry(1.5, 2.6, 6, 1), mat, x + .8, h - 1.5, z)
    cloth.castShadow = false; swayers.push({ m: cloth, ph: rnd(x * 10 + z) * 6.28 })
  }
  const plant = (p, x, z, s = 1) => {
    cyl(p, .16 * s, .24 * s, 2.4 * s, clay.darkWood, x, 1.2 * s, z)
    mesh(p, new T.SphereGeometry(1.7 * s, 18, 14), clay.leaf, x, 3.6 * s, z)
    mesh(p, new T.SphereGeometry(1.15 * s, 16, 12), clay.leafLight, x + .9 * s, 4.5 * s, z + .3)
    mesh(p, new T.SphereGeometry(1 * s, 16, 12), clay.leaf, x - .95 * s, 4.3 * s, z - .2)
  }
  const rock = (p, x, z, s = 1, seed = 1) => {
    const r = mesh(p, new T.DodecahedronGeometry(s, 0), clay.rock, x, s * .55, z, rnd(seed) * 3)
    r.scale.y = .72; return r
  }
  const arch = (p, z, mat, w = 9.2, h = 7.6) => {
    box(p, 1.3, h, 1.3, mat, -w / 2, h / 2, z); box(p, 1.3, h, 1.3, mat, w / 2, h / 2, z)
    box(p, w + 1.8, 1.1, 1.5, clay.wood, 0, h + .4, z)
    box(p, w + .6, .5, 1.1, clay.roof, 0, h + 1.15, z)
    lantern(p, -w / 2, z + 1.1, 3.4); lantern(p, w / 2, z + 1.1, 3.4)
  }
  const bench = (p, x, z, ry = 0) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g)
    box(g, 3, .22, .95, clay.planks, 0, .95, 0); box(g, 3, .8, .18, clay.planks, 0, 1.65, -.45)
    box(g, .22, .95, .8, clay.darkWood, -1.25, .48, 0); box(g, .22, .95, .8, clay.darkWood, 1.25, .48, 0)
  }
  const rug = (p, x, z, w = 7, d = 5) => {
    const r = mesh(p, new T.PlaneGeometry(w, d), clay.rug, x, .04, z)
    r.rotation.x = -Math.PI / 2; r.castShadow = false; return r
  }
  const pillar = (p, x, z, h = 8) => {
    cyl(p, .75, .9, h, clay.stone, x, h / 2, z)
    box(p, 2, .55, 2, clay.stone, x, h + .25, z); box(p, 2, .55, 2, clay.stone, x, .28, z)
    const ring = mesh(p, new T.TorusGeometry(.82, .09, 8, 28), clay.gold, x, h * .72, z)
    ring.rotation.x = Math.PI / 2
  }
  const fence = (p, x, z, n = 6, ry = 0) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g)
    for (let i = 0; i < n; i++) box(g, .18, 1.5, .18, clay.wood, i * 1.15 - n * .57, .75, 0)
    box(g, n * 1.15, .16, .12, clay.wood, 0, 1.15, .08); box(g, n * 1.15, .16, .12, clay.wood, 0, .45, .08)
  }

  // Dressing recipe per place= tag. Foreground pieces sit wide (x ±6..8)
  // so they frame the shot without covering faces in the centre.
  const RECIPES = {
    street: p => { crateStack(p, -6.4, 2.5, 3); crateStack(p, 6.6, -6, 7); lantern(p, -5.6, -4); lantern(p, 5.6, 3); banner(p, -6.8, -10, clay.bannerRed); plant(p, 7.2, -12, 1.1) },
    room: p => { rug(p, 0, -3); crateStack(p, -6.2, -7, 11); bench(p, 5.8, -6, -.5); lantern(p, -5.8, -1, 3.2); banner(p, 6.4, -9, clay.curtain, 6) },
    plaza: p => { arch(p, -15, clay.stone); bench(p, -6, 1, .5); bench(p, 6, 1, -.5); lantern(p, -5.6, -7); lantern(p, 5.6, -7); banner(p, -7, -12, clay.bannerGold); banner(p, 7, -12, clay.bannerBlue) },
    gate: p => { arch(p, -13, clay.brick, 10.4, 8.4); banner(p, -6.4, -8, clay.bannerRed, 6); banner(p, 6.4, -8, clay.bannerBlue, 6); crateStack(p, -6.6, 3, 13); fence(p, 7.4, -2, 5, Math.PI / 2) },
    school: p => { rug(p, 0, -4, 8, 5.5); bench(p, -6, -3, .35); bench(p, 6, -3, -.35); banner(p, -6.6, -10, clay.bannerBlue); banner(p, 6.6, -10, clay.bannerGold); crateStack(p, 6.4, 3.5, 17) },
    basement: p => { crateStack(p, -6.2, -5, 19); crateStack(p, 6.4, -8, 23); lantern(p, -5.4, 1, 3); rock(p, 6.2, 2.5, 1.1, 5); pillar(p, -6.8, -11, 7); pillar(p, 6.8, -11, 7) },
    shrine: p => { arch(p, -14, clay.darkWood, 8.4, 7); lantern(p, -4.8, -6, 3.6); lantern(p, 4.8, -6, 3.6); banner(p, -6.6, -10, clay.bannerRed, 6); banner(p, 6.6, -10, clay.bannerRed, 6); rock(p, -6.4, 2, 1.2, 7); plant(p, 7, -3, 1.2) },
    forest: p => { plant(p, -6.8, 2, 1.35); plant(p, 7, -4, 1.5); plant(p, -7.4, -11, 1.2); plant(p, 7.6, -13, 1.3); rock(p, -5.6, -6, 1.3, 9); rock(p, 5.8, 3.5, .9, 12); lantern(p, 5.2, -8, 3.4) },
    beach: p => { rock(p, -6.6, -4, 1.5, 14); rock(p, 6.8, -9, 1.8, 16); crateStack(p, 6.2, 3, 21); fence(p, -7, 2, 5, Math.PI / 2.4); plant(p, -7.4, -12, 1.15) },
    rooftop: p => { crateStack(p, -6.4, -6, 27); lantern(p, 5.8, -3); banner(p, 6.6, -10, clay.bannerBlue); fence(p, -6.8, 3, 6, Math.PI / 2); rock(p, 6.4, 3.5, .8, 18) },
    arena: p => { pillar(p, -7, -10, 9); pillar(p, 7, -10, 9); pillar(p, -7.6, 1, 8); pillar(p, 7.6, 1, 8); banner(p, -5.6, -14, clay.bannerGold, 6.4); banner(p, 5.6, -14, clay.bannerRed, 6.4); rug(p, 0, -4, 9, 6) },
    snow: p => { plant(p, -7, -6, 1.3); plant(p, 7.2, -11, 1.45); rock(p, -6, 2.5, 1.2, 22); lantern(p, 5.6, -3); crateStack(p, 6.4, 3.5, 29); fence(p, -7.2, -12, 6) },
    castle: p => { pillar(p, -6.8, -8, 9); pillar(p, 6.8, -8, 9); rug(p, 0, -4, 6.5, 9); banner(p, -5.4, -13, clay.bannerRed, 6.6); banner(p, 5.4, -13, clay.bannerGold, 6.6); lantern(p, -5.8, 2, 3.8); lantern(p, 5.8, 2, 3.8) },
    volcano: p => { rock(p, -6.6, -5, 1.7, 31); rock(p, 6.8, -10, 2, 33); rock(p, -5.8, 3, 1.1, 35); pillar(p, -7.4, -13, 7); pillar(p, 7.4, -13, 7) },
    moon: p => { rock(p, -6.6, -6, 1.4, 37); rock(p, 6.8, -11, 1.7, 39); rock(p, 6, 3, .9, 41); crateStack(p, -6.2, 3, 43) }
  }
  for (const [place, build] of Object.entries(RECIPES)) {
    const g = new T.Group(); g.name = 'katha-' + place; g.visible = false
    build(g); groups[place] = g; root.add(g)
  }
  return {
    root, groups,
    apply(shot, t) {
      for (const [place, g] of Object.entries(groups)) g.visible = place === shot.place
      const lit = { day: .15, dusk: 1.8, night: 2.8, blood: 2.2, dream: 1.6, storm: 1.4 }[shot.time] ?? 1.2
      for (const m of lamps) m.emissiveIntensity = lit
      for (const s of swayers) if (s.m.parent?.visible) s.m.rotation.y = Math.sin(t * 1.7 + s.ph) * .16
    }
  }
}
