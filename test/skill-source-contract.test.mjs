// DSH 0.3 replaced the per-root rank with a lookup on the root's source name:
// @deepseek-ai/dsh-skill-filesystem 0.3.0-rc.1 maps a closed set of sources to
// ranks and hands `undefined` to the registry for anything else, which rejects
// every skill of the provider with `returned skill "..." with an invalid rank`.
// These tests pin the contract the plugin now keeps on both DSH lines.
import assert from 'node:assert/strict'
import test from 'node:test'

import { PROJECT_SKILL_RANK, PROJECT_SKILL_SOURCE, resolveSkillRoots } from '../lib/project-config.js'

/** The source names @deepseek-ai/dsh-skill-filesystem 0.3.0-rc.1 accepts. */
const DSH_0_3_SOURCES = ['project-dsh', 'project-agents', 'custom', 'user-dsh', 'user-agents', 'bundled']

test('configured roots use a source label DSH 0.3 can rank', () => {
  assert.ok(
    DSH_0_3_SOURCES.includes(PROJECT_SKILL_SOURCE),
    `PROJECT_SKILL_SOURCE ${PROJECT_SKILL_SOURCE} is not one of ${DSH_0_3_SOURCES.join(', ')}`,
  )
})

test('configured roots keep the documented rank for DSH 0.2', () => {
  const project = process.platform === 'win32' ? 'C:/work/example' : '/work/example'
  const roots = resolveSkillRoots(project, ['shared/skills'])
  assert.equal(roots.length, 1)
  assert.equal(roots[0].rank, PROJECT_SKILL_RANK)
  assert.equal(Number.isFinite(roots[0].rank), true)
  assert.equal(roots[0].source, PROJECT_SKILL_SOURCE)
})
