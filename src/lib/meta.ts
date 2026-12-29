/** The title and description of a page, for its tab, search results and the preview of a shared link. */
export const pageMeta = (title: string, description: string) => [
  { title },
  { name: 'description', content: description },
  { property: 'og:title', content: title },
  { property: 'og:description', content: description },
]
