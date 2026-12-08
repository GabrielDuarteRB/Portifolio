<script setup lang="ts">
import { profile } from '~/data/portfolio'
import { contactLinks } from '~/utils/contact'
const config = useRuntimeConfig()
const links = computed(() => contactLinks(config.public))
</script>

<template>
  <footer class="site-footer container">
    <NuxtLink to="/" class="footer-name"
      >{{ profile.name }}<span>© {{ new Date().getFullYear() }}</span></NuxtLink
    >
    <span>Feito com intenção. E um pouco de café.</span>
    <div class="footer-socials">
      <a v-if="links.github" :href="links.github" target="_blank" rel="noopener noreferrer"
        >GitHub <AppIcon /></a
      ><span v-else>GitHub · em breve</span
      ><a v-if="links.linkedin" :href="links.linkedin" target="_blank" rel="noopener noreferrer"
        >LinkedIn <AppIcon /></a
      ><span v-else>LinkedIn · em breve</span>
    </div>
  </footer>
</template>
