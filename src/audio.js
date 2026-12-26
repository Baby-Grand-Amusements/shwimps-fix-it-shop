// Two independent Web Audio paths. The loop and all effects share a single
// context so hiding the tab freezes both without losing the playhead.
const levels = { music: 35, effects: 50 }
const sliders = [...document.querySelectorAll('input[type=range]')]
const volumePreference = 'shwimp.fixit.volume.v1'
let musicContext,
  musicBus,
  effectsBus,
  loopSource,
  musicFailed = false
try {
  const saved = JSON.parse(localStorage.getItem(volumePreference))
  for (const key in levels) {
    if (Number.isInteger(saved?.[key])) levels[key] = clamp(saved[key], 0, 100)
  }
} catch {
  /* Storage can be unavailable for local files. */
}
let lastEffects = levels.effects || 50

function setLevel(key, level) {
  const percent = clamp(Math.round(level), 0, 100)
  levels[key] = percent
  document.getElementById(key).value = percent
  if (key === 'effects' && percent) lastEffects = percent
  const bus = key === 'music' ? musicBus : effectsBus
  if (bus) bus.gain.setTargetAtTime(percent / 100, musicContext.currentTime, 0.014)
  try {
    localStorage.setItem(volumePreference, JSON.stringify(levels))
  } catch {}
}
for (const input of sliders) {
  input.value = levels[input.id]
  input.addEventListener('input', () => setLevel(input.id, input.valueAsNumber))
  input.addEventListener('change', () => {
    if (input.id === 'effects') clink()
  })
  input.addEventListener('focus', () => {
    focus = -1
  })
}

async function startMusic(ac) {
  try {
    const data = Uint8Array.from(atob('@soundtrack'), (ch) => ch.charCodeAt(0))
    const buffer = await ac.decodeAudioData(data.buffer)
    loopSource = ac.createBufferSource()
    loopSource.buffer = buffer
    loopSource.loop = true
    loopSource.connect(musicBus)
    loopSource.start()
  } catch {
    musicFailed = true
    updateText('Music could not load in this browser.')
  }
}
function soundOn() {
  if (!window.AudioContext) return
  if (!musicContext) {
    const ac = (musicContext = new AudioContext())
    musicBus = ac.createGain()
    effectsBus = ac.createGain()
    musicBus.gain.value = levels.music / 100
    effectsBus.gain.value = levels.effects / 100
    musicBus.connect(ac.destination)
    effectsBus.connect(ac.destination)
    startMusic(ac)
  }
  if (!document.hidden && musicContext.state !== 'running') musicContext.resume().catch(() => {})
}
document.addEventListener('visibilitychange', () => {
  if (!musicContext) return
  if (document.hidden) musicContext.suspend().catch(() => {})
  else soundOn()
})
// A touch release is the first audio-unlocking gesture in some mobile browsers.
document.addEventListener('pointerup', soundOn)
