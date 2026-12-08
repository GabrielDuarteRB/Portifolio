<script setup lang="ts">
const modes = [
  {
    label: 'Site',
    title: 'Seu negócio, bem apresentado.',
    detail: 'Um endereço com a sua identidade.',
    kind: 'site',
  },
  {
    label: 'Landing page',
    title: 'Uma oferta. Um próximo passo.',
    detail: 'Clareza para quem chega até você.',
    kind: 'landing',
  },
  {
    label: 'Sistema',
    title: 'Tudo no seu devido lugar.',
    detail: 'Uma rotina mais simples de acompanhar.',
    kind: 'system',
  },
]
const selected = ref(0)
const current = computed(() => modes[selected.value]!)
</script>

<template>
  <div class="service-canvas">
    <div class="canvas-caption">
      <span>Uma ideia, muitas possibilidades.</span><span class="canvas-dot" />
    </div>
    <div class="canvas-browser">
      <div class="browser-toolbar" aria-hidden="true">
        <span class="browser-dots"><i /><i /><i /></span
        ><span class="browser-address">sua-ideia.web</span><AppIcon name="plus" />
      </div>
      <Transition name="preview-swap" mode="out-in">
        <div
          :key="current.kind"
          :class="['browser-preview', `preview-${current.kind}`]"
          aria-live="polite"
          aria-atomic="true"
        >
          <div class="preview-mini-nav" aria-hidden="true">
            <span class="mini-brand">sua marca<span /></span
            ><span class="mini-menu"><i /><i /><i /></span>
          </div>
          <div class="preview-content">
            <span class="preview-symbol" aria-hidden="true"
              ><AppIcon
                :name="
                  current.kind === 'system'
                    ? 'grid'
                    : current.kind === 'landing'
                      ? 'cursor'
                      : 'window'
                "
            /></span>
            <h2>{{ current.title }}</h2>
            <p>{{ current.detail }}</p>
            <div v-if="current.kind === 'system'" class="preview-board" aria-hidden="true">
              <div><i /><i /><i /></div>
              <div><i /><i /></div>
              <div><i /></div>
            </div>
            <div v-else-if="current.kind === 'landing'" class="preview-landing" aria-hidden="true">
              <span>Conheça a ideia</span>
              <div><i /><i /><i /></div>
            </div>
            <div v-else class="preview-site" aria-hidden="true">
              <div />
              <div />
              <div />
            </div>
          </div>
          <div class="preview-footer" aria-hidden="true">
            <span>Feito para o seu negócio.</span><span>↗</span>
          </div>
        </div>
      </Transition>
    </div>
    <div class="canvas-controls" role="group" aria-label="Explore os tipos de projeto">
      <button
        v-for="(mode, index) in modes"
        :key="mode.kind"
        type="button"
        :aria-pressed="selected === index"
        @click="selected = index"
      >
        {{ mode.label }}
      </button>
    </div>
    <p class="canvas-hint">Explore os formatos. A composição é ilustrativa.</p>
  </div>
</template>
