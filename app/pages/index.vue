<script setup lang="ts">
import { profile, projects, services, process } from '~/data/portfolio'
import { contactLinks } from '~/utils/contact'
const config = useRuntimeConfig()
const links = computed(() => contactLinks(config.public))
useSeoMeta({
  title: 'Gabriel Bastos — Sites, landing pages e sistemas',
  ogTitle: 'Gabriel Bastos — Do seu próximo passo à presença digital',
  ogDescription:
    'Sites, landing pages e sistemas sob medida. Conheça meu trabalho e vamos dar forma à sua ideia.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
useHead(() => ({
  link: config.public.siteUrl
    ? [{ rel: 'canonical', href: config.public.siteUrl.replace(/\/$/, '') }]
    : [],
}))
</script>

<template>
  <main id="conteudo">
    <section class="hero container">
      <div class="hero-copy">
        <span class="eyebrow"><span class="status-dot" /> DESENVOLVIMENTO WEB INDEPENDENTE</span>
        <h1>
          Ideias que viram<br />presença
          <span class="hero-emphasis"
            >digital<svg viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 14Q140 0 315 8" /></svg></span
          ><span class="lime-period">.</span>
        </h1>
        <p>
          Seu negócio tem algo único. Eu transformo isso em<br class="desktop-break" />
          sites, landing pages e sistemas que fazem sentido<br class="desktop-break" />
          para você — e para quem chega até você.
        </p>
        <div class="hero-actions">
          <NuxtLink to="/#contato" class="button button-dark"
            >Vamos falar do seu projeto <AppIcon /></NuxtLink
          ><a href="#projetos" class="text-link">Conheça meu trabalho <AppIcon name="down" /></a>
        </div>
        <div class="hero-signature">
          <span class="signature-line" /> Olá, sou o {{ profile.firstName }}. Seu parceiro no
          digital.
        </div>
      </div>
      <div class="hero-art" aria-label="Estratégia, código e cuidado em cada projeto">
        <div class="art-top"><span>DA IDEIA AO MUNDO.</span><span>↗</span></div>
        <div class="art-center">
          <span class="art-asterisk" aria-hidden="true">✳</span
          ><span class="orbit-label orbit-label-one">&lt; boas ideias /&gt;</span
          ><span class="orbit-label orbit-label-two">feito para você ↗</span>
        </div>
        <div class="art-bottom">
          <span>Estratégia. Código.<br /><b>Cuidado em cada detalhe.</b></span
          ><span class="art-index">01—∞</span>
        </div>
      </div>
      <div class="hero-bottom">
        <span>DESIGN COM PROPÓSITO. CÓDIGO COM CUIDADO.</span
        ><a href="#projetos">EXPLORE O PORTFÓLIO <AppIcon name="down" /></a>
      </div>
    </section>

    <section id="projetos" class="section projects-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="eyebrow">01 / TRABALHOS SELECIONADOS</span>
            <h2>Do código para<br />a vida real<span class="green-period">.</span></h2>
          </div>
          <p>Projetos com contexto, propósito<br />e problemas reais para resolver.</p>
        </div>
        <article v-for="(project, index) in projects" :key="project.slug" class="project-card">
          <NuxtLink
            :to="`/projetos/${project.slug}`"
            class="project-image-link"
            :aria-label="`Conhecer o projeto ${project.name}`"
            ><ProjectVisual :project="project" /><span class="project-open"><AppIcon /></span
          ></NuxtLink>
          <div class="project-info">
            <div>
              <span class="eyebrow project-category"
                >{{ String(index + 1).padStart(2, '0') }} / {{ project.category }}</span
              >
              <h3>
                <NuxtLink :to="`/projetos/${project.slug}`"
                  >{{ project.name }} <span>— {{ project.subtitle }}</span></NuxtLink
                >
              </h3>
              <p>{{ project.description }}</p>
              <div class="tags">
                <span v-for="tech in project.technologies" :key="tech">{{ tech }}</span>
              </div>
            </div>
            <NuxtLink :to="`/projetos/${project.slug}`" class="text-link project-details"
              >Conhecer projeto <AppIcon
            /></NuxtLink>
          </div>
        </article>
        <div v-if="projects.length === 0" class="empty-projects">
          <div class="empty-art" aria-hidden="true">
            <div class="empty-browser">
              <div class="empty-browser-top"><i /><i /><i /></div>
              <div class="empty-browser-content">
                <span>UM NOVO COMEÇO.</span><b>Boas ideias.<br />Novas histórias.</b>
                <div />
              </div>
              <span class="empty-browser-badge">próximo projeto <AppIcon /></span>
            </div>
          </div>
          <div class="empty-copy">
            <span class="eyebrow">PORTFÓLIO EM CONSTRUÇÃO</span>
            <h3>Espaço reservado<br />para o que vem aí.</h3>
            <p>
              Os projetos ainda estão sendo preparados para apresentação. Em breve, este espaço vai
              contar cada história em detalhes.
            </p>
            <NuxtLink to="/#contato" class="text-link"
              >Sua ideia pode ser o próximo passo <AppIcon
            /></NuxtLink>
          </div>
        </div>
        <p v-if="projects.length === 0" class="empty-footnote">
          Nenhum projeto publicado por enquanto. Novidades a caminho.
        </p>
        <a
          v-if="links.github"
          :href="links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="github-note"
          >Quer ir além da interface? Explore meu código no GitHub <AppIcon
        /></a>
      </div>
    </section>

    <section id="servicos" class="section services-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="eyebrow">02 / O QUE POSSO CRIAR PARA VOCÊ</span>
            <h2>O digital certo para<br />o seu momento<span class="green-period">.</span></h2>
          </div>
          <p>Do primeiro site à ferramenta que<br />vai simplificar sua rotina.</p>
        </div>
        <div class="services-grid">
          <article v-for="service in services" :key="service.number" class="service-card">
            <div class="service-top">
              <AppIcon :name="service.icon" /><span>{{ service.number }}</span>
            </div>
            <h3>{{ service.name }}</h3>
            <p>{{ service.description }}</p>
            <div class="service-tags">
              <span v-for="tag in service.tags" :key="tag">{{ tag }}</span>
            </div>
            <NuxtLink
              to="/#contato"
              :aria-label="`Conversar sobre ${service.name.toLowerCase()}`"
              class="service-link"
              >Vamos conversar <AppIcon
            /></NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <section id="sobre" class="section about-section container">
      <div class="about-intro">
        <span class="eyebrow">03 / QUEM ESTÁ DO OUTRO LADO</span>
        <h2>
          Prazer, Gabriel<span class="green-period">.</span><br /><span class="muted-heading"
            >Gosto de transformar<br />ideias em algo útil.</span
          >
        </h2>
        <p>
          Sou desenvolvedor web e estou construindo minha jornada como freelancer. Meu foco é
          simples: entender o que você precisa e criar uma solução que faça sentido para o seu
          negócio.
        </p>
        <p>
          Acredito em conversa clara, decisões com propósito e cuidado do primeiro rascunho à
          publicação.
        </p>
        <a
          v-if="links.github"
          :href="links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
          >Um pouco mais do meu código <AppIcon
        /></a>
      </div>
      <div class="about-note">
        <span class="note-label">UM JEITO PRÓPRIO DE FAZER</span
        ><span class="note-asterisk" aria-hidden="true">✳</span>
        <blockquote>
          Um bom projeto<br />começa ouvindo.<br /><span>E cresce junto.</span>
        </blockquote>
        <div class="note-footer">
          <span>TECNOLOGIA COM<br />UM LADO HUMANO.</span><AppIcon name="plus" />
        </div>
      </div>
    </section>

    <section class="section process-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="eyebrow">04 / DO PRIMEIRO OLÁ À PUBLICAÇÃO</span>
            <h2>Sem complicar<br />o que pode ser claro<span class="green-period">.</span></h2>
          </div>
          <p>Você sabe o que está acontecendo.<br />Em cada etapa do caminho.</p>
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
