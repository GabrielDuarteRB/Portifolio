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
        <span class="intro-line"
          ><span class="status-dot" /> Gabriel Bastos / Desenvolvedor web</span
        >
        <h1>Ideias no papel.<br />Código na prática.</h1>
        <p>
          Transformo o que você imagina em sites, landing pages e sistemas. Do primeiro rascunho à
          última linha de código, com propósito em cada escolha.
        </p>
        <div class="hero-actions">
          <a href="#playground" class="button button-primary"
            >Explore o playground <AppIcon name="down"
          /></a>
          <NuxtLink to="/contato" class="text-link">Vamos criar algo juntos <AppIcon /></NuxtLink>
        </div>
        <div class="hero-note">
          <span class="note-line" /> Um desenvolvedor. Seu projeto inteiro.
        </div>
      </div>
      <aside class="hero-manifest" aria-label="Como construo projetos">
        <div class="manifest-title">
          <span class="vue-file" aria-hidden="true">TS</span> projeto.ts
          <span class="manifest-saved" aria-hidden="true">●</span>
        </div>
        <div class="manifest-code">
          <span class="syntax-comment">// Feito de ideias e boas escolhas.</span>
          <p><span class="syntax-keyword">const</span> próximoProjeto = {</p>
          <p>&nbsp; ideia: <span class="syntax-string">"a sua"</span>,</p>
          <p>&nbsp; código: <span class="syntax-string">"o meu"</span>,</p>
          <p>&nbsp; construção: <span class="syntax-string">"juntos"</span></p>
          <p>}</p>
        </div>
        <div class="manifest-stack"><span>Nuxt</span><span>Vue</span><span>TypeScript</span></div>
      </aside>
    </section>
    <CodeWorkbench />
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
