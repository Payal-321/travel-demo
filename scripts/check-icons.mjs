// Verifies every named import from 'lucide-react' in src/ actually exists in the
// installed lucide-react build. Run: npm run check:icons
import fs from 'node:fs'
import path from 'node:path'

const lucideMjs = path.join('node_modules', 'lucide-react', 'dist', 'esm', 'lucide-react.mjs')
const source = fs.readFileSync(lucideMjs, 'utf8')
const exported = new Set()
for (const match of source.matchAll(/export\s*\{([^}]+)\}/g)) {
  for (const part of match[1].split(',')) {
    const name = part.trim().split(/\s+as\s+/).pop().trim()
    if (name) exported.add(name)
  }
}

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (/\.(jsx?|mjs)$/.test(entry.name)) yield full
  }
}

const problems = []
for (const file of walk('src')) {
  const code = fs.readFileSync(file, 'utf8')
  for (const match of code.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]lucide-react['"]/g)) {
    for (const part of match[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/)[0].trim()
      if (name && !exported.has(name)) {
        problems.push(`${file}: '${name}' is not exported by lucide-react`)
      }
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} problem(s):`)
  for (const p of problems) console.error(` - ${p}`)
  process.exit(1)
}
console.log('All lucide-react imports verified against installed exports.')
