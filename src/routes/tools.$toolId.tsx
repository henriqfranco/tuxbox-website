import { createFileRoute, Link, notFound } from '@tanstack/react-router'

import { ToolList } from '@/components/drawers'
import { Terminal } from '@/components/terminal'
import { Button } from '@/components/ui/button'
import { pageMeta } from '@/lib/meta'
import { tools } from '@/lib/tools'

export const Route = createFileRoute('/tools/$toolId')({
  // Only checks the address here, because icons can't be sent from the server to the browser.
  loader: ({ params }) => {
    if (!tools.some(({ id }) => id === params.toolId)) throw notFound()
  },
  head: ({ params }) => {
    const tool = tools.find(({ id }) => id === params.toolId)
    return {
      meta: tool && pageMeta(`${tool.name} | TuxBox`, tool.summary),
    }
  },
  component: ToolPage,
})

function ToolPage() {
  const { toolId } = Route.useParams()
  const tool = tools.find(({ id }) => id === toolId)!
  const { id, name, summary, category, input, files, appOnly, settings, icon: Icon } = tool

  return (
    <>
      <section className="dark overflow-hidden bg-background text-foreground">
        <div className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
          <div className="relative z-10 max-w-2xl space-y-6">
            <h1 className="heading text-5xl lg:text-7xl">{name}</h1>
            <p className="text-xl text-muted-foreground">{summary}</p>
            <Button asChild className="h-12 px-5 text-base">
              <Link to="/" hash="download">
                Get TuxBox
              </Link>
            </Button>
          </div>
          <Icon
            data-lit
            strokeWidth={1.75}
            className="cutout absolute top-1/2 right-16 hidden size-80 -translate-y-1/2 md:block"
          />
        </div>
      </section>

      <div className="space-y-20 px-5 py-20 sm:px-8 lg:px-12">
        <section className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <h2 className="text-2xl font-semibold">
              {appOnly ? 'Open it from a terminal' : 'Run it from a terminal'}
            </h2>
            <div className="dark">
              <Terminal>{appOnly ? `tuxbox open ${id}` : `tuxbox ${id} ${input}`.trim()}</Terminal>
            </div>
            {appOnly && (
              <p className="text-muted-foreground">
                This tool has its own screen, so it only works in the app.
              </p>
            )}
          </div>
          {files && (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Files it opens</h2>
              {files.length ? (
                <ul className="flex flex-wrap gap-2">
                  {files.map((file) => (
                    <li key={file} className="rounded-md bg-muted px-2.5 py-1 font-mono text-sm">
                      {file}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">Any kind of file.</p>
              )}
            </div>
          )}
        </section>

        {settings.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-semibold">Settings</h2>
            <dl className="divide-y border-y">
              {settings.map(({ key, label, values }) => (
                <div key={key} className="grid gap-x-6 gap-y-1 py-3.5 md:grid-cols-[1fr_10rem_1.5fr]">
                  <dt className="font-medium">{label}</dt>
                  <dd className="font-mono text-sm leading-6 text-muted-foreground">--{key}</dd>
                  <dd className="text-muted-foreground">{values}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section>
          <h2 className="mb-4 text-2xl font-semibold">In the same drawer</h2>
          <div className="rounded-2xl border bg-card">
            <ToolList tools={tools.filter((other) => other.category === category && other !== tool)} />
          </div>
        </section>
      </div>
    </>
  )
}
