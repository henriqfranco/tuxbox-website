// Writes src/lib/tools.json and src/lib/icons.ts from a released version of TuxBox:
//   pnpm update-tools [path to tuxbox]
// .github/workflows/update.yml does this after every release.
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

import * as lucide from 'lucide-react'

const program = process.argv[2] ?? 'tuxbox'
const tuxbox = (...args) => execFileSync(program, args, { encoding: 'utf8' })
const version = tuxbox('--version').trim().split(' ')[1]

// The program doesn't print its icons and what its drawers are for, so these come from its source.
async function source(path) {
  const answer = await fetch(`https://raw.githubusercontent.com/henriqfranco/tuxbox/v${version}/crates/${path}`)
  if (!answer.ok) throw new Error(`${answer.url} answered ${answer.status}`)
  return answer.text()
}

/** The name of an icon in lucide-react, which may not have the newest ones yet. */
function component(icon) {
  const name = icon.replace(/(?:^|-)(\w)/g, (_, letter) => letter.toUpperCase())
  return name in lucide ? name : 'Wrench'
}

// Such as “"trim-video" | "trim-audio" => "scissors"” and “Category::Video => "clapperboard"”.
const icons = Object.fromEntries(
  [...(await source('tuxbox/src/ui/icons.rs')).matchAll(/([\w:"|\s-]+) => "([\w-]+)"/g)].flatMap(
    ([, names, icon]) => names.match(/[\w:-]+/g).map((name) => [name, component(icon)]),
  ),
)
// Such as “Self::Video => "Video"”, and further down “Self::Video => "Cut, convert and compress clips"”.
const texts = [...(await source('tuxbox-core/src/tool.rs')).matchAll(/Self::(\w+) => "(.+)"/g)]

function describeDrawer(name) {
  const [, id] = texts.find(([, , text]) => text === name)
  const [, [, , summary]] = texts.filter(([, other]) => other === id)
  return { name, summary, icon: icons[`Category::${id}`] }
}

function describe(id, category) {
  const help = tuxbox('help', id)
  const [, name, summary] = help.match(/^(.+?): (.+)$/m)
  const [, input] = help.match(/^ {2}tuxbox \S+ ?(.*) \[OPTIONS\]$/m)
  const extensions = help.match(/^Files: (.+)$/m)?.[1].split(', ')
  return {
    id,
    name,
    summary,
    category,
    icon: icons[id],
    input,
    // As in the app: an empty list takes any file, and null takes none.
    files: input.includes('FILE') ? (extensions ?? []) : null,
    appOnly: help.includes('This tool only works in the app.'),
    settings: [...help.matchAll(/^ {2}--(\S+) +(.+?): (.+)$/gm)].map(([, key, label, values]) => ({
      key,
      label,
      values,
    })),
  }
}

const drawers = tuxbox('list')
  .trim()
  .split('\n\n')
  .map((drawer) => drawer.split('\n'))
const categories = drawers.map(([name]) => describeDrawer(name))
const tools = drawers.flatMap(([category, ...lines]) =>
  lines.map((line) => describe(line.trim().split(' ')[0], category)),
)

const write = (name, text) => writeFileSync(new URL(`../src/lib/${name}`, import.meta.url), text)
const used = [...new Set([...categories, ...tools].map(({ icon }) => icon))].sort()
write('tools.json', `${JSON.stringify({ version, categories, tools }, null, 2)}\n`)
// Naming each icon keeps the other two thousand out of the website.
write(
  'icons.ts',
  `// Written by scripts/update-tools.mjs\nexport {\n${used.map((icon) => `  ${icon},\n`).join('')}} from 'lucide-react'\n`,
)
console.log(`TuxBox ${version}: ${tools.length} tools`)
