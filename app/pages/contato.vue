<script setup lang="ts">
usePageSeo(
  'Contato | Gabriel Bastos',
  'Conte sua ideia para Gabriel Bastos. Canais de contato para conversar sobre sites, landing pages e sistemas web.',
  '/contato',
)
</script>

<template>
  <main id="conteudo" class="contact-page container" tabindex="-1">
    <section class="page-heading">
      <span class="small-label">Contato</span>
      <h1>Toda boa ideia<br />merece uma<br />boa conversa.</h1>
      <p>
        Pode ser um projeto definido ou só um começo. Fale comigo pelo WhatsApp ou preencha o
        formulário para levar sua ideia para a nossa conversa.
      </p>
      <div class="contact-prompt">
        <AppIcon name="mail" />
        <div>
          <h2>Por onde começar?</h2>
          <p>
            Me conte o que você faz, o que quer criar e o que espera resolver. O resto a gente
            organiza juntos.
          </p>
        </div>
      </div>
      <ContactChannels />
      <div class="contact-expectation">
        <span class="status-dot" />
        <p>Contato direto com quem vai desenvolver seu projeto.</p>
      </div>
    </section>
    <section class="contact-panel" aria-label="Prepare sua mensagem">
      <WhatsAppForm />
    </section>
  </main>
</template>
