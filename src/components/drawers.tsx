import { Link } from '@tanstack/react-router'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { categories, tools, type Tool } from '@/lib/tools'

export function ToolList({ tools }: { tools: Tool[] }) {
  return (
    <ul className="gap-x-2 p-3 md:columns-2">
      {tools.map(({ id, name, summary, icon: Icon }) => (
        <li key={id} className="break-inside-avoid">
          <Link
            to="/tools/$toolId"
            params={{ toolId: id }}
            className="flex items-center gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-foreground/5"
          >
            <Icon className="size-5 shrink-0" />
            <span>
              <span className="block font-medium">{name}</span>
              <span className="block text-sm text-muted-foreground">{summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Drawers() {
  return (
    // One at a time, as in the app, would move the drawer you click when a long one above it closes.
    <Accordion
      type="multiple"
      defaultValue={[categories[0].name]}
      className="overflow-hidden rounded-2xl border bg-card"
    >
      {categories.map(({ name, summary, icon: Icon }) => {
        const inside = tools.filter((tool) => tool.category === name)
        return (
          <AccordionItem key={name} value={name}>
            <AccordionTrigger>
              <Icon className="size-5 shrink-0 text-muted-foreground" />
              <span className="text-lg font-semibold sm:w-36">{name}</span>
              <span className="hidden text-muted-foreground sm:inline">{summary}</span>
              <span className="ml-auto text-muted-foreground tabular-nums">{inside.length}</span>
            </AccordionTrigger>
            <AccordionContent className="bg-background">
              <ToolList tools={inside} />
            </AccordionContent>
          </AccordionItem>
        )
      })}
    </Accordion>
  )
}
