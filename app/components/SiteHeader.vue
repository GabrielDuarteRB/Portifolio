<script setup lang="ts">
import { profile } from '~/data/portfolio'

const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const route = useRoute()
function closeMenuWithFocus() {
  menuOpen.value = false
  menuButton.value?.focus()
}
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
        <span class="brand-monogram" aria-hidden="true">&lt;gb/&gt;</span>
        <span class="brand-name">{{ profile.name }}</span>
      </NuxtLink>
      <button
        ref="menuButton"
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
        @keydown.esc="closeMenuWithFocus"
      >
        <NuxtLink to="/" @click="menuOpen = false">Início</NuxtLink>
        <NuxtLink to="/projetos" @click="menuOpen = false">Projetos</NuxtLink>
        <NuxtLink to="/servicos" @click="menuOpen = false">Serviços</NuxtLink>
        <NuxtLink to="/sobre" @click="menuOpen = false">Sobre mim</NuxtLink>
        <NuxtLink to="/contato" class="nav-contact" @click="menuOpen = false"
          >Contato <AppIcon
        /></NuxtLink>
      </nav>
    </div>
  </header>
</template>
