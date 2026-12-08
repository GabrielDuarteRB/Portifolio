<script setup lang="ts">
import { services } from '~/data/portfolio'
usePageSeo(
  'Gabriel Bastos — Sites, landing pages e sistemas',
  'Desenvolvimento web com conversa clara e cuidado em cada detalhe. Sites, landing pages e sistemas para o próximo passo do seu negócio.',
)
</script>

<template>
  <main id="conteudo" class="home-page" tabindex="-1">
    <section class="home-hero container">
      <div class="hero-copy">
        <span class="intro-line"><span class="status-dot" /> Desenvolvimento web independente</span>
        <h1>Seu negócio merece um lugar à altura.</h1>
        <p>
          Olá, sou Gabriel. Crio sites, landing pages e sistemas que conectam a sua ideia às pessoas
          que precisam dela.
        </p>
        <div class="hero-actions">
          <NuxtLink to="/contato" class="button button-primary"
            >Vamos falar do seu projeto <AppIcon /></NuxtLink
          ><NuxtLink to="/servicos" class="text-link">Explorar serviços</NuxtLink>
        </div>
        <div class="hero-note">
          <span class="note-line" /> Da primeira conversa à publicação. Com você.
        </div>
      </div>
      <ServiceCanvas />
    </section>
    <section class="home-pathways container" aria-labelledby="pathways-title">
      <div class="pathways-intro">
        <h2 id="pathways-title">O que você precisa<br />colocar no mundo?</h2>
        <p>Um ponto de partida para cada momento do seu negócio.</p>
      </div>
      <NuxtLink v-for="service in services" :key="service.name" to="/servicos" class="pathway"
        ><AppIcon :name="service.icon" />
        <h3>{{ service.name }}</h3>
        <p>{{ service.tags.join(' e ') }}.</p>
        <span>Conhecer serviço <AppIcon /></span
      ></NuxtLink>
    </section>
    <section class="home-story container">
      <div>
        <span class="small-label">Um parceiro, não só uma entrega</span>
        <h2>O melhor projeto começa entendendo o seu.</h2>
      </div>
      <div>
        <p>
          Antes de escrever a primeira linha de código, quero entender o que você faz, quem quer
          alcançar e o que precisa resolver.
        </p>
        <NuxtLink to="/sobre" class="text-link"
          >Conheça meu jeito de trabalhar <AppIcon
        /></NuxtLink>
      </div>
    </section>
    <ContactSection />
  </main>
</template>
