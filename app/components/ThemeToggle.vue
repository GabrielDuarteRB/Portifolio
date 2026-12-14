<script setup lang="ts">
const dark = ref(true)
const label = computed(() => (dark.value ? 'Ativar modo claro' : 'Ativar modo escuro'))

onMounted(() => {
  dark.value = document.documentElement.dataset.theme !== 'light'
})

useHead(() => ({
  meta: [{ name: 'theme-color', content: dark.value ? '#081e30' : '#0085ce' }],
}))

function toggleTheme() {
  dark.value = !dark.value
  const theme = dark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {
    // Keep the current theme even if the browser blocks storage.
  }
}
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <g class="sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </g>
      <path class="moon" d="M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z" stroke-linejoin="round" />
    </svg>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border: 1px solid #ffffff52;
  border-radius: 50%;
  background: #ffffff0a;
}
.theme-toggle:hover {
  background: #ffffff24;
}
.theme-toggle svg {
  transition: transform 0.3s;
}
.theme-toggle:hover svg {
  transform: rotate(25deg);
}
.moon,
:root[data-theme='light'] .sun {
  display: none;
}
:root[data-theme='light'] .moon {
  display: block;
}
</style>
