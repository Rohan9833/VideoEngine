// Katha Layer 4 — COLOUR (additive colour scripts).
// One palette per time=, shifted by mood= and place=. Drawn over the final
// 2D canvas after the existing lighting grade: tint, glow lift, vignette.
// Emotion before dialogue: warm home, blue night, gold ceremony, red danger.
export const COLOUR_SCRIPTS = {
  day:   { tint: 'rgba(120,190,255,.07)', glow: 'rgba(255,244,214,.10)', vig: .34, name: 'clean day' },
  dusk:  { tint: 'rgba(255,140,60,.13)',  glow: 'rgba(255,190,110,.14)', vig: .46, name: 'golden dusk' },
  night: { tint: 'rgba(50,80,220,.15)',   glow: 'rgba(140,170,255,.10)', vig: .58, name: 'blue night' },
  blood: { tint: 'rgba(220,30,40,.16)',   glow: 'rgba(255,90,60,.12)',   vig: .62, name: 'blood danger' },
  dream: { tint: 'rgba(220,120,255,.14)', glow: 'rgba(255,200,240,.16)', vig: .42, name: 'dream pink' },
  storm: { tint: 'rgba(110,140,170,.13)', glow: 'rgba(200,220,240,.07)', vig: .55, name: 'grey storm' }
}
const MOOD_SHIFT = {
  sad:   { tint: 'rgba(60,90,180,.10)', vig: .14 },
  shock: { tint: 'rgba(180,220,255,.10)', vig: -.06 },
  angry: { tint: 'rgba(255,60,40,.10)', vig: .06 },
  happy: { tint: 'rgba(255,210,90,.08)', vig: -.08 }
}
const PLACE_SHIFT = {
  room: 'rgba(255,180,90,.08)', castle: 'rgba(232,184,74,.10)', arena: 'rgba(232,184,74,.08)',
  basement: 'rgba(40,60,90,.12)', volcano: 'rgba(255,90,30,.13)', moon: 'rgba(180,200,255,.08)',
  forest: 'rgba(60,160,90,.08)', snow: 'rgba(190,220,255,.09)', shrine: 'rgba(255,170,80,.09)'
}

export function colourScript(shot = {}) {
  const base = COLOUR_SCRIPTS[shot.time] || COLOUR_SCRIPTS.dusk
  const mood = MOOD_SHIFT[shot.mood] || {}
  return { ...base, moodTint: mood.tint, placeTint: PLACE_SHIFT[shot.place], vig: Math.max(.2, Math.min(.75, base.vig + (mood.vig || 0))) }
}

export function createColour() {
  return {
    script: colourScript,
    grade(g2, W, H, shot = {}) {
      const s = colourScript(shot)
      g2.save()
      g2.globalCompositeOperation = 'overlay'; g2.fillStyle = s.tint; g2.fillRect(0, 0, W, H)
      if (s.placeTint) { g2.fillStyle = s.placeTint; g2.fillRect(0, 0, W, H) }
      if (s.moodTint) { g2.fillStyle = s.moodTint; g2.fillRect(0, 0, W, H) }
      // Centre glow lift keeps faces readable inside the vignette.
      g2.globalCompositeOperation = 'screen'
      const glow = g2.createRadialGradient(W / 2, H * .42, H * .05, W / 2, H * .42, H * .55)
      glow.addColorStop(0, s.glow); glow.addColorStop(1, 'rgba(0,0,0,0)')
      g2.fillStyle = glow; g2.fillRect(0, 0, W, H)
      g2.globalCompositeOperation = 'source-over'
      const v = g2.createRadialGradient(W / 2, H * .46, H * .3, W / 2, H * .5, H * .8)
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(4,2,14,${s.vig})`)
      g2.fillStyle = v; g2.fillRect(0, 0, W, H)
      g2.restore()
    }
  }
}
