<script setup lang="ts">
import { contactLinks } from '~/utils/contact'
const config = useRuntimeConfig()
const destination = computed(() => contactLinks(config.public).whatsapp)
</script>

<template>
  <a
    v-if="destination"
    class="floating-whatsapp"
    :href="destination"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Conversar diretamente com Gabriel pelo WhatsApp (abre em nova aba)"
  >
    <AppIcon name="whatsapp" />
    <span class="floating-whatsapp-label" aria-hidden="true">Converse comigo</span>
  </a>
</template>

<style scoped>
.floating-whatsapp {
  position: fixed;
  right: calc(24px + env(safe-area-inset-right, 0px));
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  z-index: 40;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #21664c;
  color: #fff;
  border: 1px solid #87c7a6;
  box-shadow: 0 5px 20px #0003;
}
.floating-whatsapp > svg {
  width: 30px;
  height: 30px;
}
.floating-whatsapp:hover {
  background: #2a785a;
}
.floating-whatsapp:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 4px;
}
.floating-whatsapp-label {
  position: absolute;
  right: calc(100% + 12px);
  padding: 8px 12px;
  white-space: nowrap;
  font-size: 12px;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 5px;
  opacity: 0;
  pointer-events: none;
}
.floating-whatsapp:hover .floating-whatsapp-label,
.floating-whatsapp:focus-visible .floating-whatsapp-label {
  opacity: 1;
}
@media (max-width: 650px) {
  .floating-whatsapp {
    width: 54px;
    height: 54px;
    right: calc(16px + env(safe-area-inset-right, 0px));
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }
}
</style>
