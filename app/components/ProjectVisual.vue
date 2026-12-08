<script setup lang="ts">
import type { Project } from '~/data/portfolio'
defineProps<{ project: Project }>()
</script>

<template>
  <div class="project-visual">
    <img
      v-if="project.image"
      :src="project.image"
      :alt="project.imageAlt || project.name"
      loading="lazy"
      width="1120"
      height="740"
    />
    <div v-else class="generic-project-visual" aria-hidden="true">
      <AppIcon name="window" /><span>{{ project.name }}</span>
    </div>
  </div>
</template>
