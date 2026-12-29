// Katha Layer 2 — CLAY / MATERIAL (additive).
// Textures carry simple geometry: CC0 photos already in assets/ plus painted
// canvas cloth/paper so banners, rugs and clothes never read as flat plastic.
import * as T from 'three'

const texCache = new WeakMap()
export function clayTexture(IM, name, rx = 2, ry = 2, srgb = true) {
  if (!IM?.[name]) return null
  let byName = texCache.get(IM)
  if (!byName) texCache.set(IM, byName = {})
  const key = `${name}|${rx}|${ry}|${srgb}`
  if (!byName[key]) {
    const t = new T.Texture(IM[name])
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.repeat.set(rx, ry)
    t.anisotropy = 8
    if (srgb) t.colorSpace = T.SRGBColorSpace
    t.needsUpdate = true
    byName[key] = t
  }
  return byName[key]
}

// Painted cloth: weave + border + simple motif, drawn once per colour.
export function paintedCloth(base = '#7a2a3a', trim = '#e8b84a', motif = 'diamond') {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = base; g.fillRect(0, 0, 256, 256)
  g.globalAlpha = .16; g.fillStyle = '#000'
  for (let i = 0; i < 256; i += 4) { g.fillRect(i, 0, 1, 256); g.fillRect(0, i, 256, 1) }
  g.globalAlpha = 1; g.strokeStyle = trim; g.lineWidth = 10; g.strokeRect(14, 14, 228, 228)
  g.lineWidth = 3; g.strokeRect(34, 34, 188, 188)
  g.fillStyle = trim
  const diamond = (x, y, r) => { g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.fill() }
  if (motif === 'diamond') { diamond(128, 128, 52); diamond(128, 128, 26) }
  else if (motif === 'sun') { g.beginPath(); g.arc(128, 128, 42, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; diamond(128 + Math.cos(a) * 72, 128 + Math.sin(a) * 72, 13) } }
  else { for (const [x, y] of [[80, 80], [176, 80], [80, 176], [176, 176], [128, 128]]) diamond(x, y, 20) }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8
  return t
}

export function makeClay(IM) {
  const std = (o = {}) => new T.MeshStandardMaterial({ roughness: .85, metalness: 0, ...o })
  const photo = (name, rx, ry, o = {}) => std({
    map: clayTexture(IM, name, rx, ry),
    normalMap: clayTexture(IM, name + '_n', rx, ry, false),
    normalScale: new T.Vector2(.7, .7), ...o
  })
  const cloth = (base, trim, motif) => std({ map: paintedCloth(base, trim, motif), roughness: .95, side: T.DoubleSide })
  return {
    wood: photo('wood', 2, 2, { color: 0xffe0c0 }),
    planks: photo('planks', 1, 1),
    brick: photo('brick', 2, 2, { color: 0xffd8c8 }),
    stone: photo('brick2', 2, 2, { color: 0xd9dbe8 }),
    plaster: photo('plaster', 2, 2),
    roof: photo('roof', 3, 3),
    grass: photo('grass', 3, 3, { color: 0xb8ff90 }),
    denim: photo('denim', 2, 2),
    clothPhoto: photo('cloth', 2, 2),
    metal: std({ color: 0x9aa4b4, roughness: .35, metalness: .85 }),
    gold: std({ color: 0xe8b84a, roughness: .3, metalness: .8, emissive: 0x442200, emissiveIntensity: .35 }),
    darkWood: std({ color: 0x5a3a26, roughness: .9 }),
    leaf: std({ color: 0x2e6b34, roughness: 1 }),
    leafLight: std({ color: 0x4a9a4a, roughness: 1 }),
    rock: std({ color: 0x7a7f8c, roughness: 1, flatShading: true }),
    paper: std({ color: 0xf2e6cc, roughness: .95, side: T.DoubleSide }),
    bannerRed: cloth('#7a2a3a', '#e8b84a', 'diamond'),
    bannerBlue: cloth('#24406e', '#cfe4ff', 'sun'),
    bannerGold: cloth('#8a5a1a', '#fff0c0', 'stars'),
    rug: cloth('#5a2a4a', '#e8b84a', 'diamond'),
    curtain: cloth('#3a2a5e', '#b89ae8', 'stars'),
    std, photo, cloth
  }
}
