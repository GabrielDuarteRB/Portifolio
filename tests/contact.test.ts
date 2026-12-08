import { test } from 'node:test'
import assert from 'node:assert/strict'
import { contactLinks } from '../app/utils/contact.ts'

test('unconfigured contact channels never invent a destination', () => {
  assert.deepEqual(contactLinks({}), {
    email: undefined,
    whatsapp: undefined,
    github: undefined,
    linkedin: undefined,
  })
})

test('email subject and WhatsApp message are safely URL encoded', () => {
  const links = contactLinks({
    contactEmail: ' hello@example.com ',
    whatsappNumber: '+55 (11) 99999-9999',
  })
  assert.equal(links.email?.split('?')[0], 'mailto:hello@example.com')
  assert.equal(
    new URL(links.email!).searchParams.get('subject'),
    'Vamos conversar sobre um projeto?',
  )
  const whatsapp = new URL(links.whatsapp!)
  assert.equal(whatsapp.pathname, '/5511999999999')
  assert.equal(
    whatsapp.searchParams.get('text'),
    'Olá, Gabriel! Gostaria de conversar sobre um projeto.',
  )
})

test('invalid contact configuration does not create broken links', () => {
  const links = contactLinks({ contactEmail: 'not-an-email', whatsappNumber: 'call me' })
  assert.equal(links.email, undefined)
  assert.equal(links.whatsapp, undefined)
})

test('social channels only link to HTTPS profiles on the expected host', () => {
  assert.equal(
    contactLinks({ githubUrl: 'https://github.com/example' }).github,
    'https://github.com/example',
  )
  assert.equal(
    contactLinks({ linkedinUrl: 'https://www.linkedin.com/in/example/' }).linkedin,
    'https://www.linkedin.com/in/example/',
  )
  for (const githubUrl of [
    'javascript:alert(1)',
    'https://github.com.evil.test/example',
    'http://github.com/example',
    'https://user:pass@github.com/example',
    'not a url',
  ]) {
    assert.equal(contactLinks({ githubUrl }).github, undefined)
  }
})
