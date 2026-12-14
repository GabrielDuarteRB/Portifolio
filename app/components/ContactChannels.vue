<script setup lang="ts">
import { CONTACT_LINKS, WHATSAPP_NUMBER } from '~/data/constants'
import { displayPhone } from '~/utils/contact'

const channels = [
  {
    label: 'WhatsApp',
    description: displayPhone(WHATSAPP_NUMBER) || 'Para uma primeira conversa.',
    href: CONTACT_LINKS.whatsapp,
    icon: 'whatsapp',
  },
  {
    label: 'LinkedIn',
    description: 'Para conhecer e conectar.',
    href: CONTACT_LINKS.linkedin,
    icon: 'window',
  },
]
</script>

<template>
  <div class="contact-channel-list">
    <template v-for="channel in channels" :key="channel.label">
      <a
        v-if="channel.href"
        class="contact-channel"
        :href="channel.href"
        target="_blank"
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
