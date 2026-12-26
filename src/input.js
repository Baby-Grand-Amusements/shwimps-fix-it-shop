function coords(e) {
  let r = canvas.getBoundingClientRect()
  return { x: ((e.clientX - r.x) * 1536) / r.width, y: ((e.clientY - r.y) * 1024) / r.height }
}
function find(p) {
  return zones.findLast((z) => hit(z, p))
}
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return
  soundOn()
  canvas.focus()
  focus = -1
  mouse = coords(e)
  let z = find(mouse)
  if (z) {
    canvas.setPointerCapture(e.pointerId)
    drag = { z, ...mouse, moved: false, id: e.pointerId }
  }
}
canvas.onpointermove = (e) => {
  if (!e.isPrimary) return
  mouse = coords(e)
  if (drag && Math.hypot(drag.x - mouse.x, drag.y - mouse.y) > 21) drag.moved = true
  if (drag?.z.item === 'driver' && drag.moved && !g.open) {
    for (let i = 0; i < 4; i++) {
      const [x, y] = workPoint(...bolts[i])
      if (Math.hypot(mouse.x - x, mouse.y - y) < 62 && !g.unscrewed.includes(i)) {
        unscrew(i)
        drag.swept = true
      }
    }
  }
}
canvas.onpointerup = (e) => {
  if (!drag || e.pointerId !== drag.id) return
  let p = coords(e),
    { z, moved, swept } = drag
  drag = null
  if (swept) return
  if (moved && z.item?.startsWith('sock') && !paused) {
    const dest = find(p)
    if (dest?.item?.startsWith('sock')) {
      g.selected = +z.item.slice(-1)
      sockTap(+dest.item.slice(-1))
    }
    return
  }
  if (hit(z, p)) {
    z.run()
    return
  }
  if (!moved || !z.item || paused) return
  let dest = find(p)
  if (z.item === 'driver' && dest?.name.startsWith('Screw ')) dest.run()
  else if (z.item === 'pliers' && dest?.name === 'Pull out spring') removeSpring()
  else if (z.item.startsWith('part') && p.x > 450 && p.x < 1020 && p.y > 295 && p.y < 700)
    fit(+z.item.slice(-1), p.x < machineX ? 0 : 1)
  else note('Try dropping it on the matching part.')
}
canvas.onpointercancel = () => {
  drag = null
}
canvas.onpointerleave = () => {
  if (!drag) mouse = { x: -200, y: -200 }
}
canvas.oncontextmenu = (e) => e.preventDefault()
window.onkeydown = (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (paused && sliders.includes(e.target)) {
    if (e.key === 'Tab') {
      e.preventDefault()
      const next = sliders.indexOf(e.target) + (e.shiftKey ? -1 : 1)
      if (sliders[next]) sliders[next].focus()
      else {
        canvas.focus()
        focus = e.shiftKey ? zones.length - 1 : 0
        updateText(zones[focus]?.name || '')
      }
      return
    }
    if (!['escape', 'p', 'm'].includes(e.key.toLowerCase())) return
  }
  if (e.repeat) return
  const k = e.key.toLowerCase()
  if (!['escape', 'tab', 'enter', ' ', 'h', 'm', 'p', '1', '2', '3', 'arrowright', 'arrowleft'].includes(k))
    return
  e.preventDefault()
  soundOn()
  if (k === 'escape' && g.choosing && !paused) return showTickets()
  if (k === 'escape' || k === 'p') return toggle()
  if (k === 'm') {
    setLevel('effects', levels.effects ? 0 : lastEffects)
    clink()
    return
  }
  if (!zones.length) return
  if (['tab', 'arrowright', 'arrowleft'].includes(k)) {
    const back = e.shiftKey || k === 'arrowleft'
    if (paused && k === 'tab' && (focus < 0 || (back ? focus === 0 : focus === zones.length - 1))) {
      sliders[back ? 1 : 0].focus()
      return
    }
    focus =
      focus < 0 ? (back ? zones.length - 1 : 0) : (focus + (back ? -1 : 1) + zones.length) % zones.length
    updateText(zones[focus].name)
    return
  }
  if (['enter', ' '].includes(k)) {
    if (zones[focus]) {
      let action = zones[focus].run
      focus = -1
      action()
      return
    }
    if (paused) return toggle()
    if (g.scene === 0 || g.scene === 3) return zones[0].run()
    if (g.scene === 1) {
      if (!g.open) return unscrew(bolts.findIndex((_, i) => !g.unscrewed.includes(i)))
      if (!g.job && !g.removed) return removeSpring()
      test()
    } else if (g.done) next()
    else if (!g.fired) fire()
  } else if (!paused) {
    if (k === 'h') hint()
    if (g.scene === 1 && g.job === 5 && ['1', '2', '3'].includes(k)) pressKey(+k - 1)
    if (g.scene === 1 && g.open && ((!g.job && g.removed) || g.job === 2) && ['1', '2', '3'].includes(k))
      fit(+k - 1)
  }
}
document.onvisibilitychange = () => {
  if (document.hidden && g?.scene === 2 && !paused) toggle()
}
let last = 0
function draw(now) {
  let dt = paused ? 0 : Math.min(0.05, (now - last) / 1000)
  last = now
  t += dt
  tick(dt)
  zones = []
  c.save()
  if (g.shake > t && !reduceMotion) {
    let force = (g.shake - t) * 18
    c.translate(768 + Math.sin(t * 113) * force, 512 + Math.cos(t * 102) * force)
    c.scale(1 + force * 0.0028, 1 + force * 0.0028)
    c.translate(-768, -512)
  }
  c.lineJoin = 'round'
  c.lineCap = 'round'
  paintScene()
  ;[counter, workshop, testing, receipt][g.scene]()
  effects(dt)
  c.restore()
  overlay()
  canvas.style.cursor = drag?.moved && drag.z.item ? 'grabbing' : find(mouse) ? 'pointer' : 'default'
  requestAnimationFrame(draw)
}
Promise.all([...imgs.map((img) => img.decode()), document.fonts.load('700 60px Fredoka')])
  .then(() => {
    document.querySelector('#loading').remove()
    fresh()
    requestAnimationFrame(draw)
  })
  .catch(() => {
    document.querySelector('#loading').innerText = 'Unable to open the shop. Please reload.'
  })
