// Inline maths-enrichment/floodlit.css into the Olympiad pages (idempotent).
// Run: node tools/floodlit.js   (after editing floodlit.css, or after building a new Olympiad page)
const fs = require('fs')
const path = require('path')

const dir = path.join(__dirname, '..', 'maths-enrichment')
const PAGES = ['olympiad-camp', 'olympiad-number-theory', 'olympiad-combinatorics', 'olympiad-geometry', 'olympiad-algebra', 'olympiad-past-papers']
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap">'
const css = fs.readFileSync(path.join(dir, 'floodlit.css'), 'utf8')
const block = `<!--floodlit-->\n${FONTS}\n<style id="floodlit">\n${css}</style>\n<!--/floodlit-->`

for (const name of PAGES) {
  const file = path.join(dir, name + '.html')
  let html = fs.readFileSync(file, 'utf8')
  if (html.includes('<!--floodlit-->')) {
    html = html.replace(/<!--floodlit-->[\s\S]*?<!--\/floodlit-->/, block)
  } else {
    const end = html.indexOf('</style>')
    if (end < 0) throw new Error(`${name}: no </style>`)
    html = html.slice(0, end + 8) + '\n' + block + html.slice(end + 8)
  }
  // Dark ink on light tiles, and the font menu's default label
  html = html.replace(/#3b2b21/gi, '#14201b').replace(/#9a5130/gi, '#0f5c32')
  html = html.replace('>Playful: Fredoka + Nunito</option>', '>Floodlit: Barlow + Manrope</option>')
  fs.writeFileSync(file, html)
  console.log('floodlit:', name)
}
