<script setup lang="ts">
import { services, process } from '~/data/portfolio'
usePageSeo(
  'Serviços | Gabriel Bastos',
  'Sites institucionais, landing pages e sistemas web sob medida. Entenda como podemos transformar sua ideia em um projeto.',
  '/servicos',
)
const details = [
  [
    'Apresentação da sua marca e dos seus serviços',
    'Navegação clara em celular e computador',
    'Um caminho direto para os seus canais de contato',
  ],
  [
    'Uma mensagem com foco na sua oferta',
    'Conteúdo organizado para uma campanha ou lançamento',
    'Um próximo passo claro para quem visita',
  ],
  [
    'Funcionalidades alinhadas ao seu processo',
    'Organização de informações e rotinas',
    'Uma solução que pode evoluir com o negócio',
  ],
]
</script>

<template>
  <main id="conteudo" class="services-page" tabindex="-1">
    <section class="page-heading container">
      <span class="small-label">Serviços</span>
      <h1>Seu momento.<br />A solução certa.</h1>
      <p>
        Do primeiro endereço na web à ferramenta que facilita sua operação. O ponto de partida é o
        que o seu negócio precisa.
      </p>
    </section>
    <section class="service-rows container" aria-label="O que posso criar">
      <article v-for="(service, index) in services" :key="service.name" class="service-row">
        <div class="service-summary">
          <span class="service-icon"><AppIcon :name="service.icon" /></span>
          <h2>{{ service.name }}</h2>
          <div class="tags">
            <span v-for="tag in service.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
        <div class="service-description">
          <p>{{ service.description }}</p>
          <ul>
            <li v-for="detail in details[index]" :key="detail">
              <AppIcon name="check" />{{ detail }}
            </li>
          </ul>
          <NuxtLink
            to="/contato"
            class="text-link"
            :aria-label="`Conversar sobre ${service.name.toLowerCase()}`"
            >Conversar sobre esta ideia <AppIcon
          /></NuxtLink>
        </div>
      </article>
    </section>
    <section class="process-section">
      <div class="container">
        <div class="section-heading">
          <h2>Um caminho claro.<br />Do começo ao site no ar.</h2>
          <p>Escopo, prazo e investimento são alinhados antes do desenvolvimento.</p>
        </div>
        <ol class="process-grid">
          <li v-for="step in process" :key="step.number">
            <span class="step-number">{{ step.number }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </section>
    <ContactSection />
  </main>
</template>
