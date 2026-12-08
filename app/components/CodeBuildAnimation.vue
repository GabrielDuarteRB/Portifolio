<script setup lang="ts">
const lines = [
  [
    { text: 'const ', kind: 'keyword' },
    { text: 'projeto = criar({', kind: 'plain' },
  ],
  [
    { text: '  ideia: ', kind: 'plain' },
    { text: '"a sua",', kind: 'string' },
  ],
  [
    { text: '  design: ', kind: 'plain' },
    { text: '"com propósito",', kind: 'string' },
  ],
  [
    { text: '  código: ', kind: 'plain' },
    { text: '"feito por mim"', kind: 'string' },
  ],
  [{ text: '})', kind: 'plain' }],
  [
    { text: 'renderizar', kind: 'function' },
    { text: '(projeto)', kind: 'plain' },
  ],
]
</script>

<template>
  <figure
    class="build-scene"
    role="img"
    aria-label="Ilustração animada: código é escrito, a construção termina e uma interface ganha forma."
  >
    <div class="build-editor" aria-hidden="true">
      <div class="build-title">
        <span class="build-symbol">&lt;/&gt;</span><span>próximo projeto</span
        ><span class="build-file-status">salvo</span>
      </div>
      <div class="build-code">
        <span class="build-comment">// Da sua ideia para a tela.</span>
        <div
          v-for="(tokens, index) in lines"
          :key="index"
          class="build-line"
          :style="{
            '--line-delay': `${0.3 + index * 0.48}s`,
            '--characters': tokens.reduce((total, token) => total + token.text.length, 0),
          }"
        >
          <span class="build-line-number">{{ index + 1 }}</span>
          <code class="build-typing"
            ><span
              v-for="(token, tokenIndex) in tokens"
              :key="tokenIndex"
              :class="`build-${token.kind}`"
              >{{ token.text }}</span
            ></code
          >
        </div>
      </div>
      <div class="build-terminal">
        <span class="build-terminal-prompt">&gt; construir interface</span
        ><span class="build-terminal-result"><AppIcon name="check" />interface pronta</span
        ><span class="build-progress" />
      </div>
    </div>
    <div class="build-connector" aria-hidden="true"><span /><AppIcon name="down" /><span /></div>
    <div class="built-interface" aria-hidden="true">
      <div class="built-header">
        <span class="built-brand">sua marca<span /></span
        ><span class="built-nav"><i /><i /><i /></span>
      </div>
      <div class="built-content">
        <span class="built-caption">Feito para o seu negócio</span
        ><strong>Sua ideia,<br />no ar.</strong>
        <p>Identidade, clareza e código<br />no mesmo lugar.</p>
        <span class="built-action">Vamos começar <AppIcon /></span>
      </div>
      <div class="built-code-mark">{ }</div>
    </div>
    <figcaption>Ideia. Código. Interface.</figcaption>
  </figure>
</template>

<style scoped>
.build-scene {
  align-self: center;
  position: relative;
  min-width: 0;
  margin: 0;
  padding-top: 8px;
}
.build-editor {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 9px;
  overflow: hidden;
}
.build-title {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 18px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font: 11px var(--mono);
}
.build-symbol {
  color: var(--cyan);
}
.build-file-status {
  margin-left: auto;
  font-size: 9px;
}
.build-file-status::before {
  content: '';
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 6px;
  border-radius: 50%;
  background: var(--cyan);
}
.build-code {
  padding: 19px 17px 19px 11px;
  font: 11px/2.1 var(--mono);
}
.build-comment {
  color: var(--muted);
  display: block;
  margin: 0 0 9px 29px;
  font-size: 10px;
}
.build-line {
  display: flex;
  align-items: center;
  min-height: 23px;
}
.build-line-number {
  flex: 0 0 28px;
  color: #8198aa;
  text-align: center;
  font-size: 9px;
  user-select: none;
}
.build-typing {
  display: inline-block;
  position: relative;
  font: inherit;
  white-space: pre;
  animation: type-code 0.43s var(--line-delay) steps(var(--characters), end) both;
}
.build-typing::after {
  content: '';
  position: absolute;
  right: -3px;
  top: 3px;
  width: 1px;
  height: 16px;
  background: var(--cyan);
  opacity: 0;
  animation: type-cursor 0.43s var(--line-delay) step-end;
}
.build-keyword {
  color: #afcadf;
}
.build-string {
  color: var(--cyan);
}
.build-function {
  color: #e0cc9d;
}
.build-plain {
  color: var(--ink);
}
.build-terminal {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 14px 17px;
  border-top: 1px solid var(--line);
  background: var(--paper);
  font: 9px var(--mono);
  color: var(--muted);
}
.build-terminal-prompt {
  animation: build-stage 0.2s 3.1s both;
}
.build-terminal-result {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--cyan);
  animation: build-stage 0.2s 3.65s both;
}
.build-terminal-result svg {
  width: 13px;
  height: 13px;
}
.build-progress {
  position: absolute;
  height: 2px;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--cyan);
  transform-origin: left;
  animation: build-progress 0.55s 3.1s both;
}
.build-connector {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 9px;
  padding: 8px 24px;
  color: var(--cyan);
  animation: build-stage 0.25s 3.7s both;
}
.build-connector > span {
  width: 3px;
  height: 3px;
  background: var(--line);
  border-radius: 50%;
}
.build-connector > svg {
  width: 15px;
  height: 15px;
}
.built-interface {
  position: relative;
  overflow: hidden;
  width: 87%;
  margin-left: auto;
  border: 1px solid #5b7c86;
  border-radius: 7px;
  background: #dfebe9;
  color: #172f3b;
  animation: assemble-shell 0.35s 3.8s both;
}
.built-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 17px;
  border-bottom: 1px solid #b6ccc9;
  animation: build-stage 0.25s 3.95s both;
}
.built-brand {
  display: inline-flex;
  align-items: baseline;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: -0.4px;
}
.built-brand > span {
  width: 4px;
  height: 4px;
  margin-left: 2px;
  background: #34756d;
  border-radius: 50%;
}
.built-nav {
  display: flex;
  gap: 5px;
}
.built-nav > i {
  display: block;
  width: 13px;
  height: 2px;
  background: #859e9b;
}
.built-content {
  position: relative;
  z-index: 1;
  padding: 19px 22px 22px;
}
.built-caption {
  display: block;
  font-size: 8px;
  margin-bottom: 11px;
  color: #415e65;
  animation: build-stage 0.25s 4.05s both;
}
.built-content > strong {
  display: block;
  font-size: 33px;
  line-height: 1.05;
  font-weight: 750;
  letter-spacing: -1.5px;
  animation: assemble-copy 0.3s 4.1s both;
}
.built-content > p {
  color: #415e65;
  font-size: 9px;
  line-height: 1.6;
  margin-top: 11px;
  animation: build-stage 0.25s 4.2s both;
}
.built-action {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 8px;
  font-weight: 700;
  padding: 9px 11px;
  margin-top: 14px;
  color: #eef6f4;
  background: #234d52;
  border-radius: 3px;
  animation: assemble-copy 0.3s 4.3s both;
}
.built-action > svg {
  width: 11px;
  height: 11px;
}
.built-code-mark {
  position: absolute;
  right: 19px;
  bottom: 43px;
  font: 64px/1 var(--mono);
  color: #afc8c4;
  transform: rotate(-8deg);
  animation: build-stage 0.25s 4.25s both;
}
.build-scene > figcaption {
  text-align: right;
  font: 9px var(--mono);
  color: var(--muted);
  margin-top: 14px;
}
@keyframes type-code {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 -5px 0 0);
  }
}
@keyframes type-cursor {
  0%,
  100% {
    opacity: 1;
  }
}
@keyframes build-stage {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes build-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
@keyframes assemble-shell {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
  }
  to {
    opacity: 1;
    clip-path: inset(0);
  }
}
@keyframes assemble-copy {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (min-width: 1101px) {
  .build-code {
    font-size: 12px;
    padding-block: 22px;
  }
}
@media (min-width: 651px) and (max-width: 850px) {
  .build-code {
    font-size: 9px;
    padding-inline: 6px;
  }
  .build-comment {
    font-size: 8px;
  }
  .build-terminal {
    flex-wrap: wrap;
    padding-inline: 12px;
  }
  .built-content {
    padding-inline: 16px;
  }
  .built-code-mark {
    right: 10px;
    font-size: 48px;
  }
}
@media (max-width: 650px) {
  .build-scene {
    max-width: 450px;
    width: 100%;
  }
  .build-code {
    font-size: clamp(10px, 2.8vw, 12px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .build-scene *,
  .build-scene *::before,
  .build-scene *::after {
    animation: none !important;
  }
  .build-typing::after {
    display: none;
  }
}
</style>
