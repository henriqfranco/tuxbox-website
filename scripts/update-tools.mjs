// Writes src/lib/tools.json from an installed TuxBox. Run it after every release:
//   pnpm update-tools [path to tuxbox]
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const program = process.argv[2] ?? 'tuxbox'
const tuxbox = (...args) => execFileSync(program, args, { encoding: 'utf8' })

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

const tools = tuxbox('list')
  .trim()
  .split('\n\n')
  .flatMap((drawer) => {
    const [category, ...lines] = drawer.split('\n')
    return lines.map((line) => describe(line.trim().split(' ')[0], category))
  })
const version = tuxbox('--version').trim().split(' ')[1]

writeFileSync(
  new URL('../src/lib/tools.json', import.meta.url),
  `${JSON.stringify({ version, tools }, null, 2)}\n`,
)
console.log(`TuxBox ${version}: ${tools.length} tools`)
