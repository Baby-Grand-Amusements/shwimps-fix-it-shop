// The queue alternates Pip's café repairs with the walk-in customers.
const queue = [0, 3, 1, 4, 2, 5]
const customers = ['Pip', 'Pip', 'Pip', 'Rolo', 'Sudsy', 'Dot']
const tickets = [
  ['Pip’s café opens in an hour.', 'Her toaster won’t pop!'],
  ['Pip’s jam pump is leaking.', 'She’s down to her last jar!'],
  ['One last job for Pip.', 'Her waffle flinger is stuck!'],
  ['Rolo’s popcorn cart is cold.', 'Can you get the heaters on?'],
  ['Sudsy’s washer took a walk.', 'Balance the spin drum!'],
  ['Dot needs a confetti cannon.', 'Hers just keeps quacking.'],
]
const colors = [red, blue, gold]
const keyNames = ['circle', 'square', 'star']
// Each switch flips its own bulb and the ones immediately beside it.
// Keep the solution mask too, so Catherine can always give a useful hint.
const links = [3, 7, 14, 12]
function lamps() {
  return links.reduce((on, mask, i) => (g.switches & (1 << i) ? on ^ mask : on), 15)
}
function isPaired(i) {
  return g.socks[i] === g.socks[(i + 3) % 6]
}
function pairedCount() {
  return [0, 1, 2].filter(isPaired).length
}
function initWalkIn() {
  if (g.job < 3) return
  g.open = true
  g.switches = pick([3, 5, 6, 9, 10, 12])
  g.selected = -1
  do {
    g.socks = [0, 1, 2, 0, 1, 2]
    for (let i = 5; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1))
      ;[g.socks[i], g.socks[k]] = [g.socks[k], g.socks[i]]
    }
  } while (pairedCount())
  g.pattern = [pick([0, 1, 2])]
  while (g.pattern.length < 4) g.pattern.push(pick([0, 1, 2].filter((v) => v !== g.pattern.at(-1))))
  g.keys = []
  g.demo = -20
  g.flash = -20
}
function demoStep() {
  const elapsed = t - g.demo
  return elapsed >= 0 && elapsed < 2.6 ? Math.floor(elapsed / 0.65) : -1
}
function playDemo() {
  g.demo = t
  g.beat = -1
  g.until = 0
  g.peek = false
}
function playKey(i) {
  chirp([240, 440, 670][i], [430, 720, 990][i], 0.22, 0, 'triangle', 0.35)
  chirp([460, 830, 1290][i], [280, 520, 800][i], 0.2, 0.065)
}
function walkInTick() {
  if (g.scene === 1 && g.job === 5 && demoStep() >= 0 && demoStep() !== g.beat) {
    g.beat = demoStep()
    playKey(g.pattern[g.beat])
  }
}
function lampTap(i) {
  g.switches ^= 1 << i
  g.until = 0
  g.highlight = -1
  const on = lamps() & (1 << i)
  chirp(on ? 270 : 620, on ? 720 : 170, 0.17)
  if (!g.switches) {
    burst(734, 490, 13, 'stars', 0.67)
    clink()
  }
}
function sockTap(i) {
  g.until = 0
  g.highlight = -1
  let from = g.selected
  if (from === -1) {
    g.selected = i
    chirp(280, 470)
    return
  }
  g.selected = -1
  if (from === i) {
    chirp(430, 270)
    return
  }
  const before = pairedCount()
  ;[g.socks[from], g.socks[i]] = [g.socks[i], g.socks[from]]
  chirp(235, 480, 0.12)
  if (pairedCount() > before) {
    clink()
    burst(...workPoint(...sockPos(i)), 9, 'stars', 0.45)
  }
}
function pressKey(i) {
  if (demoStep() >= 0) return
  if (g.keys.length === 4) g.keys = []
  g.keys.push(i)
  g.lastKey = i
  g.flash = t
  g.until = 0
  playKey(i)
}
function walkInReady() {
  return g.job !== 5 || (g.keys.length === 4 && demoStep() < 0)
}
function walkInInstruction() {
  if (g.job === 3) return ['Turn on all', 'four heaters.']
  if (g.job === 4) return ['Match socks on', 'opposite sides.']
  return ['Copy the four', 'flashing shapes.']
}
function walkInHint() {
  if (g.job === 3) {
    if (!g.switches) return note('All four heaters are on. Press TEST!')
    const i = links.findIndex((m, n) => g.switches & (1 << n))
    g.highlight = i
    g.hiliteUntil = t + 5
    note('Press switch ' + (i + 1) + '. It flips its neighbors too.')
  } else if (g.job === 4) {
    if (pairedCount() === 3) return note('Three matching pairs. Press TEST!')
    if (g.selected < 0 || isPaired(g.selected)) g.selected = g.socks.findIndex((v, i) => !isPaired(i))
    const wanted = g.socks[(g.selected + 3) % 6]
    g.highlight = g.socks.findIndex((v, i) => v === wanted && i !== (g.selected + 3) % 6)
    g.hiliteUntil = t + 5
    note('Swap the selected sock with the glowing one.')
  } else {
    g.peek = true
    g.demo = -20
    note('I wrote the pattern on the clipboard for you.')
  }
}
function walkInFire() {
  g.ok =
    g.job === 3
      ? g.switches === 0
      : g.job === 4
      ? pairedCount() === 3
      : g.pattern.every((v, i) => g.keys[i] === v)
  g.error = g.ok ? 0 : 1
  g.selected = -1
  g.result = (
    g.ok
      ? ['Fresh popcorn!', 'Perfect spin!', 'Parade ready!']
      : ['Popcorn avalanche!', 'Sock cyclone!', 'A flock of ducks!']
  )[g.job - 3]
  g.reason = (
    g.ok
      ? [
          'One tub. Exactly as ordered.',
          'The socks came back in pairs!',
          'Glitter is now a business expense.',
        ]
      : [
          'Light every bulb. Even the end ones.',
          'Match each sock with the one across.',
          'Watch again or ask me for the pattern.',
        ]
  )[g.job - 3]
  g.pulses = 0
  chirp(170, 740, 0.6, 0, 'triangle', 0.25)
}
function walkInNext() {
  if (g.job === 5) {
    g.keys = []
    if (!g.peek) playDemo()
  }
  if (g.job === 4) g.selected = -1
}
function walkInTest() {
  const j = g.job
  g.u = clamp((g.elapsed - 0.48) / 1.28)
  if (!g.launched && g.elapsed > 0.48) {
    g.launched = true
    g.shake = t + (g.ok ? 0.12 : 0.3)
    chirp(190, 900, 0.27)
  }
  if (g.launched && !g.landed && g.pulses <= Math.floor(g.u * 8)) {
    let n = g.pulses++
    if (j === 3) {
      chirp(380 + n * 25, 115, 0.075, 0, 'sine', 0.42)
      burst(700, 310, g.ok ? 2 : 10, 'corn', g.ok ? 0.6 : 1.45)
    } else if (j === 4) {
      chirp(180 + n * 35, 360 + n * 35, 0.14)
      burst(720, 449, g.ok ? 2 : 9, 'bubble', g.ok ? 0.57 : 1.27)
      if (!g.ok) burst(701, 342, 4, 'sock', 1.8)
    } else {
      burst(720, 229, g.ok ? 9 : 4, 'ribbon', 1.23)
      if (!g.ok) {
        burst(700, 219, 3, 'duck', 1.45)
        chirp(335 + n * 16, 162, 0.15, 0, 'sawtooth', 0.048)
        chirp(235, 125, 0.12, 0.09, 'triangle', 0.19)
      }
    }
  }
  if (!g.landed && g.u === 1) {
    g.landed = true
    if (g.ok) {
      burst(1108, 469, 34, 'stars', 1.2)
      clink()
      chirp(850, 1450, 0.4, 0.2)
    } else {
      stats.chaos.add(j + ':1')
      g.shake = t + 0.36
      burst(728, 423, 29, ['corn', 'bubble', 'duck'][j - 3], 1.55)
      chirp(355, 52, 0.53, 0, 'triangle', 0.45)
    }
  }
  if (g.elapsed > 2.34) {
    g.done = true
    updateText(g.result + ' ' + g.reason)
  }
}
function advanceQueue() {
  stats.fixed.add(g.job)
  if (stats.fixed.size === queue.length) {
    change(3)
    burst(750, 396, 65, 'stars', 1.5)
    clink()
  } else job(queue.find((j) => !stats.fixed.has(j)))
}
function showTickets() {
  g.choosing = !g.choosing
  focus = -1
  zones = []
  g.until = 0
  clink()
}
function ticketBoard() {
  c.fillStyle = '#14273eb5'
  c.fillRect(0, 0, 1536, 1024)
  pillow(197, 70, 1142, 879, 54, ['#fff2be', '#ffd085', '#db9054'])
  word('Job tickets', 768, 169, 75, ink)
  word('Choose a repair', 768, 241, 36)
  queue.forEach((j, i) => {
    const x = 244 + (i % 2) * 537,
      y = 304 + Math.floor(i / 2) * 152,
      fixed = stats.fixed.has(j)
    const over = zone(customers[j] + ' • ' + labels[j], x, y, 511, 130, () => {
      clink()
      job(j)
    })
    pillow(x, y, 511, 130, 24, over ? gold : fixed ? ['#e9ffcc', '#bcf69c'] : ['#fffdfa', '#ffeab0'])
    itemIcon(j, x + 69, y + 67)
    word(customers[j], x + 139, y + 41, 34, '#914612', 282, null, 0, 'left')
    word(labels[j], x + 139, y + 88, 40, navy, 305, null, 0, 'left')
    if (fixed) star(x + 465, y + 57, 32)
  })
  button('Back', 585, 798, 366, 106, showTickets, blue, 49)
}
