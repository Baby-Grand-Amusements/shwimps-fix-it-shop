// Guest sheet: one column per customer, concerned and delighted rows.
function guest(cx, bottom, size, happy = false, tilt = 0) {
  at(cx, bottom, 1, tilt, () => {
    c.scale(-1, 1)
    c.drawImage(
      imgs[5],
      (g.job - 3) * 512,
      happy ? 512 : 0,
      512,
      505,
      -size / 2,
      -size * 0.986,
      size,
      size * 0.986
    )
  })
}
function paintScene() {
  const scene = g.scene % 3,
    visiting = g.job >= 3 && g.scene !== 3
  const index = visiting && scene !== 1 ? (scene === 0 ? 3 : 4) : scene
  c.drawImage(imgs[index], 0, 0, 1536, 1024)
  if (!visiting) return
  if (scene === 0) guest(1320, 657, 425)
  if (scene === 1) {
    dot(1322, 319, 120, ['#f2ddff', '#b681df'], navy, 6)
    c.save()
    c.clip()
    guest(1322, 454, 246)
    c.restore()
  }
  if (scene === 2) {
    let bump = reduceMotion ? 0 : Math.sin(clamp((g.elapsed - 1.75) * 2.2) * pi)
    guest(1347, 693, 344 + 20 * bump, g.ok && g.u > 0.58, (g.ok ? -0.08 : 0.13) * bump)
  }
}
function popcorn(x, y, r) {
  at(x, y, r / 38, 0, () => {
    c.beginPath()
    c.moveTo(-23, -12)
    c.bezierCurveTo(-45, -25, -12, -52, 3, -26)
    c.bezierCurveTo(28, -52, 49, -8, 27, 1)
    c.bezierCurveTo(52, 22, 11, 48, -1, 25)
    c.bezierCurveTo(-31, 47, -53, 3, -23, -12)
    fill(grad(-37, 72, ['#fff', '#fff7bc', '#ffcc55']), '#80421c', 4)
    line([-12, 5, -6, -3, 4, 6, 10, -4], '#d78423', 5)
  })
}
function sock(x, y, size, i, rot = -0.18) {
  at(x, y, size / 100, rot, () => {
    const pal = colors[i]
    c.beginPath()
    c.moveTo(-27, -41)
    c.lineTo(22, -41)
    c.lineTo(22, 2)
    c.bezierCurveTo(69, 0, 63, 44, 35, 44)
    c.lineTo(-8, 44)
    c.quadraticCurveTo(-27, 44, -27, 20)
    c.closePath()
    fill(grad(-37, 81, pal), ink, 6)
    rect(-33, -54, 62, 21, 7, pal, ink, 5)
    if (!i) for (let y of [-17, 0]) line([-22, y, 17, y], ivory, 8)
    if (i === 1) for (let n = 0; n < 3; n++) dot(n === 1 ? 8 : -12, n * 16 - 18, 6, ivory, null)
    if (i === 2) star(-3, -5, 21, ivory)
    line([33, 9, 31, 36], ivory, 6)
  })
}
function duck(x, y, r, a = 0) {
  at(x, y, r / 48, a, () => {
    oval(1, 15, 46, 29, gold, ink, 5)
    dot(-14, -13, 30, gold)
    oval(-39, -7, 16, 8, '#ff7226', ink, 4)
    dot(-20, -19, 5, ink, null)
    oval(11, 13, 22, 12, '#ffdf54', '#ce6509', 3)
  })
}
function bubble(x, y, r) {
  dot(x, y, r, '#98eafa8f', '#e1fbff', 3)
  oval(x - r * 0.34, y - r * 0.47, r * 0.28, r * 0.17, '#fff', null)
}
function shape(x, y, i, r) {
  if (!i) dot(x, y, r, red, ink, 4)
  if (i === 1) rect(x - r, y - r, r * 2, r * 2, 6, blue, ink, 4)
  if (i === 2) star(x, y, r * 1.24)
}
function itemIcon(j, x, y) {
  if (j < 3) food(x, y, 0.39, j, -0.12)
  if (j === 3) popcorn(x, y, 41)
  if (j === 4) sock(x, y, 77, 1)
  if (j === 5) duck(x, y, 42, -0.14)
}
function extraParticle(f) {
  const r = f.r
  if (f.kind === 'corn') popcorn(0, 0, r * 1.57)
  if (f.kind === 'sock') sock(0, 0, r * 3.6, f.variant)
  if (f.kind === 'bubble') bubble(0, 0, r * 1.75)
  if (f.kind === 'duck') duck(0, 0, r * 2)
  if (f.kind === 'ribbon') rect(-5, -r, 12, r * 2, 4, f.col, navy, 1.5)
}
const lampX = (i) => (i - 1.5) * 123
const sockPos = (i) => [Math.cos((i * pi) / 3) * 150, Math.sin((i * pi) / 3) * 150 - 230]
const keyX = (i) => (i - 1) * 153
function popcornCart() {
  // Glass cooking chamber with an enamel striped awning.
  rect(-270, -449, 540, 380, 28, ['#b6edf3', '#ffedaa', '#ffc73d'])
  for (let i = -1; i <= 1; i += 2) {
    rect(i * 267 - 16, -445, 32, 380, 6, red)
    dot(185 * i, -47, 48, navy)
    dot(185 * i, -47, 36, red)
    screw(185 * i, -47, 18)
  }
  for (let i = 0; i < 22; i++) popcorn(-232 + i * 22, -331 + 12 * Math.cos(i * 5 + t), 27)
  rect(-300, -516, 600, 100, 42, red)
  for (let i = 0; i < 9; i++) {
    let x = -292 + i * 65
    rect(x, -484, 65, 91, [6, 6, 31, 31], i % 2 ? ['#fff', '#ffebbe'] : red, ink, 4)
  }
  rect(-272, -544, 544, 68, 28, gold)
  if (g.scene !== 2 || !g.done) word('POP  •  POP  •  POP', 0, -509, 42, ink, 473)
  rect(-276, -306, 552, 236, 25, red)
  rect(-259, -292, 518, 203, 15, ['#78222c', '#51233e'])
  for (let i = 0; i < 4; i++) {
    let x = lampX(i),
      on = lamps() & (1 << i)
    if (on) dot(x, -251, 63, '#fff29355', null)
    chrome(x - 21, -212, 42, 22)
    dot(x, -249, 46, on ? gold : ['#b5c1cd', '#544d62'])
    line([x - 16, -248, x - 8, -233, x + 7, -259, x + 16, -242], on ? ivory : ink, 6)
    dot(x - 16, -268, 8, '#fff9', null)
    pillow(x - 46, -178, 92, 74, 18, on ? green : blue)
    word(i + 1, x, -142, 42, ivory, 67, navy, 6)
  }
}
function washer() {
  rect(-279, -489, 558, 465, 49, blue, ink, 8)
  rect(-265, -478, 530, 431, 38, null, '#a6edff', 5)
  for (let i of [-1, 1]) {
    dot(i * 224, -430, 30, silver)
    line([i * 224, -434, i * 224 + 10, -447], navy, 6)
  }
  rect(-146, -510, 292, 72, 26, teal)
  if (g.scene !== 2 || !g.done) word('SPIN  •  ' + pairedCount() + ' / 3', 0, -476, 37, ivory, 252, navy)
  dot(0, -230, 215, silver, ink, 7)
  dot(0, -230, 202, ['#133253', '#237695', '#163754'])
  at(0, -230, 1, g.scene === 2 ? tau * 3 * g.u * g.u * (3 - 2 * g.u) : 0, () => {
    for (let i = 0; i < 3; i++) {
      const [x, y] = sockPos(i)
      line([x, y + 230, -x, -y - 230], isPaired(i) ? '#91ff7c' : '#9dcded', 9)
    }
    for (let i = 0; i < 6; i++) {
      const [x, y] = sockPos(i)
      dot(x, y + 230, 55, g.selected === i ? gold : isPaired(i) ? green : ['#fffbee', '#bfdaed'], ink, 5)
      sock(x - 5, y + 233, 77, g.socks[i])
    }
    dot(0, 0, 57, silver)
    gear(0, 0, 47, t * 0.65, teal, 8)
  })
}
function cannon() {
  for (let i = -1; i <= 1; i++)
    at(i * 122, -389, 1, i * 0.48, () => {
      rect(-44, -108, 88, 130, 20, gold)
      rect(-71, -142, 142, 61, 24, purple)
      oval(0, -135, 69, 19, ink, '#ffd957', 8)
    })
  rect(-284, -423, 568, 365, 51, purple, ink, 7)
  rect(-269, -405, 538, 331, 43, null, '#ffd9f2', 4)
  rect(-215, -380, 430, 107, 28, navy, ink)
  let step = g.scene === 1 ? demoStep() : -1
  for (let i = 0; i < 4; i++) {
    let x = (i - 1.5) * 98
    dot(x, -326, 38, i === step ? ivory : '#564569', ink, 4)
    if (step === i) shape(x, -326, g.pattern[i], 26)
    else if (step === -1 && i < g.keys.length) shape(x, -326, g.keys[i], 24)
    else word(i + 1, x, -326, 34, ivory)
  }
  for (let i = 0; i < 3; i++) {
    let x = keyX(i),
      glow =
        step >= 0
          ? i === g.pattern[step] && (t - g.demo) % 0.65 < 0.51
          : i === g.lastKey && t - g.flash < 0.25
    if (glow) dot(x, -182, 85, '#ffe459', '#ffffd7', 7)
    pillow(x - 65, -247, 130, 131, 29, glow ? ['#fff', '#ffec7c'] : ['#fff8e6', '#ffc9af'])
    shape(x, -183, i, 40)
  }
  rect(-297, -84, 594, 53, 25, gold)
  for (let i = -2; i <= 2; i++) star(i * 109, -57, 19, '#fff09c')
}
function walkInMachine(x, y, s) {
  const v = g.scene === 2 && !reduceMotion ? Math.sin(g.u * pi) : 0
  at(
    x + v * Math.sin(t * 38) * (g.ok ? 5 : 26),
    y - Math.abs(Math.sin(t * 18)) * v * (g.ok ? 8 : 34),
    s,
    v * Math.cos(t * 27) * (g.ok ? 0.022 : 0.095),
    () => {
      oval(0, -12, 308, 32, '#2b122453', null)
      if (g.job === 3) popcornCart()
      if (g.job === 4) washer()
      if (g.job === 5) cannon()
    }
  )
}
function guestNote() {
  if (g.job === 3) for (let i = 0; i < 4; i++) dot((i - 1.5) * 54, 47, 21, gold)
  if (g.job === 4) {
    sock(-78, 52, 65, 0)
    sock(74, 52, 65, 0)
    line([-36, 52, 36, 52], navy, 6)
  }
  if (g.job === 5)
    for (let i = 0; i < 4; i++) {
      if (g.peek) shape((i - 1.5) * 56, 53, g.pattern[i], 20)
      else word('?', (i - 1.5) * 56, 53, 47)
    }
}
function mark(x, y, r, i) {
  if (g.highlight === i && g.hiliteUntil > t) dot(x, y, r + 2 * Math.sin(t * 8), null, '#fff975', 8)
}
function guestBench() {
  const j = g.job
  walkInMachine(machineX, machineY, 1.1)
  workNote()
  at(206, 296, 1, 0.16, () => itemIcon(j, 0, 0))
  let msg = []
  if (j === 3) {
    for (let i = 0; i < 4; i++) {
      const [x, y] = workPoint(lampX(i), -205)
      if (zone('Switch ' + (i + 1), x - 66, y - 119, 132, 245, () => lampTap(i)))
        rect(x - 63, y - 118, 126, 245, 26, '#fff2', '#fff4a6')
      mark(x, y + 65, 64, i)
    }
    msg = ['Tap a numbered switch.', 'Its neighbors flip too!']
  } else if (j === 4) {
    for (let i = 0; i < 6; i++) {
      let [x, y] = workPoint(...sockPos(i))
      if (zone('Swap sock ' + (i + 1), x - 70, y - 70, 140, 140, () => sockTap(i), 'sock' + i))
        dot(x, y, 63, '#fff2', ivory)
      mark(x, y, 66, i)
    }
    msg = ['Tap two socks to swap.', 'Match across the drum.']
  } else {
    for (let i = 0; i < 3; i++) target(keyNames[i], ...workPoint(keyX(i), -183), 75, () => pressKey(i))
    msg =
      demoStep() >= 0 ? ['Watch the lights…', 'Then copy them.'] : ['Tap the shapes', 'in the same order.']
    button('Watch', 308, 845, 180, 108, playDemo, blue, 43)
    button(
      'Undo',
      751,
      845,
      168,
      108,
      () => {
        g.keys.pop()
        chirp(440, 210)
      },
      blue,
      43
    )
  }
  lines(msg, j === 5 ? 619 : 601, 906, j === 5 ? 34 : 41, j === 5 ? 236 : 557, ivory)
  button('Hint', 940, 845, 188, 108, hint, blue, 46)
  button('TEST', 1167, 834, 329, 144, test, green, 71, ready())
  zone('Catherine’s hint', 33, 786, 251, 226, hint)
  zone('Shwimp', 38, 0, 178, 181, () =>
    note(
      ['I accept payment in butter.', 'One spin cycle to the moon!', 'Technically, ducks are confetti.'][
        j - 3
      ]
    )
  )
  // Quick repair card on the left of the mat.
  at(198, 572, 1, -0.1, () => {
    pillow(-156, -126, 312, 252, 26, ['#fffbd3', '#ffe39c'])
    word(customers[j], 0, -69, 45)
    word(labels[j], 0, -11, 36, '#a5391b', 272)
    if (j === 3) word(lamps().toString(2).split('1').length - 1 + ' of 4 lit', 0, 62, 39)
    if (j === 4) word(pairedCount() + ' of 3 pairs', 0, 62, 39)
    if (j === 5) word(g.keys.length + ' of 4 keys', 0, 62, 39)
  })
}
