<script setup lang="ts">
import { contactLinks } from '~/utils/contact'
const config = useRuntimeConfig()
const links = computed(() => contactLinks(config.public))
const channels = computed(() => [
  { label: 'WhatsApp', href: links.value.whatsapp },
  { label: 'E-mail', href: links.value.email },
  { label: 'LinkedIn', href: links.value.linkedin },
  { label: 'GitHub', href: links.value.github },
])
</script>

<template>
  <section id="contato" class="contact-section">
    <div class="container contact-inner">
      <div>
        <span class="eyebrow"><span class="status-dot" /> VAMOS CONSTRUIR ALGO JUNTOS</span>
        <h2>Seu próximo passo<br />começa com um <em>olá.</em></h2>
        <p>
          Tem uma ideia, um desafio ou um negócio para colocar no mundo?<br class="desktop-break" />
          Me conta. Vamos encontrar o melhor caminho.
        </p>
        <div class="contact-channels">
          <template v-for="channel in channels" :key="channel.label">
            <a
              v-if="channel.href"
              class="contact-channel"
              :href="channel.href"
              :target="channel.label === 'E-mail' ? undefined : '_blank'"
              rel="noopener noreferrer"
              >{{ channel.label }} <AppIcon
            /></a>
            <span v-else class="contact-channel" :aria-label="`${channel.label}: em breve`"
              >{{ channel.label }} <small>Em breve</small></span
            >
          </template>
        </div>
        <p v-if="channels.every((channel) => !channel.href)" class="contact-pending">
          Os canais de contato estão sendo preparados. Em breve, a gente conversa por aqui.
        </p>
      </div>
      <span class="contact-asterisk" aria-hidden="true">✳</span>
    </div>
  </section>
</template>
