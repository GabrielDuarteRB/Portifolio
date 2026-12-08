<script setup lang="ts">
usePageSeo(
  'Projetos | Gabriel Bastos',
  'Conheça os projetos e os detalhes do processo de desenvolvimento de Gabriel Bastos. Novos trabalhos serão publicados em breve.',
  '/projetos',
)
</script>

<template>
  <main id="conteudo" class="projects-page" tabindex="-1">
    <section class="page-heading container">
      <span class="small-label">Projetos</span>
      <h1>Do código<br />para a vida real.</h1>
      <p>
        Um espaço para mostrar o que foi criado, o problema que precisava ser resolvido e as
        escolhas ao longo do caminho.
      </p>
    </section>
    <section class="container projects-content" aria-label="Portfólio de projetos">
      <ProjectList />
    </section>
    <ContactSection />
  </main>
</template>
