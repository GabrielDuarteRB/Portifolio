import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from '../app/data/portfolio.ts'

test('published projects have unique, URL-safe slugs and complete case-study content', () => {
  const slugs = new Set<string>()
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.equal(slugs.has(project.slug), false, `Duplicate slug: ${project.slug}`)
    slugs.add(project.slug)
    for (const field of [
      'name',
      'subtitle',
      'category',
      'description',
      'challenge',
      'approach',
    ] as const) {
      assert.ok(project[field].trim(), `${project.slug}: missing ${field}`)
    }
    assert.ok(project.technologies.length > 0)
    assert.ok(project.capabilities.length > 0)
    assert.equal(new URL(project.repository).protocol, 'https:')
    if (project.liveUrl) assert.equal(new URL(project.liveUrl).protocol, 'https:')
    if (project.image)
      assert.ok(project.imageAlt?.trim(), 'Real screenshots need descriptive alt text')
  }
})
