<script setup lang="ts">
import { services } from '~/data/portfolio'

const headline = ['Ideias no papel.', 'Código na prática.']

usePageSeo(
  'Gabriel Bastos | Sites, landing pages e sistemas',
  'Desenvolvimento web com conversa clara e cuidado em cada detalhe. Sites, landing pages e sistemas para o próximo passo do seu negócio.',
)
</script>

<template>
  <main id="conteudo" class="home-page" tabindex="-1">
    <section class="home-hero container">
      <div class="hero-copy">
        <span class="intro-line"
          ><span class="status-dot" /> Gabriel Bastos / Desenvolvedor web</span
        >
        <h1 :aria-label="headline.join(' ')">
          <span v-for="(line, row) in headline" :key="line" class="hero-line" aria-hidden="true">
            <span
              v-for="(letter, index) in line"
              :key="index"
              :style="{ animationDelay: `${100 + row * 350 + index * 20}ms` }"
              >{{ letter }}</span
            >
          </span>
        </h1>
        <p>
          Transformo o que você imagina em sites, landing pages e sistemas. Do primeiro rascunho à
          última linha de código, com propósito em cada escolha.
        </p>
        <div class="hero-actions">
          <NuxtLink to="/contato" class="button button-primary"
            >Vamos criar seu projeto <AppIcon
          /></NuxtLink>
          <NuxtLink to="/servicos" class="text-link">Conheça os serviços</NuxtLink>
        </div>
        <p class="hero-note">Um desenvolvedor. Seu projeto inteiro.</p>
      </div>
      <HeroLaptop />
    </section>
    <section class="home-pathways container" aria-labelledby="pathways-title">
      <div class="pathways-intro">
        <h2 id="pathways-title">O que você precisa<br />colocar no mundo?</h2>
        <p>Soluções diferentes.<br />O mesmo cuidado com o código.</p>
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
