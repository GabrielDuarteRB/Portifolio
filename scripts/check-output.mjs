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
const routes = [
  { path: '/', file: 'index.html', title: 'Gabriel Bastos', heading: 'Ideias no papel.' },
  { path: '/projetos', file: 'projetos/index.html', title: 'Projetos', heading: 'Do código' },
  { path: '/servicos', file: 'servicos/index.html', title: 'Serviços', heading: 'Seu momento.' },
  { path: '/sobre', file: 'sobre/index.html', title: 'Sobre mim', heading: 'Prazer, Gabriel.' },
  { path: '/contato', file: 'contato/index.html', title: 'Contato', heading: 'Toda boa ideia' },
]
const descriptions = new Set()
for (const route of routes) {
  const html = await readFile(new URL(route.file, output), 'utf8')
  assert.match(html, /<html[^>]*lang="pt-BR"/)
  assert.equal(
    [...html.matchAll(/<h1[\s>]/g)].length,
    1,
    `One main heading required: ${route.path}`,
  )
  assert.ok(html.includes(route.heading), `Route must contain its own content: ${route.path}`)
  assert.ok(html.includes(`<title>${route.title}`), `Route title missing: ${route.path}`)
  const description = html.match(/<meta name="description" content="([^"]+)"/)
  assert.ok(description, `Route description missing: ${route.path}`)
  descriptions.add(description[1])
  assert.ok(html.includes('id="conteudo"'), `Skip link destination missing: ${route.path}`)
  for (const destination of routes) {
    assert.ok(
      html.includes(`href="${destination.path}"`),
      `Navigation link missing: ${destination.path} on ${route.path}`,
    )
  }
  assert.doesNotMatch(html, /href="\/#(?:projetos|servicos|sobre|contato)"/)
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ')
  assert.doesNotMatch(
    visible,
    /GitHub|[—–]/,
    `Removed contacts and dashes must not return: ${route.path}`,
  )
  assert.doesNotMatch(html, /class="note-line"/)
  assert.doesNotMatch(html, /href="https:\/\/(?:www\.)?github\.com\//)
  if (process.env.NUXT_PUBLIC_WHATSAPP_NUMBER === undefined) {
    assert.match(
      html,
      /<a\b[^>]*class="floating-whatsapp"[^>]*href="https:\/\/wa\.me\/5521991557828\?text=/,
      `Direct WhatsApp shortcut missing: ${route.path}`,
    )
    assert.ok(
      html.includes(
        'aria-label="Conversar diretamente com Gabriel pelo WhatsApp (abre em nova aba)"',
      ),
    )
  }
  for (const match of html.matchAll(/(?:src|href)="(\/_nuxt\/[^"?#]+)[^"]*"/g)) {
    await access(new URL(match[1].slice(1), output))
  }
}
assert.equal(descriptions.size, routes.length, 'Every page must have a unique SEO description')
const home = await readFile(new URL('index.html', output), 'utf8')
assert.doesNotMatch(home, /id="playground"|Mude a ideia\. Veja acontecer\.|Explore o playground/)
assert.ok(
  home.includes('class="build-scene"'),
  'Programming illustration should be server-rendered',
)
assert.ok(home.includes('construir interface') && home.includes('interface pronta'))
assert.ok(home.includes('Ideia. Código. Interface.'))
const visibleHome = home.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ')
assert.doesNotMatch(
  visibleHome,
  /\b(?:Nuxt|Vue|TypeScript)\b/,
  'Technology labels should not be visible',
)
await access(new URL('fonts/JetBrainsMono-Regular.woff2', output))
await access(new URL('fonts/JetBrainsMono-OFL.txt', output))
const contact = await readFile(new URL('contato/index.html', output), 'utf8')
assert.doesNotMatch(contact, /mailto:|E-mail|NUXT_PUBLIC_CONTACT_EMAIL/)
assert.ok(contact.includes('<form'), 'Contact briefing should be server-rendered')
for (const field of ['name', 'service', 'message', 'timeline']) {
  assert.ok(contact.includes(`id="brief-${field}"`), `Contact field missing: ${field}`)
  assert.ok(contact.includes(`for="brief-${field}"`), `Contact label missing: ${field}`)
}
assert.ok(contact.includes('Continuar no WhatsApp'))
assert.ok(contact.includes('Você revisa e decide quando enviar'))
if (process.env.NUXT_PUBLIC_WHATSAPP_NUMBER === undefined) {
  assert.ok(contact.includes('https://wa.me/5521991557828?text='))
  assert.ok(contact.includes('(21) 99155-7828'))
}
if (process.env.NUXT_PUBLIC_LINKEDIN_URL === undefined) {
  assert.ok(contact.includes('href="https://www.linkedin.com/in/gabriel-duarte-bastos/"'))
}
const nuxtAssets = await readdir(new URL('_nuxt/', output))
assert.ok(
  nuxtAssets.some((name) => name.endsWith('.woff2')),
  'Fonts must be self-hosted',
)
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
  'Static output passed: five distinct Portuguese pages, SEO, navigation, contacts, assets, fonts and 404.',
)
