<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>

<template>
  <main id="conteudo" class="error-page container">
    <span class="eyebrow">{{
      error.statusCode === 404 ? '404 / CAMINHO NÃO ENCONTRADO' : 'ALGO NÃO SAIU COMO ESPERADO'
    }}</span>
    <h1>
      {{
        error.statusCode === 404
          ? 'Essa página ainda não faz parte do projeto.'
          : 'Vamos tentar de novo?'
      }}
    </h1>
    <p>Mas uma boa ideia sempre encontra um caminho.</p>
    <a href="/" class="button button-dark">Voltar ao início <AppIcon name="back" /></a>
  </main>
</template>
