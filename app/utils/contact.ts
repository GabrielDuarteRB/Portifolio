export interface ContactConfig {
  whatsappNumber?: string
  linkedinUrl?: string
}

function socialUrl(value: string | undefined, hostname: string) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' &&
      [hostname, `www.${hostname}`].includes(url.hostname) &&
      !url.username &&
      !url.password
      ? url.href
      : undefined
  } catch {
    return undefined
  }
}

export function whatsappUrl(number: string | undefined, message: string) {
  const digits = number?.replace(/[\s()+-]/g, '')
  return digits && /^[1-9]\d{9,14}$/.test(digits)
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : undefined
}

export function displayPhone(number: string | undefined) {
  const digits = number?.replace(/[\s()+-]/g, '')
  const brazil = digits?.match(/^55(\d{2})(\d{5})(\d{4})$/)
  if (brazil) return `(${brazil[1]}) ${brazil[2]}-${brazil[3]}`
  return digits && /^[1-9]\d{9,14}$/.test(digits) ? `+${digits}` : undefined
}

export interface ProjectBrief {
  name: string
  message: string
}

export function projectBriefUrl(number: string | undefined, brief: ProjectBrief) {
  const name = brief.name.trim()
  const message = brief.message.trim()
  if (name.length < 2 || name.length > 80 || message.length < 10 || message.length > 1800)
    return undefined
  const lines = [
    `Olá, Gabriel! Meu nome é ${name}.`,
    '',
    'Gostaria de conversar sobre um projeto.',
    '',
    'Minha ideia:',
    message,
  ]
  return whatsappUrl(number, lines.join('\n'))
}

export function contactLinks(config: ContactConfig) {
  return {
    linkedin: socialUrl(config.linkedinUrl, 'linkedin.com'),
    whatsapp: whatsappUrl(
      config.whatsappNumber,
      'Olá, Gabriel! Gostaria de conversar sobre um projeto.',
    ),
  }
}
