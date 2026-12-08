<script setup lang="ts">
withDefaults(defineProps<{ name?: string }>(), { name: 'arrow' })
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'window'">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </template>
    <path v-else-if="name === 'cursor'" d="m5 3 14 10-7 1-3 7-4-18Zm7 11 5 6" />
    <template v-else-if="name === 'grid'">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </template>
    <path v-else-if="name === 'mail'" d="M3 6h18v12H3V6Zm0 0 9 7 9-7" />
    <path v-else-if="name === 'check'" d="m5 12 4 4L19 6" />
    <path v-else-if="name === 'plus'" d="M12 5v14M5 12h14" />
    <path v-else-if="name === 'down'" d="M12 4v16m-6-6 6 6 6-6" />
    <path v-else-if="name === 'back'" d="M20 12H4m6-6-6 6 6 6" />
    <path v-else d="M5 19 19 5M5 5h14v14" />
  </svg>
</template>
