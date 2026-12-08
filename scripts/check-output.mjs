import assert from 'node:assert/strict'
import { access, readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { loadEnvFile } from 'node:process'

try {
  loadEnvFile(new URL('../.env', import.meta.url))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const output = new URL('../.output/public/', import.meta.url)
const home = await readFile(new URL('index.html', output), 'utf8')
assert.match(home, /<html[^>]*lang="pt-BR"/)
assert.match(home, /<h1[\s>]/)
assert.match(home, /Ideias que viram/)
assert.match(home, /<meta name="description" content="[^"]+"/)
for (const anchor of ['conteudo', 'projetos', 'servicos', 'sobre', 'contato']) {
  assert.ok(home.includes(`id="${anchor}"`), `Missing navigation destination: ${anchor}`)
}
const pendingContacts =
  !process.env.NUXT_PUBLIC_CONTACT_EMAIL &&
  !process.env.NUXT_PUBLIC_WHATSAPP_NUMBER &&
  !process.env.NUXT_PUBLIC_GITHUB_URL &&
  !process.env.NUXT_PUBLIC_LINKEDIN_URL
if (pendingContacts) {
  assert.ok(home.includes('Em breve'), 'Unconfigured channels must be visibly marked as pending')
  assert.doesNotMatch(home, /href="(?:mailto:|https:\/\/wa\.me\/)/)
}
const nuxtAssets = await readdir(new URL('_nuxt/', output))
assert.ok(
  nuxtAssets.some((name) => name.endsWith('.woff2')),
  'Fonts must be self-hosted',
)
for (const match of home.matchAll(/(?:src|href)="(\/_nuxt\/[^"?#]+)[^"]*"/g)) {
  await access(new URL(match[1].slice(1), output))
}
await access(new URL('404.html', output))
await access(new URL('favicon.svg', output))
const projectDirectory = new URL('projetos/', output)
let projectEntries = []
try {
  projectEntries = await readdir(projectDirectory, { withFileTypes: true })
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
for (const slug of projectEntries) {
  if (slug.isDirectory()) {
    const page = await readFile(new URL(join(slug.name, 'index.html'), projectDirectory), 'utf8')
    assert.match(page, /<h1[\s>]/)
  }
}
console.log(
  'Static output passed: Portuguese HTML, metadata, anchors, contacts, assets, fonts and 404.',
)
