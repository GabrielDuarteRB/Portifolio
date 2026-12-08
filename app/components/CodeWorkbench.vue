<script setup lang="ts">
const examples = [
  {
    label: 'Site',
    file: 'site.vue',
    component: 'Site',
    title: 'Sua próxima grande ideia começa aqui.',
    detail: 'Uma presença digital com a identidade do seu negócio.',
    action: 'Conhecer a marca',
    kind: 'site',
  },
  {
    label: 'Landing page',
    file: 'landing.vue',
    component: 'LandingPage',
    title: 'Uma oferta que merece ser vista.',
    detail: 'Uma mensagem clara. Um caminho para o próximo passo.',
    action: 'Quero conhecer',
    kind: 'landing',
  },
  {
    label: 'Sistema',
    file: 'sistema.vue',
    component: 'SistemaWeb',
    title: 'Seu dia, mais organizado.',
    detail: 'Informações no lugar certo para a rotina fluir.',
    action: 'Visão geral',
    kind: 'system',
  },
]
const accents = [
  { name: 'Violeta', value: '#7053c8' },
  { name: 'Oceano', value: '#147c79' },
  { name: 'Terracota', value: '#a64930' },
]
const selected = ref(0)
const brand = ref('Sua marca')
const accent = ref(0)
const busy = ref(false)
const applied = ref(false)
const live = ref({ template: 0, brand: 'Sua marca', accent: 0 })
const example = computed(() => examples[selected.value]!)
const liveExample = computed(() => examples[live.value.template]!)
const brandName = computed(() => brand.value.trim() || 'Sua marca')
const dirty = computed(
  () =>
    selected.value !== live.value.template ||
    brandName.value !== live.value.brand ||
    accent.value !== live.value.accent,
)
const source = computed(() => [
  [{ kind: 'comment', text: '// Uma ideia ganha forma.' }],
  [
    { kind: 'keyword', text: 'const ' },
    { kind: 'variable', text: 'projeto ' },
    { kind: 'plain', text: '= {' },
  ],
  [
    { kind: 'plain', text: '  marca: ' },
    { kind: 'string', text: JSON.stringify(brandName.value) },
    { kind: 'plain', text: ',' },
  ],
  [
    { kind: 'plain', text: '  formato: ' },
    { kind: 'string', text: JSON.stringify(example.value.label) },
    { kind: 'plain', text: ',' },
  ],
  [
    { kind: 'plain', text: '  cor: ' },
    { kind: 'string', text: JSON.stringify(accents[accent.value]!.value) },
    { kind: 'plain', text: ',' },
  ],
  [
    { kind: 'plain', text: '  responsivo: ' },
    { kind: 'keyword', text: 'true' },
    { kind: 'plain', text: ',' },
  ],
  [{ kind: 'plain', text: '}' }],
  [{ kind: 'plain', text: '' }],
  [{ kind: 'tag', text: '<template>' }],
  [
    { kind: 'plain', text: '  ' },
    { kind: 'tag', text: `<${example.value.component}` },
  ],
  [
    { kind: 'plain', text: '    ' },
    { kind: 'attribute', text: 'v-bind' },
    { kind: 'plain', text: '=' },
    { kind: 'string', text: '"projeto"' },
  ],
  [
    { kind: 'plain', text: '  ' },
    { kind: 'tag', text: '/>' },
  ],
  [{ kind: 'tag', text: '</template>' }],
])
let previewTimer: ReturnType<typeof setTimeout> | undefined
function applyPreview() {
  if (busy.value) return
  const next = { template: selected.value, brand: brandName.value, accent: accent.value }
  busy.value = true
  previewTimer = setTimeout(() => {
    live.value = next
    busy.value = false
    applied.value = true
  }, 650)
}
onBeforeUnmount(() => clearTimeout(previewTimer))
</script>

<template>
  <section id="playground" class="workbench container" aria-labelledby="workbench-title">
    <div class="workbench-heading">
      <div>
        <span class="code-comment">// menos promessa, mais prática</span>
        <h2 id="workbench-title">Mude a ideia. Veja acontecer.</h2>
      </div>
      <p>
        Escolha um formato, dê um nome e aplique.<br />O código de exemplo acompanha a sua escolha.
      </p>
    </div>
    <div class="workbench-window">
      <div class="workbench-titlebar">
        <div class="window-lights" aria-hidden="true"><i /><i /><i /></div>
        <span>gabriel / playground</span><span class="workbench-local"><span />prévia local</span>
      </div>
      <div class="workbench-toolbar">
        <div class="workbench-tabs" role="group" aria-label="Formato do projeto">
          <button
            v-for="(item, index) in examples"
            :key="item.kind"
            type="button"
            :aria-pressed="selected === index"
            :disabled="busy"
            @click="selected = index"
          >
            <span aria-hidden="true">{{ index === 2 ? '{}' : '<>' }}</span>{{ item.label }}
          </button>
        </div>
        <button type="button" class="run-button" :disabled="busy" @click="applyPreview">
          <span aria-hidden="true">{{ busy ? '◌' : '▶' }}</span>{{
            busy ? 'Aplicando…' : 'Aplicar na prévia'
          }}
        </button>
      </div>
      <div class="workbench-options">
        <label for="playground-brand"
          >Nome da marca<input
            id="playground-brand"
            v-model="brand"
            type="text"
            maxlength="32"
            autocomplete="off"
            spellcheck="false"
            :disabled="busy"
        /></label>
        <div class="accent-picker" role="group" aria-label="Cor da prévia">
          <span>Cor</span
          ><button
            v-for="(color, index) in accents"
            :key="color.name"
            type="button"
            :aria-label="color.name"
            :aria-pressed="accent === index"
            :style="{ '--swatch': color.value }"
            :disabled="busy"
            @click="accent = index"
          >
            <AppIcon v-if="accent === index" name="check" />
          </button>
        </div>
      </div>
      <div class="workbench-panes">
        <div class="source-pane">
          <div class="pane-heading">
            <span><span class="vue-file" aria-hidden="true">V</span> {{ example.file }}</span
            ><span>exemplo ilustrativo</span>
          </div>
          <div
            class="source-code"
            tabindex="0"
            role="region"
            aria-label="Código de exemplo da configuração"
          >
            <div v-for="(line, index) in source" :key="index" class="source-line">
              <span class="line-number" aria-hidden="true">{{ index + 1 }}</span><code
                ><span
                  v-for="(token, tokenIndex) in line"
                  :key="tokenIndex"
                  :class="`syntax-${token.kind}`"
                  >{{ token.text }}</span
                ></code
              >
            </div>
          </div>
          <div class="editor-footnote">
            <span class="source-caret" aria-hidden="true">▎</span> Sua ideia, escrita com cuidado.
          </div>
        </div>
        <div class="result-pane" :aria-busy="busy">
          <div class="pane-heading">
            <span><AppIcon name="window" /> Resultado</span
            ><span>{{
              busy ? 'Atualizando' : dirty ? 'Alterações pendentes' : 'Sincronizado'
            }}</span>
          </div>
          <div class="result-surface">
            <Transition name="output" mode="out-in"
              ><div
                :key="`${live.template}-${live.brand}-${live.accent}`"
                class="rendered-site"
                :class="`rendered-${liveExample.kind}`"
                :style="{ '--preview-accent': accents[live.accent]!.value }"
              >
                <div class="rendered-header">
                  <span class="rendered-brand">{{ live.brand }}<i /></span
                  ><span class="rendered-menu" aria-hidden="true"><i /><i /></span>
                </div>
                <div class="rendered-main">
                  <span class="rendered-kicker">{{
                    liveExample.kind === 'system'
                      ? 'Seu espaço de trabalho'
                      : 'Feito para o seu próximo passo'
                  }}</span>
                  <h3>{{ liveExample.title }}</h3>
                  <p>{{ liveExample.detail }}</p>
                  <span class="rendered-cta"
                    >{{ liveExample.action }} <span aria-hidden="true">↗</span></span
                  >
                  <div
                    v-if="liveExample.kind === 'site'"
                    class="rendered-shapes"
                    aria-hidden="true"
                  >
                    <div />
                    <div />
                    <div />
                  </div>
                  <div
                    v-else-if="liveExample.kind === 'landing'"
                    class="rendered-offer"
                    aria-hidden="true"
                  >
                    <span>Uma ideia.<br />Novas possibilidades.</span><span>↗</span>
                  </div>
                  <div v-else class="rendered-board" aria-hidden="true">
                    <div><span>A fazer</span><i /><i /></div>
                    <div><span>Em curso</span><i /></div>
                    <div><span>Concluído</span><i /><i /></div>
                  </div>
                </div>
                <div class="rendered-bottom">
                  <span>{{ live.brand }}</span><span>Feito para funcionar.</span>
                </div>
              </div></Transition
            >
          </div>
        </div>
      </div>
      <div class="workbench-status" role="status" aria-live="polite">
        <span
          ><span :class="['status-indicator', { 'is-building': busy }]" />{{
            busy
              ? 'Aplicando sua configuração…'
              : dirty
                ? 'Tudo pronto. Aplique para atualizar o resultado.'
                : applied
                  ? 'Pronto. A sua configuração já está na prévia.'
                  : 'Pronto para a sua ideia.'
          }}</span
        ><span>Vue + TypeScript</span>
      </div>
    </div>
    <p class="playground-disclaimer">
      Demonstração interativa, não um projeto de cliente. Tudo acontece no seu navegador, sem enviar
      dados.
    </p>
  </section>
</template>
