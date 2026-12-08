import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  contactLinks,
  displayPhone,
  projectBriefUrl,
  projectTypes,
  whatsappUrl,
} from '../app/utils/contact.ts'

test('unconfigured contact channels never invent a destination', () => {
  assert.deepEqual(contactLinks({}), {
    whatsapp: undefined,
    github: undefined,
    linkedin: undefined,
  })
})

test('WhatsApp destination and default message are safely URL encoded', () => {
  const links = contactLinks({
    whatsappNumber: '+55 (11) 99999-9999',
  })
  const whatsapp = new URL(links.whatsapp!)
  assert.equal(whatsapp.pathname, '/5511999999999')
  assert.equal(
    whatsapp.searchParams.get('text'),
    'Olá, Gabriel! Gostaria de conversar sobre um projeto.',
  )
})

test('invalid contact configuration does not create broken links', () => {
  const links = contactLinks({ whatsappNumber: 'call me' })
  assert.equal(links.whatsapp, undefined)
})

test('briefing keeps accents, newlines and URL syntax inside a single encoded text parameter', () => {
  const url = projectBriefUrl('+55 (21) 99155-7828', {
    name: '  João & Ana  ',
    service: 'Landing page',
    message: '  Café & código? 50% pronto.\nQuero mostrar https://exemplo.com/?a=1&b=2 #ideia  ',
    timeline: '  Em março  ',
  })
  assert.ok(url)
  const destination = new URL(url)
  assert.equal(destination.origin, 'https://wa.me')
  assert.equal(destination.pathname, '/5521991557828')
  assert.deepEqual([...destination.searchParams.keys()], ['text'])
  assert.equal(destination.hash, '')
  assert.equal(
    destination.searchParams.get('text'),
    'Olá, Gabriel! Meu nome é João & Ana.\n\nGostaria de conversar sobre um projeto.\nTipo de projeto: Landing page\n\nMinha ideia:\nCafé & código? 50% pronto.\nQuero mostrar https://exemplo.com/?a=1&b=2 #ideia\n\nPrazo desejado: Em março',
  )
  assert.equal(displayPhone('5521991557828'), '(21) 99155-7828')
  assert.equal(displayPhone('call me'), undefined)
})

test('all offered project types work without an optional deadline', () => {
  for (const service of projectTypes) {
    const destination = projectBriefUrl('5521991557828', {
      name: 'Maria',
      service,
      message: 'Preciso de um site para minha loja.',
      timeline: ' ',
    })
    assert.ok(destination)
    assert.ok(!new URL(destination).searchParams.get('text')?.includes('Prazo desejado:'))
  }
})

test('incomplete or oversized briefs and invalid destinations never navigate', () => {
  const valid = {
    name: 'Maria',
    service: 'Sistema web',
    message: 'Quero organizar os pedidos da loja.',
  }
  for (const override of [
    { name: '   ' },
    { name: 'A' },
    { message: '          ' },
    { message: 'curta' },
    { name: 'a'.repeat(81) },
    { message: 'a'.repeat(1801) },
    { timeline: 'a'.repeat(101) },
    { service: '' },
    { service: 'other' },
  ]) {
    assert.equal(projectBriefUrl('5521991557828', { ...valid, ...override }), undefined)
  }
  for (const number of [
    undefined,
    '',
    'call me',
    '5521991557828?text=evil',
    'javascript:alert(1)',
    '0'.repeat(13),
    '1'.repeat(16),
  ]) {
    assert.equal(projectBriefUrl(number, valid), undefined)
    assert.equal(whatsappUrl(number, 'Olá'), undefined)
  }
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
