# TuxBox website

The website of [TuxBox](https://github.com/henriqfranco/tuxbox). Built with React, TanStack Start, Tailwind CSS and shadcn/ui.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm check    # types and tests
pnpm build    # static files in dist/client, for any web host
```

## After a release of TuxBox

The tools, their settings and the version in the download links come from `src/lib/tools.json`. Update it from the new version:

```bash
pnpm update-tools path/to/tuxbox
```

A new tool also needs an icon in `src/lib/tools.ts`. `pnpm check` says so if one is missing.
