<script setup lang="ts">
import { projects } from '~/data/portfolio'
</script>

<template>
  <div class="project-list">
    <article v-for="project in projects" :key="project.slug" class="project-card">
      <NuxtLink
        :to="`/projetos/${project.slug}`"
        class="project-image-link"
        :aria-label="`Conhecer o projeto ${project.name}`"
      >
        <ProjectVisual :project="project" /><span class="project-open"><AppIcon /></span>
      </NuxtLink>
      <div class="project-info">
        <div>
          <span class="project-category">{{ project.category }}</span>
          <h2>
            <NuxtLink :to="`/projetos/${project.slug}`">{{ project.name }}</NuxtLink>
          </h2>
          <p>{{ project.description }}</p>
          <div class="tags">
            <span v-for="tech in project.technologies" :key="tech">{{ tech }}</span>
          </div>
        </div>
        <NuxtLink :to="`/projetos/${project.slug}`" class="text-link"
          >Conhecer projeto <AppIcon
        /></NuxtLink>
      </div>
    </article>
    <div v-if="projects.length === 0" class="empty-projects">
      <div class="empty-illustration" aria-hidden="true">
        <div class="empty-stack empty-stack-back" />
        <div class="empty-stack empty-stack-front">
          <AppIcon name="window" /><span>Um novo projeto<br />começa por uma ideia.</span>
          <div class="sketch-lines"><i /><i /><i /></div>
        </div>
        <span class="empty-sticker">Em preparação</span>
      </div>
      <div class="empty-copy">
        <span class="small-label">Portfólio em construção</span>
        <h2>As próximas histórias<br />vão morar aqui.</h2>
        <p>
          Ainda não há projetos publicados. Este espaço está reservado para apresentar o contexto, o
          processo e os detalhes de cada trabalho.
        </p>
        <NuxtLink to="/servicos" class="button button-primary">Conheça o que posso criar</NuxtLink>
      </div>
    </div>
  </div>
</template>
