import { createRootRoute, HeadContent, Link, Outlet, Scripts } from '@tanstack/react-router'
import archivo from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'
import ubuntu from '@fontsource-variable/ubuntu-sans/files/ubuntu-sans-latin-wght-normal.woff2?url'
import type { ReactNode } from 'react'

import share from '@/assets/share.png'
import { ToolSearch } from '@/components/tool-search'
import { Button } from '@/components/ui/button'
import { repository, site } from '@/lib/links'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#1d2732' },
      // The preview that chats and social media show for a link to any page.
      { property: 'og:site_name', content: 'TuxBox' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: site + share },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'TuxBox: the tools you keep searching the web for, in one app. Free and open source, for Linux and Windows.',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'stylesheet', href: appCss },
      // Without these, the text jumps when its font arrives.
      { rel: 'preload', as: 'font', type: 'font/woff2', href: archivo, crossOrigin: 'anonymous' },
      { rel: 'preload', as: 'font', type: 'font/woff2', href: ubuntu, crossOrigin: 'anonymous' },
    ],
  }),
  shellComponent: Document,
  component: Layout,
  notFoundComponent: NotFound,
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function Layout() {
  return (
    <>
      <header className="dark sticky top-0 z-40 flex h-16 items-center gap-2 border-b bg-background px-4 text-foreground sm:px-8 lg:px-12">
        <Link to="/" className="mr-auto flex items-center gap-2.5 text-lg font-medium">
          <img src="/favicon.svg" alt="" width={32} height={32} />
          TuxBox
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          <Button asChild variant="ghost" className="h-10 px-3 text-base font-normal">
            <Link to="/" hash="tools">
              Tools
            </Link>
          </Button>
          <Button asChild variant="ghost" className="h-10 px-3 text-base font-normal">
            <a href={repository}>GitHub</a>
          </Button>
          <Button asChild variant="ghost" className="h-10 px-3 text-base font-normal">
            <Link to="/" hash="download">
              Download
            </Link>
          </Button>
        </nav>
        <ToolSearch />
      </header>
      <main className="grow">
        <Outlet />
      </main>
      <footer className="dark flex flex-wrap gap-x-8 gap-y-3 bg-background px-5 py-10 text-muted-foreground sm:px-8 lg:px-12 [&_a]:underline-offset-4 [&_a:hover]:text-foreground [&_a:hover]:underline">
        <p className="mr-auto">TuxBox is free software under the MIT License.</p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <a href={repository}>Source code</a>
          <a href={`${repository}/issues`}>Report a problem</a>
          <a href={`${repository}/security/advisories/new`}>Report a security issue</a>
        </div>
      </footer>
    </>
  )
}

export function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-32">
      <h1 className="heading text-5xl">There’s nothing in this drawer</h1>
      <p className="mt-5 text-lg text-muted-foreground">
        The page you opened doesn’t exist. Search for a tool with Ctrl K, or{' '}
        <Link to="/" hash="tools" className="text-foreground underline underline-offset-4">
          look through all the drawers
        </Link>
        .
      </p>
    </section>
  )
}
