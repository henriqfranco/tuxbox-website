import { createFileRoute } from '@tanstack/react-router'

import { NotFound } from './__root'

// Every address without a page. The build writes it to 404.html, which the host shows for them.
export const Route = createFileRoute('/$')({
  head: () => ({ meta: [{ title: 'Page not found | TuxBox' }] }),
  component: NotFound,
  // The address differs from the one 404.html was built for, so React starts from the pending state.
  pendingComponent: NotFound,
  // Splitting would drop the import that both components share.
  codeSplitGroupings: [],
})
