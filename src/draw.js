'use strict'
const canvas = document.querySelector('canvas'),
  c = canvas.getContext('2d', { alpha: false })
const ink = '#2e1921',
  navy = '#17294c',
  ivory = '#fff5cf',
  gold = ['#fff99b', '#ffce29', '#ff9f0f', '#ce640f'],
  silver = ['#fffefc', '#acabc8', '#f4f4ff', '#767087', '#433c56'],
  green = ['#c6ff41', '#71d913', '#4fb608', '#258305'],
  blue = ['#84eeff', '#339bff', '#1473d3', '#0a4096'],
  red = ['#ff9e80', '#ff4435', '#ed1919', '#a21022'],
  teal = ['#92ffda', '#22cbbb', '#0d9b98', '#09606d'],
  purple = ['#ebb0ff', '#bb64fb', '#9037cd', '#4e2297']
const pi = Math.PI,
  tau = 2 * pi,
  clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(x, b)),
  pick = (a) => a[Math.floor(Math.random() * a.length)]
function at(x, y, s, rot, fn) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.rotate(rot)
  fn()
  c.restore()
}
function grad(y, h, colors, x = 0, w = 0) {
  const g = c.createLinearGradient(x, y, x + w, y + h)
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
  return g
}
function fill(color, b = ink, l = 5) {
  if (color) {
    c.fillStyle = color
    c.fill()
  }
  if (b && l) {
    c.strokeStyle = b
    c.lineWidth = l
    c.stroke()
  }
}
function rect(x, y, w, h, r, col, b = ink, l = 5) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  fill(Array.isArray(col) ? grad(y, h, col) : col, b, l)
}
function oval(x, y, w, h, col, b = ink, l = 5) {
  c.beginPath()
  c.ellipse(x, y, w, h, 0, 0, tau)
  fill(Array.isArray(col) ? grad(y - h, h * 2, col) : col, b, l)
}
function dot(x, y, r, col, b = ink, l = 5) {
  oval(x, y, r, r, col, b, l)
}
function line(points, col = ink, w = 5) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  fill(null, col, w)
}
function word(t, x, y, size, col = navy, width = 1500, b = null, l = 6, align = 'center') {
  c.textAlign = align
  c.textBaseline = 'middle'
  c.font = '700 ' + size + 'px Fredoka, sans-serif'
  if (b) {
    c.strokeStyle = b
    c.lineWidth = l
    c.strokeText(t, x, y, width)
  }
  c.fillStyle = col
  c.fillText(t, x, y, width)
}
function lines(a, x, y, size, width, col = navy) {
  a.forEach((t, i) => word(t, x, y + (i - (a.length - 1) / 2) * size * 1.09, size, col, width))
}
function pillow(x, y, w, h, r, palette, b = ink) {
  rect(x, y + 7, w, h, r, '#20102ba6', null)
  rect(x, y, w, h, r, palette, b, 6)
  rect(x + 6, y + 6, w - 12, h - 15, Math.max(2, r - 6), null, '#fff9c77a', 3)
  line([x + r, y + 9, x + w - r, y + 9], '#fffad589', 4)
}
function star(x, y, r, col = '#ffdb39', points = 5) {
  c.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const a = (i * pi) / points - pi / 2,
      d = i % 2 ? r * 0.5 : r
    c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d)
  }
  c.closePath()
  fill(col, '#893e1f', r * 0.11)
}
function screw(x, y, r = 22, angle = 0) {
  at(x, y, r / 22, angle, () => {
    dot(0, 2, 23, '#625569', ink, 4)
    dot(0, 0, 21, silver, ink, 3)
    line([-9, 0, 9, 0], ink, 6)
    line([0, -9, 0, 9], ink, 6)
    oval(-9, -12, 6, 2, 'white', null)
  })
}
function gear(x, y, r, a, pal = blue, n = 10) {
  at(x, y, r / 80, a, () => {
    c.beginPath()
    for (let i = 0; i < n * 4; i++) {
      let d = i % 4 === 1 || i % 4 === 2 ? 80 : 65,
        u = (i * tau) / (4 * n)
      c.lineTo(d * Math.cos(u), d * Math.sin(u))
    }
    c.closePath()
    fill(grad(-80, 160, pal), ink, 5)
    dot(0, 0, 54, '#0001', '#fff6', 3)
    for (let i = 0; i < 5; i++)
      dot(39 * Math.cos((i * tau) / 5), 39 * Math.sin((i * tau) / 5), 9, '#362d49', ink, 3)
    dot(0, 0, 24, pal, ink, 4)
    screw(0, 0, 16)
  })
}
function spring(x, y, h, n, pal = silver, bent = false, w = 55) {
  const d = h / n
  for (let i = 0; i < n; i++) {
    let dx = bent ? (i % 2 === 0 ? -20 : 20) : 0
    at(x + dx, y + d * (i + 0.5), 1, bent ? (i % 2 ? 0.21 : -0.25) : 0, () => {
      for (let j = 0; j < 3; j++) {
        c.beginPath()
        c.moveTo(-w, -d / 2)
        c.bezierCurveTo(-w, -d * 0.97, w, -d * 0.97, w, -d * 0.5)
        c.bezierCurveTo(w, d * 0.12, -w, -d * 0.12, -w, d * 0.5)
        fill(null, [ink, pal[2], pal[0]][j], [20, 13, 5][j])
        c.translate(-1, -2)
      }
    })
  }
}
function screwdriver(x, y, s, a) {
  at(x, y, s, a, () => {
    rect(-24, -13, 118, 26, 8, silver, ink, 4)
    rect(69, -15, 39, 30, 9, silver, ink, 4)
    line([86, 0, 106, 0], '#565069', 4)
    rect(-50, -30, 48, 60, 11, gold)
    pillow(-126, -39, 108, 78, 26, red)
    rect(-113, -10, 81, 20, 10, gold, ink, 3)
  })
}
function pliers(x, y, s, a) {
  at(x, y, s, a, () => {
    for (let k of [-1, 1]) {
      c.save()
      c.scale(1, k)
      line([-122, 48, -80, 24, -46, 21, 1, 0, 46, 22, 93, 11], ink, 35)
      line([-122, 48, -80, 24, -46, 21, 1, 0, 46, 22, 93, 11], '#bdb8d4', 25)
      line([-122, 48, -80, 24, -46, 21], ink, 44)
      line([-122, 48, -80, 24, -46, 21], '#f32d29', 34)
      line([-120, 41, -80, 18, -52, 15], '#ffab73', 6)
      c.restore()
    }
    dot(0, 0, 32, silver)
    screw(0, 0, 14)
  })
}
function food(x, y, s, k, a = 0) {
  at(x, y, s, a, () => {
    if (k === 0) {
      for (let j = 0; j < 2; j++) {
        c.beginPath()
        c.moveTo(-81, -28)
        c.bezierCurveTo(-140, -81, -67, -139, 0, -102)
        c.bezierCurveTo(85, -136, 130, -68, 81, -28)
        c.lineTo(81, 65)
        c.quadraticCurveTo(81, 84, 61, 84)
        c.lineTo(-63, 84)
        c.quadraticCurveTo(-81, 84, -81, 65)
        c.closePath()
        fill(j ? grad(-95, 175, ['#fff3a2', '#ffc15b', '#ffac35']) : '#c66b1d', j ? '#f79528' : ink, 6)
        c.scale(0.85, 0.85)
      }
      for (let i = 0; i < 14; i++)
        dot(-65 + ((i * 31) % 130), -85 + ((i * 47) % 148), 3 + (i % 4), '#ad4f1e45', null)
    } else if (k === 1) {
      for (let i = 0; i < 7; i++)
        dot(Math.cos((i * tau) / 7) * 51, Math.sin((i * tau) / 7) * 52, 41, red, ink, 5)
      dot(0, 0, 55, red, null)
      oval(-35, -43, 21, 10, '#fff9', null)
    } else {
      rect(-94, -84, 188, 168, 46, ['#ffc043', '#da721f'], ink, 7)
      rect(-87, -78, 174, 147, 38, '#ffda62', '#fbb23f', 5)
      for (let i = -2; i <= 2; i++)
        for (let j = -2; j <= 2; j++)
          rect(i * 31 - 12, j * 26 - 15, 24, 21, 6, ['#b6511b', '#ffaf34'], '#e98221', 3)
      rect(-22, -26, 46, 42, 8, gold, '#a75319', 4)
    }
  })
}
