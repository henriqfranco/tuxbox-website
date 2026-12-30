import { createFileRoute } from '@tanstack/react-router'
import { DownloadIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import redact from '@/assets/redact.webp'
import trim from '@/assets/trim.webp'
import { Board } from '@/components/board'
import { Drawers } from '@/components/drawers'
import { Terminal } from '@/components/terminal'
import { Button } from '@/components/ui/button'
import { downloads } from '@/lib/links'
import { pageMeta } from '@/lib/meta'
import { tools, version } from '@/lib/tools'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: pageMeta(
      `TuxBox: ${tools.length} everyday tools in one app for Linux and Windows`,
      'Trim a video, redact a PDF, transcribe a recording. TuxBox is a free, open source desktop app that does it on your computer, without uploading your files.',
    ),
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <Board />

      <div className="space-y-24 overflow-hidden py-24 lg:space-y-36 lg:py-36">
        <Screen
          image={trim}
          alt="The Trim Video tool, with the first and last frame above a waveform"
          side="right"
        >
          <h2 className="heading text-4xl lg:text-5xl">Keep the good part of a video</h2>
          <p>
            Drag the handles, check the first and last frame, and save. The video isn’t encoded again, so it
            looks exactly as it did before.
          </p>
        </Screen>
        <Screen
          image={redact}
          alt="The Redact PDF tool, with three private details marked on an invoice"
          side="left"
        >
          <h2 className="heading text-4xl lg:text-5xl">Redact a PDF for good</h2>
          <p>
            One click marks emails, phone numbers and card numbers. Saving turns each marked page into a
            picture, so there’s no text left under the boxes to copy out.
          </p>
        </Screen>
      </div>

      <section
        id="tools"
        className="grid scroll-mt-24 items-start gap-x-16 gap-y-10 px-5 pb-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pb-36"
      >
        <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="heading text-4xl lg:text-5xl">Open a drawer</h2>
          <p className="max-w-md text-lg text-muted-foreground">
            All {tools.length} tools, sorted the way the app sorts them. If you know what you need, the search
            above finds it faster. In the app, that’s Ctrl K too.
          </p>
        </div>
        <div className="lg:col-span-8">
          <Drawers />
        </div>
      </section>

      <section className="dark bg-background text-foreground">
        <div className="grid gap-x-16 gap-y-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-36">
          <div className="min-w-0 space-y-5">
            <h2 className="heading text-4xl">Run it from a terminal</h2>
            <p className="max-w-[60ch] text-lg text-muted-foreground">
              {tools.filter((tool) => !tool.appOnly).length} of the tools also work as commands. Pipe text in,
              get JSON out, or preview a change before you make it.
            </p>
            <Terminal>
              {`$ tuxbox batch-rename *.jpg --mode format --pattern "Porto {n}" --preview
IMG_0412.jpg  Porto 01.jpg
IMG_0413.jpg  Porto 02.jpg
IMG_0414.jpg  Porto 03.jpg
3 of 3 files get a new name.

$ echo '{"b":1,"a":2}' | tuxbox json-formatter - --sort --indent none
{"a":2,"b":1}
Valid JSON. 14 bytes before, 13 bytes now.`}
            </Terminal>
          </div>
          <div className="min-w-0 space-y-5">
            <h2 className="heading text-4xl">Hand it to your AI app</h2>
            <p className="max-w-[60ch] text-lg text-muted-foreground">
              TuxBox connects to Claude, Claude Code, Codex, Cursor, LM Studio, VS Code and Windsurf with one
              click in its settings. You choose which tools they may use. Any other app that speaks MCP needs
              this:
            </p>
            <Terminal>
              {`{
  "mcpServers": {
    "tuxbox": {
      "command": "tuxbox",
      "args": ["mcp"]
    }
  }
}`}
            </Terminal>
          </div>
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-36">
        <div className="max-w-[60ch] space-y-5 text-lg text-muted-foreground">
          <h2 className="heading text-4xl text-foreground lg:text-5xl">Your files stay where they are</h2>
          <p>
            Results go into a new folder and your originals aren’t touched. Tools that rename, move or delete
            tell you first, and deleted files go to the Trash or the Recycle Bin.
          </p>
          <p>There is no account and no tracking.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">What does go online</h3>
          <dl className="mt-4 divide-y border-y">
            {online.map(([what, where]) => (
              <div key={what} className="flex flex-wrap justify-between gap-x-6 py-3.5">
                <dt>{what}</dt>
                <dd className="text-muted-foreground">{where}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="download"
        className="front scroll-mt-16 text-white [--primary-foreground:var(--foreground)] [--primary:var(--amber)] [--ring:white]"
      >
        <div className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <h2 className="heading text-5xl lg:text-7xl">Get TuxBox {version}</h2>
          <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-3">
            <Download name="Linux" href={downloads.linux}>
              For systems from 2024 or newer, such as Ubuntu 24.04. Unpack it and run{' '}
              <code>./install.sh</code>. It installs for your user only.
            </Download>
            <Download name="Windows" href={downloads.windows}>
              For Windows 11 and Windows 10 version 2004 or newer. It doesn’t need an administrator. The
              installer isn’t signed yet, so Windows warns you the first time.
            </Download>
            <Download name="Windows, portable" href={downloads.windowsPortable}>
              Nothing to install. Unpack the ZIP file anywhere and open <code>tuxbox.exe</code>.
            </Download>
          </div>
          <p className="mt-16 max-w-[70ch] border-t border-white/25 pt-6">
            Some tools use other free programs, such as FFmpeg for video and LibreOffice for documents. When
            one is missing, TuxBox tells you and offers to install it. It also tells you about new versions, and
            updates itself when you say so.
          </p>
        </div>
      </section>
    </>
  )
}

const online = [
  ['Downloading videos', 'The site you paste a link from'],
  ['Downloading models', 'Once, when you ask for it'],
  ['Turning web pages into PDFs', 'The page you enter'],
  ['Network speed test', 'Cloudflare'],
  ['Map and place search', 'OpenStreetMap'],
  ['Expanding short links', 'The link you ask about'],
  ['Checking for a new version', 'GitHub, unless you switch it off'],
]

function Screen(props: { image: string; alt: string; side: 'left' | 'right'; children: ReactNode }) {
  return (
    <section className="grid items-center gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-0">
      <div
        className={cn(
          'max-w-xl space-y-5 text-lg text-muted-foreground lg:col-span-4 [&_h2]:text-foreground',
          props.side === 'right' ? 'lg:pl-12' : 'lg:order-last lg:pr-12',
        )}
      >
        {props.children}
      </div>
      <img
        src={props.image}
        alt={props.alt}
        width={2240}
        height={1560}
        loading="lazy"
        className={cn(
          'rounded-xl border shadow-2xl shadow-foreground/20 lg:col-span-8',
          props.side === 'right' ? 'lg:rounded-r-none lg:border-r-0' : 'lg:rounded-l-none lg:border-l-0',
        )}
      />
    </section>
  )
}

function Download({ name, href, children }: { name: string; href: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-5">
      <h3 className="text-2xl font-semibold">{name}</h3>
      <p className="grow [&_code]:font-mono [&_code]:font-semibold">{children}</p>
      <Button asChild className="h-12 px-5 text-base">
        <a href={href}>
          <DownloadIcon /> Download{' '}
          {href.endsWith('.exe') ? 'installer' : href.endsWith('.zip') ? 'ZIP' : 'for Linux'}
        </a>
      </Button>
    </div>
  )
}
