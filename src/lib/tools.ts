import type { LucideIcon } from 'lucide-react'

import * as icons from './icons.ts'
import data from './tools.json' with { type: 'json' }

export const version = data.version

const withIcon = <T extends { icon: string }>(item: T) => ({
  ...item,
  icon: icons[item.icon as keyof typeof icons] as LucideIcon,
})

/** The drawers of the app, in its order. */
export const categories = data.categories.map(withIcon)

export type Tool = Omit<(typeof data.tools)[number], 'files' | 'icon'> & {
  /** Extensions it opens. An empty list means any file, null means none. */
  files: string[] | null
  icon: LucideIcon
}

export const tools: Tool[] = data.tools.map(withIcon)

export function opens({ files }: Tool, fileName: string) {
  const extension = fileName.split('.').pop()!.toLowerCase()
  return files !== null && (files.length === 0 || files.includes(extension))
}
