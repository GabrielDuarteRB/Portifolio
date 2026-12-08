<script setup lang="ts">
import { contactLinks, projectBriefUrl, projectTypes } from '~/utils/contact'
const config = useRuntimeConfig()
const name = ref('')
const service = ref('')
const message = ref('')
const timeline = ref('')
const error = ref('')
const hydrated = ref(false)
onMounted(() => {
  hydrated.value = true
})
const nameInput = ref<HTMLInputElement | null>(null)
const messageInput = ref<HTMLTextAreaElement | null>(null)
const available = computed(() => Boolean(contactLinks(config.public).whatsapp))

function openWhatsApp() {
  error.value = ''
  if (name.value.trim().length < 2) {
    error.value = 'Informe seu nome com pelo menos duas letras.'
    nameInput.value?.focus()
    return
  }
  if (message.value.trim().length < 10) {
    error.value = 'Conte um pouco mais sobre sua ideia, com pelo menos 10 caracteres.'
    messageInput.value?.focus()
    return
  }
  const destination = projectBriefUrl(config.public.whatsappNumber, {
    name: name.value,
    service: service.value,
    message: message.value,
    timeline: timeline.value,
  })
  if (!destination) {
    error.value =
      'Não foi possível preparar a mensagem. Confira os campos ou use os canais ao lado.'
    return
  }
  window.location.assign(destination)
}
</script>

<template>
  <form class="brief-form" aria-labelledby="brief-form-title" @submit.prevent="openWhatsApp">
    <div class="form-heading">
      <span class="small-label">Seu próximo projeto</span>
      <h2 id="brief-form-title">Me conta o que você tem em mente.</h2>
      <p>Preencha o essencial. Eu te ajudo a organizar o resto.</p>
    </div>
    <div class="form-field">
      <label for="brief-name">Seu nome <span>(obrigatório)</span></label
      ><input
        id="brief-name"
        ref="nameInput"
        v-model="name"
        name="name"
        type="text"
        autocomplete="name"
        required
        minlength="2"
        maxlength="80"
        placeholder="Como posso te chamar?"
      />
    </div>
    <div class="form-field">
      <label for="brief-service">O que você quer criar? <span>(obrigatório)</span></label
      ><select id="brief-service" v-model="service" name="service" required>
        <option disabled value="">Selecione uma opção</option>
        <option v-for="type in projectTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </div>
    <div class="form-field">
      <label for="brief-message">Sua ideia <span>(obrigatório)</span></label
      ><textarea
        id="brief-message"
        ref="messageInput"
        v-model="message"
        name="message"
        rows="5"
        required
        minlength="10"
        maxlength="1800"
        placeholder="O que seu negócio faz e como esse projeto pode ajudar?"
        aria-describedby="brief-message-help"
      /><small id="brief-message-help"
        >Pode ser um resumo. Os detalhes a gente conversa depois.</small
      >
    </div>
    <div class="form-field">
      <label for="brief-timeline">Tem algum prazo em mente? <span>(opcional)</span></label
      ><input
        id="brief-timeline"
        v-model="timeline"
        name="timeline"
        type="text"
        maxlength="100"
        placeholder="Ex.: no próximo mês ou ainda não defini"
      />
    </div>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <button
      type="submit"
      class="button button-primary form-submit"
      :disabled="!available || !hydrated"
    >
      Continuar no WhatsApp <AppIcon />
    </button>
    <p class="form-disclosure">
      A mensagem abre pronta no WhatsApp. Você revisa e decide quando enviar. Nada é enviado ou
      armazenado pelo site.
    </p>
    <p v-if="!available" class="form-error" role="status">
      O WhatsApp está indisponível no momento. Use outro canal de contato.
    </p>
    <noscript
      ><p class="form-disclosure">
        Ative o JavaScript para preparar a mensagem ou abra o WhatsApp pelo contato ao lado.
      </p></noscript
    >
  </form>
</template>
