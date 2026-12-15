<template>
  <section class="contact-banner container">
    <svg class="banner-lines" viewBox="0 0 720 240" preserveAspectRatio="none" aria-hidden="true">
      <path
        v-for="i in 24"
        :key="i"
        :d="`M0 ${280 + i * 6} C270 ${250 - i * 15} 440 ${435 - i * 10} 730 ${-140 + i * 14}`"
        stroke="currentColor"
        fill="none"
      />
    </svg>
    <div>
      <h2>Uma boa conversa pode<br />ser o começo do projeto.</h2>
      <p>Seu próximo passo no digital começa com a sua ideia.</p>
    </div>
    <NuxtLink to="/contato" class="button button-primary">Vamos conversar <AppIcon /></NuxtLink>
  </section>
</template>
