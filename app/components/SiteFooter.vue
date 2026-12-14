<script setup lang="ts">
import { CONTACT_LINKS } from '~/data/constants'
import { profile } from '~/data/portfolio'
</script>

<template>
  <footer class="site-footer container">
    <NuxtLink to="/" class="footer-name"
      >{{ profile.name }}<span>© {{ new Date().getFullYear() }}</span></NuxtLink
    >
    <span>Desenvolvimento web independente.</span>
    <div class="footer-socials">
      <a
        v-if="CONTACT_LINKS.linkedin"
        :href="CONTACT_LINKS.linkedin"
        target="_blank"
        rel="noopener noreferrer"
        >LinkedIn <AppIcon /></a
      ><span v-else>LinkedIn · em breve</span>
    </div>
  </footer>
</template>
