export interface ContactConfig {
  contactEmail?: string
  whatsappNumber?: string
  githubUrl?: string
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

export function contactLinks(config: ContactConfig) {
  const email = config.contactEmail?.trim()
  const number = config.whatsappNumber?.replace(/[\s()+-]/g, '')
  return {
    github: socialUrl(config.githubUrl, 'github.com'),
    linkedin: socialUrl(config.linkedinUrl, 'linkedin.com'),
    email:
      email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? `mailto:${email}?subject=${encodeURIComponent('Vamos conversar sobre um projeto?')}`
        : undefined,
    whatsapp:
      number && /^\d{10,15}$/.test(number)
        ? `https://wa.me/${number}?text=${encodeURIComponent('Olá, Gabriel! Gostaria de conversar sobre um projeto.')}`
        : undefined,
  }
}
