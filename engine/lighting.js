// Rohan Engine lighting layer — ADDITIVE ONLY.
// SpiritReels base stays complete: walking/fighting animations, character
// maker/accessories, script format, audio, town, aura, director.
// This file only ADDS what was missing: soft shadows, rim light, air
// particles (fog dust/fireflies), glow helpers, colour grade + vignette.
import * as T from 'three'

export function addLighting(S, R, sun) {
  // Soft shadows (upgrade from PCF to PCFSoft, larger map)
  if (R.shadowMap.enabled) R.shadowMap.type = T.PCFSoftShadowMap // respect PLAIN mode
  R.toneMapping = T.ACESFilmicToneMapping
  R.toneMappingExposure = 1.12
  if (sun && sun.shadow.mapSize.x >= 2048) { sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 4 } // keep LIGHT phone size

  // Rim / back light — separates characters from background (anime edge)
  const rim = new T.DirectionalLight(0x9fd0ff, 1.6)
  rim.position.set(-14, 18, -22)
  S.add(rim)

  // Warm practical bounce (lamp/window feel)
  const bounce = new T.PointLight(0xffb066, 18, 55, 1.6)
  bounce.position.set(6, 5, 8)
  S.add(bounce)

  // Air layer: drifting dust / fireflies catching the light
  const N = 420, pos = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - .5) * 60
    pos[i * 3 + 1] = Math.random() * 14 + .4
    pos[i * 3 + 2] = (Math.random() - .5) * 60
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  const air = new T.Points(geo, new T.PointsMaterial({
    color: 0xffe9b8, size: .07, transparent: true, opacity: .55,
    depthWrite: false, blending: T.AdditiveBlending
  }))
  S.add(air)

  return {
    rim, bounce, air,
    tick(t) { // gentle air drift + rim breathing
      air.position.y = Math.sin(t * .35) * .35
      air.rotation.y = t * .012
      rim.intensity = 1.5 + Math.sin(t * .8) * .18
    },
    // Colour grade + vignette drawn over final 2D canvas (SpiritReels g2)
    grade(g2, W, H, mood = 'dusk') {
      const warm = { dusk: 'rgba(255,150,70,.10)', day: 'rgba(120,190,255,.06)',
                     night: 'rgba(60,90,255,.12)', blood: 'rgba(255,40,40,.10)' }[mood] || 'rgba(255,150,70,.08)'
      g2.save()
      g2.globalCompositeOperation = 'overlay'; g2.fillStyle = warm; g2.fillRect(0, 0, W, H)
      g2.globalCompositeOperation = 'source-over'
      const v = g2.createRadialGradient(W/2, H*.46, H*.28, W/2, H*.5, H*.78)
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(5,2,16,.52)')
      g2.fillStyle = v; g2.fillRect(0, 0, W, H)
      g2.restore()
    }
  }
}

// Glow sprite (bloom substitute: additive halo, no post chain needed)
export function glowSprite(color = 0x66ccff, scale = 3) {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d')
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64)
  gr.addColorStop(0, 'rgba(255,255,255,.95)')
  gr.addColorStop(.35, 'rgba(255,255,255,.35)')
  gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128)
  const s = new T.Sprite(new T.SpriteMaterial({
    map: new T.CanvasTexture(c), color, transparent: true,
    depthWrite: false, blending: T.AdditiveBlending
  }))
  s.scale.set(scale, scale, 1)
  return s
}
