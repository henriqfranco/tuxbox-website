# TuxBox website

The website of [TuxBox](https://github.com/henriqfranco/tuxbox). Built with React, TanStack Start, Tailwind CSS and shadcn/ui.

You need Node.js 22.18 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm check    # types and tests
pnpm build    # static files in dist/client, for any web host
```

## Deploy

On [Vercel](https://vercel.com/new), import this repository and deploy it. `vercel.json` has the settings, and there are no environment variables. On any other static host, run `pnpm build` and serve `dist/client`, with `404.html` for addresses that don't exist.

## After a release of TuxBox

The site updates itself. Every hour, `.github/workflows/update.yml` looks for a new release. If there is one, it writes the version, the tools, their settings, icons and drawers to `src/lib/tools.json` and `src/lib/icons.ts`, runs the checks and pushes the result, which Vercel deploys. To not wait for it, start it from the Actions tab or with `gh workflow run update.yml`.

The other text and the screenshots are written by hand. GitHub pauses the hourly check after 60 days without a commit here, and the Actions tab has a button to resume it.

## License

[MIT](LICENSE), like TuxBox.
