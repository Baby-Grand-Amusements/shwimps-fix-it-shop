// A failed test leaves visual evidence until the player goes back to the bench.
function fallout() {
  if (!g.landed || g.ok) return
  const j = g.job
  const dt = t - g.impact
  const u = clamp(dt * 1.75)
  if (j === 0 || j === 2) {
    const x = g.error > 0 ? 1405 : 165
    for (let i = 0; i < 4; i++) {
      const v = clamp((dt - i * 0.14) * 3)
      if (!v) continue
      const left = i % 2 === 0
      food(x + (left ? 26 : -27), -110 + (460 - i * 57) * v, 0.63, j, left ? 0.23 : -0.3)
    }
    if (j === 2) {
      for (let i = 0; i < 10; i++)
        rect(390 + i * 70, 326, 22, (30 + 67 * (1 + Math.sin(i * 11))) * u, 10, '#bc4a099c', '#973b13', 2)
      rect(378, 308, 681, 50, 25, ['#ffbd40', '#c14c0966'], '#973b13', 3)
    }
  } else if (j === 1) {
    for (let i = 0; i < 14; i++) {
      const x = i * 111 + 37
      oval(x, -34, 97, 93, '#cc2045', '#7e143e', 5)
      const h = u * (59 + 122 * (1 + Math.sin(17 * i)))
      rect(x - 15, 10, 30, h, 16, '#cc2045', '#7e143e', 3)
      oval(x, h, 19, 27, red, '#7e143e', 3)
    }
    for (let i = 0; i < 7; i++) oval(180 + i * 185, 707, 84, 21, ['#ff6883', '#9f1045'], '#591230', 4)
  }
}
function walkInShow() {
  const j = g.job
  walkInMachine(710, 731, 1.12)
  const u = g.u
  if (j === 3) {
    for (let i = 0; i < 18; i++) {
      let v = clamp((u - i * 0.034) * 2.45)
      if (v === 0) continue
      popcorn(716 + (440 + (i % 5) * 34) * v, 288 + 272 * v - v * (1 - v) * (650 + i * 26), 26)
    }
    rect(1125, 556, 220, 169, 28, red)
    for (let i = 0; i < 4; i++) rect(1141 + i * 53, 564, 28, 150, 8, ivory, null)
    oval(1233, 650, 70, 43, gold)
    word('POP!', 1233, 650, 41, ink)
    if (!g.ok) {
      const k = clamp((u - 0.3) * 1.46)
      for (let i = 0; i < 90; i++) {
        let x = (i * 137) % 1550
        popcorn(x, 812 - k * (58 + (i % 5) * 29 + 92 * Math.sin(x * 0.007) ** 2), 38)
      }
      if (g.landed) for (let n = 0; n < 9; n++) popcorn(64 + n * 23, 397 + 30 * Math.sin(n * 17), 41)
    }
  } else if (j === 4) {
    if (g.ok) {
      for (let i = 0; i < 6; i++)
        sock(
          728 + u * (384 + 63 * i),
          421 + 239 * u - u * (1 - u) * (650 + i * 55),
          94,
          i >> 1,
          (i % 2 ? 0.14 : -0.14) + tau * u
        )
    } else {
      for (let i = 0; i < 22; i++) {
        let a = i * 2.4 + t * 3
        sock(
          719 + u * Math.cos(a) * (210 + i * 22),
          395 + u * Math.sin(a) * (162 + i * 10),
          94,
          i % 3,
          a + 0.6
        )
      }
      for (let n = 0; n < 27; n++)
        bubble(n * 59, 801 - u * (66 + 68 * Math.cos(n * 6.01) ** 2), 36 + (n % 3) * 11)
      if (g.landed) {
        sock(157, 392, 163, 0, 0.31)
        sock(1337, 485, 171, 1, -0.21)
      }
    }
  } else if (g.ok) {
    for (let i = 0; i < 6; i++) {
      let x = (i % 3) * 196 + 510,
        y = 130 + Math.floor(i / 3) * 130
      for (let n = 0; n < 12; n++) {
        const a = (n * tau) / 12
        const v = clamp((u - 0.08 * i) * 1.7)
        if (v > 0)
          star(
            x + Math.cos(a) * v * 89,
            y + Math.sin(a) * v * 79,
            13 * v,
            ['#ff63ad', '#98faff', '#fff368'][i % 3]
          )
      }
    }
  } else {
    for (let i = 0; i < 7; i++) {
      const x = ((t * 153 + i * 247) % 1740) - 120
      duck(x, 797 - 119 * u + 12 * Math.sin(i + t * 7), 64, Math.sin(i + t * 7) * 0.17)
    }
    if (u > 0.44) duck(720, 507 - (1 - u) * 741, clamp((u - 0.44) * 2.3) * 210, 0.13 * Math.sin(6 * t))
  }
}

// Let players lean into a blooper without charging another test.
function encore() {
  if (g.ok || !g.done || t < (g.cooldown || 0) || fx.length > 185) return
  g.cooldown = t + 0.27
  const j = g.job
  const kind = ['toast', 'jam', 'waffle', 'corn', 'sock', 'duck'][j]
  g.shake = t + 0.23
  g.extra = (g.extra || 0) + 1
  for (let i = 0; i < 4; i++) {
    const x = 230 + i * 350
    burst(x, 630, 9, kind, 1.52)
    if (j === 4) burst(x, 650, 7, 'bubble', 1.42)
    if (j === 5) chirp(335 + i * 49, 175, 0.16, 0.11 * i, 'sawtooth', 0.04)
    else chirp(190 + 65 * i, 650 + 185 * i, 0.17, 0.08 * i, 'triangle', 0.27)
  }
  if (g.extra === 2) note('Catherine: I am adding a cleanup fee.', 1.6)
  if (g.extra === 4) note('Shwimp: What if we sold tickets?', 1.6)
}
