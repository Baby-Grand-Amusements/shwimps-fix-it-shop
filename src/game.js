const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
let t = 0,
  g,
  stats,
  fx = [],
  zones = [],
  mouse = { x: -100, y: 0 },
  drag = null,
  focus = -1,
  paused = false
let world = Matter.Engine.create(),
  acc = 0
const { Bodies, Body, Composite, Engine } = Matter
const labels = ['Toaster', 'Jam pump', 'Waffle flinger', 'Popcorn cart', 'Spin washer', 'Confetti cannon']
const faults = [
  'Toast won’t pop!',
  'Jam won’t flow!',
  'Waffles stuck!',
  'No popcorn!',
  'Washer walks!',
  'It quacks!',
]
const statusNode = document.querySelector('#status')
const machineX = 738,
  machineY = 743,
  zoom = 1.1
const tray = [
  [178, 256],
  [264, 257],
  [185, 329],
  [270, 324],
]
const workPoint = (x, y) => [machineX + x * zoom, machineY + y * zoom]
function chirp(a, b, d = 0.13, delay = 0, k = 'sine', v = 0.17) {
  if (!musicContext || !levels.effects) return
  const ac = musicContext,
    o = ac.createOscillator(),
    amp = ac.createGain(),
    start = ac.currentTime + delay
  o.type = k
  o.frequency.setValueAtTime(a, start)
  o.frequency.exponentialRampToValueAtTime(b, start + d)
  amp.gain.setValueAtTime(0.0001, start)
  amp.gain.exponentialRampToValueAtTime(v, start + 0.009)
  amp.gain.exponentialRampToValueAtTime(0.0001, start + d)
  o.connect(amp)
  amp.connect(effectsBus)
  o.start(start)
  o.stop(start + d + 0.04)
}
function clink() {
  chirp(680, 1300, 0.075)
  chirp(1750, 1520, 0.18, 0.055, 'sine', 0.09)
}
function updateText(txt) {
  statusNode.textContent = txt
}
function note(txt, d = 2.65) {
  g.tip = txt
  g.until = t + d
  updateText(txt)
}
function change(scene) {
  g.scene = scene
  g.start = t
  g.until = 0
  g.tip = ''
  g.tool = ''
  g.shake = 0
  focus = -1
  zones = []
  drag = null
  updateText(
    scene === 0
      ? faults[g.job]
      : scene === 1
      ? instruction().join(' ')
      : scene === 2
      ? 'Testing ' + labels[g.job]
      : 'Shop closed. Six repairs complete!'
  )
}
function fresh() {
  stats = {
    tries: queue.map(() => 0),
    fixed: new Set(),
    secrets: new Set(),
    chaos: new Set(),
    round: 1 + (stats?.round || 0),
  }
  job(0)
}
function job(j) {
  clearParticles()
  g = {
    job: j,
    open: false,
    unscrewed: [],
    removed: false,
    part: -1,
    wheels: [0, 0],
    goal: pick([3, 4, 5]),
    target: stats.round === 1 ? 4 : pick([3, 4, 5]),
    pipes: pipeGoal.map((n) => (n + pick([1, 2, 3])) % 4),
    turn: -1,
    turned: -10,
    action: null,
    elapsed: 0,
    ok: false,
    done: false,
    flow: 0,
  }
  initWalkIn()
  change(0)
}
function instruction() {
  if (g.job >= 3) return walkInInstruction()
  if (!g.open) return ['Tap each shiny screw', 'to open the front.']
  if (!g.job && !g.removed) return ['Use the pliers on', 'the bent spring.']
  if (!g.job) return ['Fit a spring with', g.target + ' loops.']
  if (g.job === 1) return ['Turn the pipes to', 'connect both arrows.']
  return ['Fit two gears that', 'add up to ' + g.goal + '.']
}
function hint() {
  if (g.scene === 0) return note('Tap the machine to start a repair.')
  if (g.scene === 2 && !g.fired) return note('Tap FLING while the needle is in the green.')
  if (g.scene !== 1) return note('Catherine approves this much breakfast.')
  if (g.job >= 3) return walkInHint()
  if (!g.open) return note('Tap the four glowing screws, one at a time.')
  if (!g.job)
    return note(
      !g.removed
        ? 'Drag the pliers onto the bent spring.'
        : 'Try the ' + ['blue', 'yellow', 'red'][g.target - 3] + ' spring. Count the loops!'
    )
  if (g.job === 1) {
    let i = pipeOrder.find((n) => g.pipes[n] % 4 !== pipeGoal[n])
    if (i === undefined) return note('A perfect path. Give it a test!')
    g.highlight = i
    g.hiliteUntil = t + 4
    const clicks = (pipeGoal[i] - (g.pipes[i] % 4) + 4) % 4
    return note('Turn the glowing pipe ' + clicks + (clicks === 1 ? ' more click.' : ' more clicks.'))
  }
  note('Try a 2 and a ' + (g.goal - 2) + '. You can tap a gear to remove it.')
}
function clearParticles() {
  fx = []
  Composite.clear(world.world, false)
  Engine.clear(world)
  Composite.add(world.world, Bodies.rectangle(768, 783, 1660, 84, { isStatic: true }))
  world.gravity.y = 1.45
}
function burst(x, y, n, kind = 'stars', force = 1) {
  for (let i = 0; i < n; i++) {
    let r = kind === 'jam' ? 12 + Math.random() * 24 : 6 + Math.random() * 14
    const body = Bodies.circle(x + Math.random() * 45 - 22, y, r * 0.7, {
      restitution: 0.53,
      frictionAir: 0.006,
      collisionFilter: { group: -1 },
    })
    Body.setVelocity(body, { x: (Math.random() - 0.5) * force * 29, y: -(Math.random() * 19 + 3) * force })
    Body.setAngularVelocity(body, Math.random() * 0.43 - 0.2)
    Composite.add(world.world, body)
    fx.push({
      body,
      r,
      kind,
      variant: Math.floor(Math.random() * 3),
      end: t + 1.1 + Math.random() * 1.6,
      col: pick(['#ffdf28', '#4feded', '#ff7182', '#ff9b25']),
    })
  }
}
function effects(dt) {
  if (!fx.length) return
  acc += dt
  while (acc > 1 / 60) {
    Engine.update(world, 1000 / 60)
    acc -= 1 / 60
  }
  fx = fx.filter((f) => {
    if (f.end < t) {
      Composite.remove(world.world, f.body)
      return false
    }
    const { position: p, angle } = f.body
    at(p.x, p.y, clamp((f.end - t) * 3), angle, () => {
      extraParticle(f)
      if (f.kind === 'stars') star(0, 0, f.r, f.col)
      if (f.kind === 'jam') food(0, 0, f.r / 74, 1)
      if (f.kind === 'crumb') rect(-f.r / 2, -f.r / 2, f.r, f.r, 4, '#ffb833', '#753719', 2)
      if (f.kind === 'waffle') food(0, 0, f.r / 33, 2)
      if (f.kind === 'toast') food(0, 0, f.r / 36, 0)
      if (f.kind === 'bolt') screw(0, 0, f.r)
    })
    return true
  })
}
function discover(id, x, y, txt) {
  if (!stats.secrets.has(id)) {
    stats.secrets.add(id)
    burst(x, y, 12)
    clink()
  } else chirp(270, 500)
  note(txt + '  (' + stats.secrets.size + '/3)')
}
function unscrew(i) {
  if (g.unscrewed.includes(i) || g.open) return
  g.unscrewed.push(i)
  g.tool = ''
  g.until = 0
  const [x, y] = workPoint(...bolts[i])
  g.action = { kind: 'screw', x, y, to: tray[i], time: t, i }
  for (let n = 0; n < 3; n++) chirp(330 + n * 110, 150, 0.08, n * 0.06, 'triangle')
  if (g.unscrewed.length === 4) {
    g.open = true
    g.openAt = t
    clink()
    updateText(instruction().join(' '))
  }
}
function removeSpring() {
  if (!g.open || g.job || g.removed) return
  g.removed = true
  g.tool = ''
  g.until = 0
  g.action = { kind: 'pliers', time: t }
  chirp(115, 750, 0.32)
  burst(757, 532, 12, 'stars', 0.5)
}
function fit(i, slot) {
  if (!g.job) {
    g.part = i
    chirp(310 + i * 80, 710, 0.18)
    burst(760, 540, 6, 'stars', 0.42)
  } else {
    if (slot == null) slot = g.wheels.indexOf(0)
    if (slot < 0) slot = g.nextSlot || 0
    g.wheels[slot] = i + 1
    g.nextSlot = 1 - slot
    clink()
    burst(...workPoint(gearX[slot], -224), 7, 'stars', 0.48)
  }
  g.until = 0
}
function turn(i) {
  g.pipes[i]++
  g.turn = i
  g.turned = t
  g.until = 0
  g.highlight = -1
  chirp(410, 190, 0.11, 0, 'triangle')
}
function ready() {
  if (g.job >= 3) return walkInReady()
  return g.open && (!g.job ? g.part >= 0 : g.job === 1 || g.wheels.every(Boolean))
}
function test() {
  if (!ready()) {
    hint()
    return
  }
  change(2)
  clearParticles()
  Object.assign(g, {
    done: false,
    u: 0,
    fired: false,
    elapsed: 0,
    power: 0,
    extra: 0,
    cooldown: 0,
    flow: 0,
    ok: false,
    launched: false,
    landed: false,
  })
  if (g.job !== 2) fire()
  else chirp(190, 390, 0.2)
}
function fire() {
  if (g.fired) return
  stats.tries[g.job]++
  g.fired = true
  g.elapsed = 0
  g.until = 0
  focus = -1
  if (g.job >= 3) return walkInFire()
  const diff = g.wheels[0] + g.wheels[1] - g.goal
  g.error = !g.job
    ? g.part + 3 - g.target
    : g.job === 1
    ? 0
    : diff || (g.power < 0.28 ? -1 : g.power > 0.72 ? 1 : 0)
  g.wrongGears = !!diff
  let stop = pipeOrder.findIndex((i) => g.pipes[i] % 4 !== pipeGoal[i])
  g.count = stop < 0 ? 6 : stop
  g.ok = g.job === 1 ? g.count === 6 : g.error === 0
  g.result = g.ok
    ? ['Toast on target!', 'Jam on toast!', 'Waffle delivered!'][g.job]
    : g.job === 1
    ? 'Jam everywhere!'
    : g.error < 0
    ? 'Short shot!'
    : 'Breakfast in orbit!'
  g.reason = g.ok
    ? [
        'A fine piece of engineering. And toast.',
        'No leaks. I checked my fur.',
        'We are officially open for brunch.',
      ][g.job]
    : !g.job
    ? g.error < 0
      ? 'A few more loops should do it.'
      : 'Try a spring with fewer loops.'
    : g.job === 1
    ? 'Fix the pipe where the jam stopped.'
    : diff
    ? 'The gears should add up to ' + g.goal + '.'
    : 'Wait for green, then tap FLING.'
  chirp(420, 100, 0.35)
}
function flight(u) {
  const fail = g.error
  if (g.job === 1) {
    const [x, y] = g.ok
      ? [1085, 595]
      : [710 + nodePos(pipeOrder[g.count])[0] * 1.12, 731 + nodePos(pipeOrder[g.count])[1] * 1.12]
    return [
      x + ((g.ok ? 1260 : 194) - x) * u,
      y + ((g.ok ? 620 : 443) - y) * u - (g.ok ? 530 : 980) * u * (1 - u),
    ]
  }
  return [
    710 + ((fail === 0 ? 1262 : fail < 0 ? 180 : 1417) - 710) * u,
    214 +
      ((fail === 0 ? 608 : fail < 0 ? 443 : 480) - 214) * u -
      (fail > 0 ? 1850 : fail < 0 ? 195 : 584) * u * (1 - u),
  ]
}
function tick(dt) {
  if (!paused) walkInTick()
  if (g.scene !== 2 || g.done) return
  g.elapsed += dt
  if (g.job >= 3) return walkInTest()
  if (!g.fired) {
    g.power = 0.5 - 0.5 * Math.cos(g.elapsed * 2.12)
    return
  }
  if (g.job === 1) g.flow = Math.min(g.count, Math.floor(g.elapsed * 5))
  let delay = g.job === 1 ? 0.46 + g.count * 0.2 : 0.4
  g.u = clamp((g.elapsed - delay) / 1.04)
  if (g.elapsed >= delay && !g.launched) {
    g.launched = true
    g.shake = t + 0.16
    chirp(150, g.error > 0 ? 1900 : 840, 0.38)
    chirp(310, 180, 0.22, 0.12)
    burst(...flight(0), g.job === 1 && g.ok ? 3 : 14, g.job === 1 ? 'jam' : 'crumb', 0.67)
    if (g.error > 0) {
      for (let n = 0; n < 7; n++) burst(220 + n * 175, -50, 3, g.job ? 'waffle' : 'toast', 0.32)
    }
  }
  if (g.u >= 1 && !g.landed) {
    g.landed = true
    g.impact = t
    let [x, y] = flight(1)
    if (g.ok) {
      burst(x, y, 36, 'stars', 1.35)
      clink()
      chirp(960, 1440, 0.31, 0.17)
    } else {
      g.shake = t + 0.39
      stats.chaos.add(g.job + ':' + Math.sign(g.error))
      chirp(415, 65, 0.54, 0, 'triangle', 0.46)
      chirp(100, 58, 0.36, 0.15)
      if (g.job !== 1) {
        for (let i = 0; i < 6; i++) {
          burst(285 + 169 * i, -33, 3, g.job ? 'waffle' : 'toast', 0.5)
          chirp(245 + 85 * i, 99, 0.12, i * 0.105)
        }
      } else for (let i = 0; i < 7; i++) chirp(320 + 120 * i, 139, 0.17, 0.083 * i)
      burst(x, y, 43, ['crumb', 'jam', 'waffle'][g.job], 1.28)
    }
  }
  if (g.elapsed >= delay + 1.55) {
    g.done = true
    updateText(g.result + ' ' + g.reason)
  }
}
function next() {
  if (!g.ok) {
    if (g.job === 2 && !g.wrongGears) {
      test()
      return
    }
    change(1)
    clearParticles()
    note(g.reason)
    if (g.job >= 3) walkInNext()
    if (g.job === 1) {
      g.highlight = pipeOrder[g.count]
      g.hiliteUntil = t + 4
    }
  } else advanceQueue()
}
