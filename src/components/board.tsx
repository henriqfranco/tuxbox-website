import { Link } from '@tanstack/react-router'
import { DownloadIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { downloads } from '@/lib/links'
import { opens, tools } from '@/lib/tools'
import { cn } from '@/lib/utils'

const samples = ['holiday.mp4', 'invoice.pdf', 'portrait.jpg', 'interview.m4a', 'orders.csv']

// These take four cells. With five of them, the grid has no gaps at any of its widths.
const large = new Set([
  'trim-video',
  'remove-image-background',
  'redact-pdf',
  'transcribe',
  'storage-explorer',
])

/** The open drawer: a sheet of foam with a hole for every tool. A file lights up the tools that open it. */
export function Board() {
  const [file, setFile] = useState(samples[0])
  const fitting = tools.filter((tool) => opens(tool, file))
  // Off in the HTML, so the lights come on when the page does.
  const [isOn, setIsOn] = useState(false)
  useEffect(() => setIsOn(true), [])

  return (
    <section
      className="dark grid grid-flow-dense auto-rows-[2.75rem] grid-cols-9 grid-rows-[auto] overflow-hidden bg-card px-2 pb-6 text-foreground sm:auto-rows-[4rem] sm:grid-cols-13 xl:auto-rows-[max(5rem,calc((100svh-5.5rem)/10))] xl:grid-cols-18 xl:grid-rows-none xl:px-6"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        if (event.dataTransfer.files.length) setFile(event.dataTransfer.files[0].name)
      }}
    >
      <div className="col-span-full flex flex-col justify-center gap-6 px-3 py-12 sm:px-6 xl:col-span-9 xl:row-span-7 xl:py-0 xl:pr-12">
        <h1 className="heading text-[clamp(2.4rem,4.1vw,4.75rem)] leading-[1.02]">
          The tools you keep searching the web for, in one app
        </h1>
        <p className="max-w-[56ch] text-lg 2xl:text-xl text-pretty text-muted-foreground">
          TuxBox puts {tools.length} tools for video, PDFs, images, audio and more in one native app for Linux
          and Windows. They run on your computer, so you don’t have to upload your files to a website.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="h-12 px-5 text-base">
            <a href={downloads.linux}>
              <DownloadIcon /> Download for Linux
            </a>
          </Button>
          <Button asChild className="h-12 px-5 text-base">
            <a href={downloads.windows}>
              <DownloadIcon /> Download for Windows
            </a>
          </Button>
        </div>
        <div className="space-y-3">
          <p aria-live="polite">
            {fitting.length} tools open <span className="wrap-anywhere text-amber">{file}</span>. Try another
            <span className="pointer-coarse:hidden">, or drop your own here. Only its name is read</span>.
          </p>
          <div className="flex flex-wrap gap-2">
            {samples.map((sample) => (
              <Button
                key={sample}
                variant="outline"
                aria-pressed={sample === file}
                className="h-9 rounded-full px-3.5 font-normal aria-pressed:border-amber aria-pressed:text-amber"
                onClick={() => setFile(sample)}
              >
                {sample}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {tools.map((tool, index) => (
        <Link
          key={tool.id}
          to="/tools/$toolId"
          params={{ toolId: tool.id }}
          aria-label={tool.name}
          className={cn(
            'group flex flex-col items-center justify-center gap-1.5 rounded-lg -outline-offset-2 focus-visible:outline-2',
            large.has(tool.id) && 'col-span-2 row-span-2',
          )}
        >
          <tool.icon
            data-lit={isOn && fitting.includes(tool)}
            style={{ transitionDelay: `${index * 6}ms` }}
            strokeWidth={large.has(tool.id) ? 2 : 2.4}
            className={cn(
              'cutout size-6 group-hover:text-amber! group-hover:delay-0! group-focus-visible:text-amber! group-focus-visible:delay-0! sm:size-8 2xl:size-10',
              large.has(tool.id) && 'size-14 sm:size-20 2xl:size-28',
            )}
          />
          <span className="hidden text-center text-xs leading-tight group-hover:xl:block group-focus-visible:xl:block">
            {tool.name}
          </span>
        </Link>
      ))}
    </section>
  )
}
