<script setup lang="ts">
import { contactLinks } from '~/utils/contact'
const config = useRuntimeConfig()
const links = computed(() => contactLinks(config.public))
const channels = computed(() => [
  {
    label: 'WhatsApp',
    description: 'Para uma primeira conversa.',
    href: links.value.whatsapp,
    icon: 'cursor',
  },
  {
    label: 'E-mail',
    description: 'Para contar sua ideia com calma.',
    href: links.value.email,
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    description: 'Para conhecer e conectar.',
    href: links.value.linkedin,
    icon: 'window',
  },
  {
    label: 'GitHub',
    description: 'Para olhar o lado do código.',
    href: links.value.github,
    icon: 'grid',
  },
])
</script>

<template>
  <div class="contact-channel-list">
    <template v-for="channel in channels" :key="channel.label">
      <a
        v-if="channel.href"
        class="contact-channel"
        :href="channel.href"
        :target="channel.label === 'E-mail' ? undefined : '_blank'"
        rel="noopener noreferrer"
        ><span class="channel-icon"><AppIcon :name="channel.icon" /></span
        ><span
          ><strong>{{ channel.label }}</strong
          ><small>{{ channel.description }}</small></span
        ><AppIcon class="channel-arrow"
      /></a>
      <div v-else class="contact-channel is-pending">
        <span class="channel-icon"><AppIcon :name="channel.icon" /></span
        ><span
          ><strong>{{ channel.label }}</strong
          ><small>{{ channel.description }}</small></span
        ><span class="pending-badge">Em breve</span>
      </div>
    </template>
    <p v-if="channels.every((channel) => !channel.href)" class="contact-pending">
      Os canais estão sendo preparados. Os links ficam disponíveis aqui assim que forem publicados.
    </p>
  </div>
</template>
