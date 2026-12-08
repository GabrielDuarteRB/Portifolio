<script setup lang="ts">
import { projects } from '~/data/portfolio'
const route = useRoute()
const project = projects.find((item) => item.slug === route.params.slug)
if (!project) throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado' })
const config = useRuntimeConfig()
useSeoMeta({
  title: `${project.name} — Projeto | Gabriel Bastos`,
  description: project.description,
  ogTitle: `${project.name} — ${project.subtitle}`,
  ogDescription: project.description,
  ogType: 'article',
})
useHead(() => ({
  link: config.public.siteUrl
    ? [
        {
          rel: 'canonical',
          href: `${config.public.siteUrl.replace(/\/$/, '')}/projetos/${project.slug}`,
        },
      ]
    : [],
}))
</script>

<template>
  <main v-if="project" id="conteudo">
    <section class="case-hero container">
      <NuxtLink to="/#projetos" class="text-link back-link"
        ><AppIcon name="back" /> Todos os projetos</NuxtLink
      >
      <div class="case-heading">
        <div>
          <span class="eyebrow">PROJETO / {{ project.category }}</span>
          <h1>{{ project.name }}<span class="green-period">.</span></h1>
        </div>
        <p>{{ project.subtitle }}</p>
      </div>
      <div class="case-tags">
        <div class="tags">
          <span v-for="technology in project.technologies" :key="technology">{{ technology }}</span>
        </div>
        <a :href="project.repository" target="_blank" rel="noopener noreferrer" class="text-link"
          >Ver código no GitHub <AppIcon
        /></a>
      </div>
      <ProjectVisual :project="project" />
    </section>
    <section class="case-body container">
      <div>
        <span class="eyebrow">CONTEXTO</span>
        <h2>Uma necessidade real.<br />Uma solução digital.</h2>
        <p class="case-lead">{{ project.description }}</p>
        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="button button-dark"
          >Visitar projeto <AppIcon
        /></a>
      </div>
      <div class="case-story">
        <article>
          <h3>O desafio</h3>
          <p>{{ project.challenge }}</p>
        </article>
        <article>
          <h3>A solução</h3>
          <p>{{ project.approach }}</p>
        </article>
        <article>
          <h3>O que o sistema reúne</h3>
          <ul>
            <li v-for="capability in project.capabilities" :key="capability">
              <AppIcon name="check" />{{ capability }}
            </li>
          </ul>
        </article>
        <p class="case-credit">
          Detalhes baseados no repositório do projeto. A apresentação visual é ilustrativa e não
          contém dados de operação.
        </p>
      </div>
    </section>
    <ContactSection />
  </main>
</template>
