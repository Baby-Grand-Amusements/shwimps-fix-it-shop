const fs = require('node:fs')
const { Script } = require('node:vm')
process.chdir(__dirname)

const read = file => fs.readFileSync(file, 'utf8')
const base64 = file => fs.readFileSync(file, 'base64')
const data = (file, mime) => 'data:' + mime + ';base64,' + base64(file)
const pictures = ['Counter', 'Workbench', 'Contraption', 'CounterEmpty', 'ContraptionEmpty', 'Guests']
const modules = ['draw', 'machines', 'audio', 'game', 'tickets', 'visitors', 'fallout', 'scenes', 'input']
const notices = ['NOTICE.md', 'LICENSE', 'node_modules/matter-js/LICENSE', 'node_modules/@fontsource/fredoka/LICENSE']

// Syntax-check the combined scripts without executing browser code.
const source = [
  read('node_modules/matter-js/build/matter.min.js'),
  ...modules.map(name => read('src/' + name + '.js')),
].join('\n;\n')
new Script(source)
const replacements = {
  '@fontfile': data('node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2', 'font/woff2'),
  '@pictures': JSON.stringify(pictures.map(name => data('assets/' + name + '.png', 'image/png'))),
  '@code': source,
  '@soundtrack': base64('assets/clockwork.mp3'),
  '@credits': notices.map(read).join('\n\n').replaceAll('-->', '-- >'),
}
let html = read('src/index.html')
for (const [token, value] of Object.entries(replacements)) {
  if (!html.includes(token)) throw new Error('Missing build placeholder ' + token)
  html = html.replace(token, () => value)
}
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/index.html', html)
console.log('Built dist/index.html (' + Buffer.byteLength(html) + ' bytes)')
