<script setup lang="ts">
usePageSeo(
  'Sobre mim — Gabriel Bastos',
  'Conheça Gabriel Bastos, desenvolvedor web iniciando sua jornada como freelancer com foco em soluções úteis e comunicação clara.',
  '/sobre',
)
const principles = [
  {
    icon: 'mail',
    title: 'Conversa sem complicação',
    text: 'Você entende as decisões, acompanha o andamento e tem espaço para perguntar.',
  },
  {
    icon: 'cursor',
    title: 'Propósito antes da ferramenta',
    text: 'A tecnologia é escolhida para resolver uma necessidade, não para complicar uma ideia.',
  },
  {
    icon: 'window',
    title: 'Cuidado com quem vai usar',
    text: 'Um projeto precisa fazer sentido tanto para o seu negócio quanto para quem chega até ele.',
  },
]
</script>

<template>
  <main id="conteudo" class="about-page" tabindex="-1">
    <section class="about-intro container">
      <div class="page-heading">
        <span class="small-label">Sobre mim</span>
        <h1>Prazer, Gabriel.<br />Pode me contar<br />a sua ideia.</h1>
        <p>
          Sou desenvolvedor web e estou construindo minha jornada como freelancer. Gosto de
          transformar necessidades reais em ferramentas simples de usar.
        </p>
        <p>
          Meu trabalho começa ouvindo. Quero entender o seu negócio para criar algo que tenha a sua
          identidade e ajude no seu próximo passo.
        </p>
        <NuxtLink to="/contato" class="text-link">Vamos nos conhecer <AppIcon /></NuxtLink>
      </div>
      <div class="about-note">
        <span class="note-label">Meu jeito de trabalhar</span>
        <div class="note-brackets" aria-hidden="true">{ }</div>
        <blockquote>Primeiro, entender.<br />Depois, construir.<br />Sempre, juntos.</blockquote>
        <span class="note-signature">Gabriel Bastos</span>
      </div>
    </section>
    <section class="principles-section container">
      <div class="section-heading">
        <h2>Tecnologia tem<br />um lado humano.</h2>
        <p>É assim que quero estar presente em cada projeto.</p>
      </div>
      <div class="principles-grid">
        <article v-for="principle in principles" :key="principle.title">
          <AppIcon :name="principle.icon" />
          <h3>{{ principle.title }}</h3>
          <p>{{ principle.text }}</p>
        </article>
      </div>
    </section>
    <ContactSection />
  </main>
</template>
