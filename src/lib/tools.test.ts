import assert from 'node:assert/strict'
import { test } from 'node:test'

import { categories, opens, tools } from './tools.ts'

test('every tool has an icon and a drawer', () => {
  for (const tool of tools) {
    assert.ok(tool.icon, `${tool.id} needs an icon in tools.ts`)
    assert.ok(
      categories.some(({ name }) => name === tool.category),
      `${tool.category} needs an entry in tools.ts`,
    )
  }
})

test('files light up the tools that open them', () => {
  const opened = (file: string) => tools.filter((tool) => opens(tool, file)).map(({ id }) => id)
  assert.ok(opened('Holiday.MP4').includes('trim-video'))
  assert.ok(!opened('holiday.mp4').includes('redact-pdf'))
  assert.ok(opened('unknown.xyz').includes('hash-generator'), 'some tools take any file')
  assert.ok(!opened('holiday.mp4').includes('uuid-generator'), 'some tools take no file')
})
