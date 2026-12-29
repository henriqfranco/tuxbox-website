import { useNavigate } from '@tanstack/react-router'
import { SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { tools } from '@/lib/tools'

/** Names count more than summaries, and every word has to appear. */
function rank(name: string, search: string, keywords: string[] = []) {
  const words = search.toLowerCase().split(/\s+/)
  const within = (text: string) => words.every((word) => text.toLowerCase().includes(word))
  return within(name) ? 1 : within([name, ...keywords].join(' ')) ? 0.5 : 0
}

export function ToolSearch() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          aria-label={`Search ${tools.length} tools`}
          className="h-10 px-3 font-normal text-muted-foreground lg:w-64"
        >
          <SearchIcon />
          <span className="hidden lg:inline">Search {tools.length} tools</span>
          <kbd className="ml-auto hidden rounded-sm bg-muted px-1.5 py-0.5 font-sans text-xs lg:inline">
            Ctrl K
          </kbd>
        </Button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="dark top-[12vh] translate-y-0 overflow-hidden p-0 sm:max-w-2xl"
      >
        <DialogTitle className="sr-only">Search the tools</DialogTitle>
        <DialogDescription className="sr-only">
          Type a name, then press Enter to open the tool.
        </DialogDescription>
        <Command filter={rank}>
          <CommandInput placeholder="What do you want to do?" className="text-base" />
          <CommandList className="max-h-[min(60vh,28rem)] p-1">
            <CommandEmpty>No tool does that yet. Try another word, such as “pdf”.</CommandEmpty>
            {tools.map(({ id, name, summary, category, icon: Icon }) => (
              <CommandItem
                key={id}
                value={name}
                keywords={[summary, category]}
                className="gap-3 px-3 py-2.5 text-base data-selected:bg-primary/25"
                onSelect={() => {
                  setOpen(false)
                  navigate({ to: '/tools/$toolId', params: { toolId: id } })
                }}
              >
                <Icon className="size-5" />
                <span className="shrink-0">{name}</span>
                <span className="hidden truncate text-sm text-muted-foreground sm:inline">{summary}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
