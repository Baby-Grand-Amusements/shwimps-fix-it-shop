const bolts = [
  [-211, -349],
  [211, -349],
  [-211, -96],
  [211, -96],
]
const nodePos = (i) => [((i % 3) - 1) * 125, Math.floor(i / 3) * 125 - 285]
const pipeGoal = [2, 1, 2, 0, 3, 0],
  pipeOrder = [0, 3, 4, 1, 2, 5]
const gearX = [-80, 80]
const coils = [blue, gold, red]
function chrome(x, y, w, h, r = 12) {
  rect(x, y, w, h, r, silver, ink, 5)
}
function lever(drop) {
  rect(253, -328, 46, 211, 25, gold, ink, 5)
  rect(264, -310, 24, 176, 14, '#321b30', ink, 3)
  let y = -375 + drop * 186
  line([277, -183, 332, y], ink, 32)
  line([277, -183, 332, y], '#9f98ac', 22)
  line([273, -183, 327, y], '#eee9ed', 6)
  dot(332, y, 44, red, ink, 6)
  oval(320, y - 21, 14, 9, '#fff8d9', null)
}
function cover(size = 1) {
  const p = [red, teal, purple][g.job]
  rect(-254, -391, 508, 335, 47, p, ink, 7)
  rect(-244, -382, 488, 315, 39, null, '#fff6', 4)
  for (let i = 0; i < 3; i++) chrome(-121, -348 + 36 * i, 242, 22)
  dot(0, -150, 68, '#70213e', ink, 6)
  dot(0, -155, 65, silver, ink, 5)
  dot(0, -155, 54, grad(-207, 104, ['#837f93', '#fff', '#aaa6be']), '#9d8fa6', 3)
  for (let i = -3; i <= 3; i++) at(0, -155, 1, i * 0.45, () => line([0, -78, 0, -88], ivory, 6))
  at(0, -155, 1, -0.45, () => line([0, -10, 0, -42], ink, 8))
  bolts.forEach(([x, y], i) => {
    dot(x, y, 20, '#341e2c', '#ffddbb', 4)
    if (size === 1 && !g.unscrewed.includes(i)) {
      if (g.scene === 1) dot(x, y, 31 + 3 * Math.sin(6 * t + i), null, '#ffee73', 6)
      screw(x, y, 24, Math.PI / 4)
    }
  })
}
function coilWorks(speed, kick) {
  for (let x of [-192, 192]) {
    chrome(x - 12, -372, 24, 283)
    chrome(x - 44, -290, 88, 23)
  }
  gear(-125, -178, 75, t * speed, blue)
  gear(-200, -255, 42, -t * speed * 1.8, gold, 8)
  rect(-212, -350, 420, 42, 10, gold)
  chrome(-68, -114, 170, 43)
  rect(-101, -353 + kick, 220, 75, 15, gold)
  screw(-74, -310 + kick, 15)
  screw(99, -310 + kick, 15)
  if (!g.removed || g.part >= 0) {
    let bad = !g.removed
    spring(19, -254 + kick, 145 - kick, bad ? 4 : g.part + 3, bad ? silver : coils[g.part], bad)
    if (bad && g.scene === 1) rect(-70, -270, 180, 176, 36, null, '#ffe66a', 5)
  } else {
    c.setLineDash([12, 12])
    rect(-56, -267, 150, 152, 20, '#feec7c25', '#ffe06a', 5)
    c.setLineDash([])
    word('?', 18, -182, 84, ivory)
  }
  chrome(-22, -288 + kick, 86, 32)
  chrome(-27, -123, 94, 24)
}
function pipeLine(points, lit = false) {
  line(points, ink, 58)
  line(points, lit ? '#ff3844' : '#c59956', 49)
  line(points, lit ? '#ff758c' : '#ffe38a', 34)
  line(points, lit ? '#ffe0ce' : '#fff8c6', 8)
}
function pipe(i, x, y, angle, lit) {
  at(x, y, 1, angle, () => {
    rect(-59, -59, 118, 118, 19, lit ? green : blue, ink, 5)
    rect(-52, -52, 104, 104, 15, null, '#ffffff55', 3)
    pipeLine([0, -62, 0, 0, 62, 0], lit)
    dot(0, 0, 14, lit ? red : gold, ink, 3)
    dot(-4, -4, 4, '#fff', null)
  })
}
function jamWorks() {
  pipeLine([-236, -285, -183, -285], true)
  pipeLine([184, -160, 238, -160], g.ok && g.scene === 2)
  for (let i = 0; i < 6; i++) {
    let [x, y] = nodePos(i),
      a = (g.pipes[i] * pi) / 2
    if (g.turn === i) a -= (Math.pow(clamp(1 - (t - g.turned) / 0.16), 2) * pi) / 2
    pipe(i, x, y, a, g.scene === 2 && pipeOrder.indexOf(i) < g.flow)
  }
}
function wheelWorks(speed) {
  chrome(-225, -245, 450, 39)
  gear(-197, -224, 48, t * speed * 1.6, gold, 8)
  gear(197, -224, 48, -t * speed * 1.6, gold, 8)
  for (let i = 0; i < 2; i++) {
    let x = gearX[i],
      v = g.wheels[i]
    dot(x, -224, 79, '#2e1e31', '#ddd2ec', 4)
    if (v) {
      gear(x, -224, 81, (i ? 1 : -1) * t * speed, coils[v - 1], v * 2 + 6)
      dot(x, -224, 31, ivory)
      word(v, x, -224, 45)
    } else {
      c.setLineDash([11, 10])
      dot(x, -224, 69, null, '#ffe153', 5)
      c.setLineDash([])
      screw(x, -224, 20)
    }
  }
  rect(-132, -373, 264, 57, 18, navy, ink, 4)
  word(
    (g.wheels[0] || '?') + ' + ' + (g.wheels[1] || '?') + ' = ' + (g.wheels[0] + g.wheels[1]),
    0,
    -344,
    40,
    '#ffed78',
    225
  )
  for (let i = 0; i < 6; i++)
    dot((i - 2.5) * 37, -108, 14, i < g.wheels[0] + g.wheels[1] ? gold : '#39273e', ink, 3)
}
function machine(x, y, s) {
  const j = g.job,
    pal = [red, teal, purple][j],
    test = g.scene === 2
  let drop = test ? clamp((0.4 - g.elapsed) * 10) : 0
  let wobble = test && !g.done ? Math.sin(g.elapsed * 78) * drop * 4 : 0
  if (j === 2 && test && !g.fired) drop = g.power
  at(x + wobble, y, s, 0, () => {
    oval(0, -13, 343, 33, '#2b122455', null)
    for (let side of [-1, 1])
      rect(side * 218 - 43, -75, 86, 74, 25, ['#242033', '#5c5060', '#312839'], ink, 6)
    if (j === 1) {
      rect(-147, -525, 294, 175, 54, ['#fff8fe', '#ebf9fa', '#6acfbc'], ink, 7)
      rect(-134, -500, 268, 119, 42, ['#ff5661', '#ad1143'], ink, 3)
      for (let i = 0; i < 6; i++) dot(-95 + i * 38, -481 + Math.sin(i * 3 + t) * 7, 10, '#fff6', null)
      chrome(-147, -540, 294, 35, 14)
      rect(-113, -555, 226, 27, 14, teal)
      oval(-104, -483, 9, 22, '#fffd', null)
    }
    rect(-300, -453, 600, 406, 87, pal, ink, 7)
    rect(-287, -443, 574, 367, 80, null, '#fff6', 5)
    if (j !== 1) {
      chrome(-194, -466, 388, 52, 27)
      rect(-166, -453, 332, 27, 14, '#321d35', ink, 5)
      c.save()
      c.beginPath()
      c.rect(-175, -650, 350, 208)
      c.clip()
      if (!test || !g.fired || g.elapsed < 0.4)
        food(0, -452 + drop * 68 + (g.scene === 0 ? Math.sin(t * 3) * 4 : 0), 1.04, j, -0.06)
      c.restore()
    }
    rect(-312, -89, 624, 61, 27, pal, ink, 6)
    line([-287, -76, -208, -76], '#fff4bf', 6)
    line([208, -76, 287, -76], '#fff4bf', 6)
    rect(-275, -410, 550, 368, 55, pal, ink, 6)
    rect(-262, -398, 524, 350, 48, null, '#fff9', 5)
    rect(-250, -389, 500, 331, 40, ['#211a31', '#5a495f', '#806079'], ink, 7)
    if (g.open || test || g.scene === 0) {
      bolts.forEach(([a, b]) => screw(a, b, 16, 0.7))
      if (j === 0) coilWorks(test ? 4 : 0.4, drop * 58)
      if (j === 1) jamWorks()
      if (j === 2) wheelWorks(test ? 5 : 0.38)
    } else cover()
    if (j !== 1) lever(drop)
    else {
      pipeLine([247, -160, 330, -160, 330, -117], test && g.ok)
      chrome(297, -133, 66, 29)
      for (let [ax, ay] of [
        [-222, -285],
        [231, -160],
      ]) {
        line([ax - 10, ay - 13, ax + 6, ay, ax - 10, ay + 13], ink, 10)
      }
    }
    at(-244, -413, 1, 0.76, () => oval(0, 0, 7, 20, '#fff8', null))
  })
}
