<script setup lang="ts">
import { profile } from '~/data/portfolio'

const menuOpen = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" aria-label="Gabriel Bastos — início" @click="menuOpen = false">
        <span class="brand-mark">g<span>.</span></span>
        <span>{{ profile.name }}<small>DESENVOLVEDOR WEB</small></span>
      </NuxtLink>
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="main-nav"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? 'Fechar' : 'Menu' }} <AppIcon :name="menuOpen ? 'back' : 'plus'" />
      </button>
      <nav
        id="main-nav"
        :class="['main-nav', { 'is-open': menuOpen }]"
        aria-label="Navegação principal"
        @keydown.esc="menuOpen = false"
      >
        <NuxtLink to="/#projetos" @click="menuOpen = false">Projetos</NuxtLink>
        <NuxtLink to="/#servicos" @click="menuOpen = false">Serviços</NuxtLink>
        <NuxtLink to="/#sobre" @click="menuOpen = false">Sobre mim</NuxtLink>
        <NuxtLink to="/#contato" class="nav-contact" @click="menuOpen = false"
          >Vamos conversar <AppIcon
        /></NuxtLink>
      </nav>
    </div>
  </header>
</template>
