const imgs = artFiles.map((src) => {
  const img = new Image()
  img.src = src
  return img
})
function hit(z, p) {
  return p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h
}
function zone(name, x, y, w, h, run, item = null) {
  const z = { name, x, y, w, h, run, item }
  zones.push(z)
  return !paused && hit(z, mouse) && !drag
}
function target(name, x, y, r, run) {
  if (zone(name, x - r, y - r, 2 * r, 2 * r, run)) {
    dot(x, y, r - 4, '#fff2', '#ffffa6', 5)
  }
}
function button(name, x, y, w, h, run, pal = green, size = 64, enabled = true, item = null) {
  const over = zone(name, x, y, w, h, run, item)
  const d = over ? -5 : 0
  pillow(x, y + d, w, h, h * 0.42, enabled ? pal : ['#adbdcc', '#7890a7', '#5d637e'], ink)
  if (over) rect(x + 2, y + d + 2, w - 4, h - 4, h * 0.42, null, '#fff8ae', 5)
  at(x + 35, y + d + 26, 1, -0.48, () => oval(0, 0, 15, 5, '#fff9', null))
  word(
    name,
    x + w / 2,
    y + d + h / 2 + 1,
    size,
    ivory,
    w - 40,
    enabled ? (pal === green ? '#21501d' : navy) : '#3c4154',
    9
  )
}
function talk(a, offset = 320) {
  pillow(offset, 827, 1140 - offset, 155, 38, ['#fffbde', '#ffeaac', '#ffcf82'], '#512d20')
  lines(a, (1140 + offset) / 2, 906, 43, 1080 - offset, '#532810')
}
function tag(x, y) {
  pillow(x, y, 202, 69, 27, gold)
  word('Job ' + (queue.indexOf(g.job) + 1) + ' of ' + queue.length, x + 101, y + 34, 36, ink, 175)
}
function bell() {
  at(1290, 748, 1, t < (g.ring || 0) ? Math.sin(t * 65) * 0.1 : 0, () => {
    oval(0, 0, 111, 21, '#52202455', null)
    rect(-101, -26, 202, 30, 15, navy)
    chrome(-14, -115, 28, 33)
    chrome(-32, -129, 64, 20)
    c.beginPath()
    c.arc(0, -32, 88, pi, tau)
    fill(grad(-120, 95, ['#fff7af', '#ffcb26', '#dc6615']), ink, 6)
    rect(-97, -41, 194, 22, 9, gold)
    at(-44, -89, 1, -0.7, () => oval(0, 0, 21, 7, '#ffffbf', null))
  })
}
function counter() {
  if (g.choosing) return ticketBoard()
  const j = g.job
  at(177, 213, 1, -0.17, () => {
    word('JOB 0' + (queue.indexOf(j) + 1), 0, -17, 31, '#94461b', 220)
    word(faults[j], 0, 24, 38, '#502811', 251)
  })
  const start = () => {
    change(1)
    if (j === 5) playDemo()
    clink()
  }
  if (j >= 3) walkInMachine(759, 753, 0.938)
  else machine(759, 753, 0.938)
  bell()
  talk(tickets[j])
  button('FIX IT!', 1168, 835, 330, 142, start)
  zone('Open ' + labels[j], 470, 260, 641, 511, start)
  zone('Ring the bell', 1177, 617, 230, 165, () => {
    g.ring = t + 0.48
    chirp(1510, 1500, 0.94)
    chirp(2210, 2150, 0.56)
    discover('bell', 1290, 639, 'Ding! You just hired yourself.')
  })
  zone('Shrimp portrait', 984, 152, 177, 147, () =>
    discover('shrimp', 1068, 256, 'Our founder. No relation.')
  )
  zone('Spare parts', 0, 0, 390, 125, () => {
    burst(182, 92, 13, 'bolt', 0.58)
    discover('jars', 166, 71, 'Those were alphabetized!')
  })
  zone('Shwimp', 52, 297, 407, 344, () => {
    chirp(540, 870)
    note(
      pick([
        'What if breakfast came by air mail?',
        'I have a patent pending. In crayon.',
        'I can fix it. Probably.',
      ])
    )
  })
  zone(customers[j], 1178, 330, 321, 280, () => {
    chirp(450, 620)
    note(
      [
        'It ate my bread. Both slices.',
        'The walls are raspberry now.',
        'My customers are wearing helmets.',
        'The movie starts in ten minutes!',
        'It chased me down the street.',
        'The mayor is allergic to ducks.',
      ][j]
    )
  })
  button('Jobs', 94, 670, 290, 103, showTickets, blue, 53)
  zone('Choose job', 38, 140, 284, 128, showTickets)
  zone('Catherine', 35, 794, 271, 224, hint)
}
function pad(x, w, name, item, action, artFn, selected = false) {
  const hover = zone(name, x, 816, w, 173, action, item)
  pillow(
    x,
    hover ? 811 : 816,
    w,
    173,
    34,
    hover || selected ? gold : ['#244275', '#163366', '#25508b'],
    navy
  )
  at(x + w / 2, hover ? 881 : 886, 1, 0, artFn)
  word(name, x + w / 2, 956, 35, ivory, w - 23, navy, 6)
}
function workNote() {
  at(1300, 553, 1, 0.06, () => {
    lines(instruction(), 0, -65, 38, 274, '#243869')
    line([-90, -8, 90, -8], '#956a48', 3)
    if (g.job >= 3) guestNote()
    else if (!g.open) {
      for (let i = 0; i < 4; i++)
        if (!g.unscrewed.includes(i)) screw(-84 + 56 * i, 50, 21, 0.7)
        else dot(-84 + 56 * i, 50, 16, '#b79a6d')
    } else if (g.job === 0) {
      if (!g.removed) pliers(0, 55, 0.71, -0.14)
      else spring(0, 18, 92, g.target, silver, false, 49)
    } else if (g.job === 1) {
      line([-87, 23, -87, 83, 0, 83, 0, 23, 87, 23, 87, 83], '#243869', 12)
      line([63, 66, 87, 86, 110, 65], '#243869', 9)
    } else word('? + ? = ' + g.goal, 0, 53, 49, '#243869', 256)
  })
  zone('Read a hint', 1157, 202, 294, 510, hint)
}
function workshop() {
  const j = g.job
  tag(225, 54)
  if (j >= 3) return guestBench()
  const d = clamp((t - g.openAt) / 0.34)
  machine(machineX, machineY, zoom)
  if (g.open) {
    let s = zoom - 0.43 * d
    at(machineX + (221 - machineX) * d, 499 + d * 74 - 130 * Math.sin(pi * d), s, -0.12 * d, () => {
      c.translate(0, 223)
      cover(0.7)
    })
  }
  g.unscrewed.forEach((i) => {
    const [x, y] = tray[i]
    if (g.action?.i === i && t - g.action.time < 0.34) return
    at(x, y, 0.76, 0.5 + i, () => {
      chrome(-12, 0, 24, 49)
      for (let k = 0; k < 3; k++) line([-12, 16 + k * 10, 12, 12 + k * 10], ink, 3)
      screw(0, 0)
    })
  })
  workNote()
  if (!g.open) {
    bolts.forEach(([a, b], i) => {
      if (!g.unscrewed.includes(i)) target('Screw ' + (i + 1), ...workPoint(a, b), 52, () => unscrew(i))
    })
    pad(
      310,
      274,
      'Screwdriver',
      'driver',
      () => {
        g.tool = 'driver'
        note('Now tap a glowing screw.')
      },
      () => screwdriver(6, 0, 0.87, -0.11),
      g.tool === 'driver'
    )
    lines(
      ['Tap screws or drag across.', g.unscrewed.length + ' of 4 in the tray'],
      862,
      906,
      43,
      504,
      ivory
    )
  } else if (!j && !g.removed) {
    pad(
      315,
      286,
      'Pliers',
      'pliers',
      () => {
        g.tool = 'pliers'
        note('Tap the bent spring to pull it out.')
      },
      () => pliers(10, 0, 0.81, -0.1),
      g.tool === 'pliers'
    )
    lines(['Pull out the bent spring.', 'Tap it or drag the pliers.'], 877, 906, 41, 504, ivory)
    zone('Pull out spring', 632, 427, 235, 224, removeSpring)
  } else if (j === 1) {
    for (let i = 0; i < 6; i++) {
      let [x, y] = workPoint(...nodePos(i))
      if (
        zone('Turn pipe ' + (i + 1), x - 68, y - 68, 136, 136, () => turn(i)) ||
        (g.highlight === i && g.hiliteUntil > t)
      )
        rect(x - 63, y - 63, 126, 126, 20, '#fff2', '#fff477', 7)
    }
    lines(['Tap a pipe to turn it.', 'Make a path for the jam.'], 610, 903, 43, 592, ivory)
    button('Hint', 948, 846, 185, 113, hint, blue, 49)
  } else {
    for (let i = 0; i < 3; i++) {
      pad(
        308 + i * 282,
        266,
        !j ? i + 3 + ' loops' : 'Gear ' + (i + 1),
        'part' + i,
        () => fit(i),
        () => {
          if (!j) spring(0, -36, 84, i + 3, coils[i], false, 57)
          else {
            gear(0, 0, 59, t * 0.31, coils[i], 8 + i * 2)
            dot(0, 0, 23, ivory)
            word(i + 1, 0, 0, 34)
          }
        },
        !j && g.part === i
      )
    }
    if (j === 2)
      gearX.forEach((x, i) =>
        target('Gear socket ' + (i + 1), ...workPoint(x, -224), 84, () => {
          if (g.wheels[i]) {
            g.wheels[i] = 0
            chirp(400, 180)
          } else note('Tap a spare gear or drag it to this socket.')
        })
      )
    else zone('Spring socket', 648, 423, 220, 229, () => note('Tap a spare spring below or drag it here.'))
  }
  button('TEST', 1167, 834, 329, 144, test, green, 71, ready())
  zone('Catherine’s hint', 33, 786, 251, 226, hint)
  zone('Shwimp', 40, 0, 177, 185, () =>
    note(pick(['If it fits, it ships!', 'The tray is for screws. And cereal.', 'Safety third!']))
  )
  let act = g.action
  if (act && t - act.time < 0.34 && !drag?.swept) {
    let m = (t - act.time) / 0.34
    if (act.kind === 'screw') {
      screw(
        act.x + (act.to[0] - act.x) * m,
        act.y + (act.to[1] - act.y) * m - 126 * Math.sin(pi * m),
        23,
        m * 13
      )
      screwdriver(act.x - 97, act.y + 25, 1 - m * 0.8, -0.45 * m)
    } else {
      spring(760 - 470 * m, 478 - 200 * m, 143, 4, silver, true)
      pliers(647 - 470 * m, 522 - 200 * m, 1, -0.27)
    }
  }
}
function powerBar() {
  pillow(326, 845, 791, 119, 34, ['#163451', '#225775'])
  rect(380, 884, 683, 47, 16, red)
  rect(380 + 0.28 * 683, 884, 0.44 * 683, 47, 8, green)
  word('FLING HERE', 721, 907, 34, ivory, 236, '#335c1a', 6)
  let px = 380 + 683 * g.power
  line([px, 871, px, 939], ink, 18)
  line([px, 871, px, 939], 'white', 9)
  star(px, 870, 21)
}
function testing() {
  if (g.job >= 3) walkInShow()
  else {
    machine(710, 731, 1.12)
    if (g.job === 1) food(1262, 628, 0.67, 0, 0.14)
    if (g.fired && g.launched) {
      const [x, y] = flight(g.u)
      if (!g.landed && g.job !== 1) {
        c.save()
        c.setLineDash([20, 19])
        c.beginPath()
        for (let i = 0; i <= g.u; i += 0.025) c.lineTo(...flight(i))
        fill(null, '#fffef0', 10)
        c.restore()
      }
      food(
        x,
        y,
        g.job === 1 ? 0.52 : g.ok ? 0.74 : 0.99,
        g.job,
        g.u * tau * (g.error > 0 ? 3 : 1) + (!g.ok ? 0.47 : -0.1)
      )
      if (g.landed && !g.ok) {
        if (g.job === 1)
          for (let n = 0; n < 16; n++) {
            let a = n * 2.4,
              r = 65 + n * 5
            dot(x + Math.cos(a) * r, y + Math.sin(a) * r, n % 3 ? 10 : 18, red, '#83203d', 3)
          }
        for (let i = 0; i < 8; i++)
          star(
            x + Math.cos(t + (i * pi) / 4) * 138,
            y + Math.sin(t + (i * pi) / 4) * 98,
            14 + 6 * Math.sin(t * 8 + i)
          )
      }
    }
    fallout()
  }
  if (!g.fired) {
    powerBar()
    button('FLING!', 1165, 835, 333, 142, fire)
    zone('Launch at this power', 325, 821, 798, 170, fire)
    zone('Pull the lever', 992, 231, 174, 350, fire)
    pillow(1100, 332, 401, 102, 37, ['#fffbe1', '#ffd985'])
    lines(['Tap FLING', 'on green!'], 1300, 384, 40, 354)
    zone('Catherine’s hint', 10, 795, 242, 225, hint)
  } else if (!g.done) {
    lines(
      [
        [
          'Aim for the plate…',
          'Mind the jam…',
          'Stand back…',
          'Listen for the pop…',
          'Starting the spin cycle…',
          'Here comes the parade…',
        ][g.job],
      ],
      844,
      900,
      62,
      998,
      ivory
    )
  } else {
    if (g.ok) talk([g.result, g.reason], 267)
    else {
      pillow(262, 827, 639, 155, 38, ['#fffbde', '#ffeaac', '#ffcf82'], '#512d20')
      lines([g.result, g.reason], 581, 905, 39, 599, '#532810')
      button('More!', 921, 845, 219, 123, encore, red, 49)
    }
    button(
      g.ok
        ? stats.fixed.size === 5 && !stats.fixed.has(g.job)
          ? 'Finish'
          : 'Next job'
        : g.job === 2 && !g.wrongGears
        ? 'Retry'
        : 'Adjust',
      1165,
      835,
      330,
      142,
      next,
      g.ok ? green : blue,
      57
    )
    at(709, 180, 1, -0.071, () =>
      word(
        g.ok
          ? 'DING!'
          : g.job >= 3
          ? ['POP!!!', 'WHIRR!', 'QUACK!'][g.job - 3]
          : g.job === 1
          ? 'SPLOOT!'
          : g.error > 0
          ? 'WHOOSH!'
          : 'BONK!',
        0,
        0,
        105,
        g.ok ? '#ffec61' : '#ff9972',
        507,
        ink,
        15
      )
    )
  }
}
function receipt() {
  c.fillStyle = '#101c3c99'
  c.fillRect(0, 0, 1536, 1024)
  pillow(285, 70, 966, 878, 59, ['#fffddd', '#ffeaad', '#ffdd96'])
  rect(303, 88, 930, 842, 47, null, '#b2723b', 4)
  word('All fixed!', 768, 149, 76, '#ba381b', 795)
  word('Six repairs. Four happy customers.', 768, 226, 38, navy)
  queue.forEach((j, i) => {
    let y = 295 + i * 61
    at(407, y, 0.65, 0, () => itemIcon(j, 0, 0))
    word(labels[j], 455, y, 36, navy, 347, null, 0, 'left')
    word(customers[j], 868, y, 31, '#7c492e', 114)
    word(stats.tries[j] === 1 ? 'First try!' : stats.tries[j] + ' tests', 1046, y, 32, '#823623', 161)
    star(1150, y, 26)
  })
  line([368, 667, 1168, 667], '#bd7e45', 4)
  word(
    'Shop secrets  ' + stats.secrets.size + '/3      •      Mishaps  ' + stats.chaos.size + '/8',
    768,
    730,
    41,
    navy,
    800
  )
  button(
    'Play again',
    499,
    791,
    538,
    118,
    () => {
      fresh()
      clink()
    },
    green,
    56
  )
}
function menu() {
  zones = []
  c.fillStyle = '#0b1a35a8'
  c.fillRect(0, 0, 1536, 1024)
  pillow(315, 113, 906, 797, 56, ['#fff9d7', '#ffe598', '#ffcb6c'])
  word('Coffee break', 768, 202, 74, navy)
  for (const [key, label, y] of [
    ['music', 'Music', 320],
    ['effects', 'Effects', 448],
  ]) {
    const color = key === 'music' ? teal : blue
    rect(363, y - 54, 810, 108, 30, '#fff4c3', '#d89845', 4)
    word(label, 477, y, 43, navy, 183)
    rect(632, y - 13, 391, 26, 13, color, navy, 3)
    word(key === 'music' && musicFailed ? 'N/A' : levels[key] + '%', 1112, y, 36, navy, 97)
  }
  lines(
    [
      'Tap or drag parts to repair the machine.',
      'Tap Catherine for a hint. Explore the shop',
      'to find three secrets between repairs.',
    ],
    768,
    602,
    35,
    778
  )
  button(
    'Restart job',
    367,
    708,
    364,
    116,
    () => {
      toggle()
      if (!stats.fixed.has(g.job)) stats.tries[g.job] = 0
      job(g.job)
    },
    blue,
    46
  )
  button('Resume', 778, 708, 373, 116, toggle, green, 53)
}
function toggle() {
  paused = !paused
  for (const input of sliders) input.hidden = !paused
  canvas.focus()
  drag = null
  focus = -1
  zones = []
  chirp(220, 310)
}
function overlay() {
  const hover = zone('Pause and sound', 1414, 5, 116, 108, toggle)
  dot(1472, 56, 43, hover ? gold : blue, navy, 6)
  dot(1472, 56, 36, null, '#fff7', 3)
  for (let x of [1459, 1485]) rect(x - 7, 36, 14, 40, 5, ivory, navy, 3)
  if (g.until > t) {
    let y = g.scene === 0 ? 130 : 159
    pillow(323, y - 41, 894, 79, 31, ['#fffdea', '#ffe495'])
    word(g.tip, 770, y, 36, ink, 826)
  }
  if (drag && drag.moved && drag.z.item) {
    at(mouse.x, mouse.y, 1, 0, () => {
      const it = drag.z.item
      if (it === 'driver') screwdriver(-93, 44, 1, -0.39)
      else if (it === 'pliers') pliers(-90, 25, 1, -0.28)
      else {
        let i = +it.slice(-1)
        if (it.startsWith('sock')) sock(0, 0, 109, g.socks[i])
        else if (g.job) gear(0, 0, 75, 0, coils[i])
        else spring(0, -70, 140, i + 3, coils[i])
      }
    })
  }
  if (paused) menu()
  if (focus >= 0 && zones[focus]) {
    const { x, y, w, h } = zones[focus]
    rect(x, y, w, h, 16, null, navy, 11)
    rect(x, y, w, h, 16, null, '#fff337', 6)
  }
}
