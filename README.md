# Gabriel Bastos · Portfólio

Portfólio em **Nuxt 4 + Vue + TypeScript**, inteiramente em pt-BR. Visual responsivo, fontes locais e geração de HTML estático para publicar no Render sem manter um servidor Node em produção.

## Rodar na sua máquina

Requisito: **Node.js 24 LTS**. A versão usada está em `.node-version`.

1. Extraia o arquivo ZIP e abra a pasta `portfolio` no seu editor.
2. No terminal dessa pasta:

```sh
npm ci
npm run dev
```

Abra **http://localhost:3000**. Encerre com `Ctrl+C`.

Se você usa nvm, selecione a versão com `nvm install "$(cat .node-version)"` e `nvm use "$(cat .node-version)"`. No Windows, instale a versão correspondente pelo [site oficial do Node.js](https://nodejs.org/en/download).

## O que já vem pronto

- Páginas independentes: início (`/`), projetos (`/projetos`), serviços (`/servicos`), sobre (`/sobre`) e contato (`/contato`).
- Página de projetos com estado vazio intencional, **sem clientes ou resultados inventados**.
- Identidade de desenvolvedor com paleta azul-petróleo, cinza-azulado e verde-água discreto. Fontes locais Manrope e JetBrains Mono, sem nomes de tecnologias na apresentação.
- Abertura com código digitado, terminal de construção e uma interface que ganha forma. Animação única em menos de cinco segundos, sem executar código ou representar um projeto real, com versão estática para movimento reduzido.
- Catálogo tipado para adicionar projetos e gerar páginas individuais automaticamente.
- WhatsApp **(21) 99155-7828** e LinkedIn do Gabriel ativos, sem canal ou link de GitHub.
- Atalho flutuante do WhatsApp no canto inferior direito de todas as páginas, sem passar pelo formulário.
- Formulário que prepara uma mensagem com nome, tipo de projeto, ideia e prazo opcional e abre o WhatsApp para revisar e enviar. Sem e-mail, backend ou armazenamento de envios.
- Menu para telas pequenas, navegação por teclado e suporte a movimento reduzido.
- Metadados SEO, idioma pt-BR, favicon, fontes locais e página 404.
- Testes de contatos, validação de projetos e inspeção do resultado estático.
- GitHub Actions e Blueprint do Render preparados, mas **não ativados**: nenhum repositório ou serviço foi criado.

## Personalizar

### Textos e identidade

- `app/data/portfolio.ts`: nome, serviços, etapas e catálogo de projetos.
- `app/pages/index.vue`: textos e estrutura da página inicial.
- `app/pages/{servicos,sobre,contato}.vue` e `app/pages/projetos/index.vue`: conteúdo de cada página.
- `app/components/WhatsAppForm.vue`: briefing acessível com validação e abertura da mensagem no WhatsApp.
- `app/components/FloatingWhatsApp.vue`: atalho global para a conversa direta.
- `app/components/HeroLaptop.vue`: notebook animado na abertura da página inicial.
- `app/components/CornerBot.vue`: robô que pisca e acena no canto inferior esquerdo.
- `app/utils/contact.ts`: validação dos destinos e composição segura da mensagem.
- `app/assets/css/main.css`: cores, tipografia, espaçamentos e regras responsivas.
- `app/assets/css/developer.css`: paleta profissional, identidade de programação e formulário responsivo.
- `nuxt.config.ts`: título, descrição padrão e configuração pública.

### Contatos

Copie `.env.example` para `.env` e preencha apenas o que quiser publicar:

```dotenv
NUXT_PUBLIC_SITE_URL=https://seu-site.onrender.com
NUXT_PUBLIC_WHATSAPP_NUMBER=5521991557828
NUXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/gabriel-duarte-bastos/
```

WhatsApp e LinkedIn acima são os contatos fornecidos pelo Gabriel e já são os padrões de `nuxt.config.ts` e do Blueprint do Render. WhatsApp usa país + DDD + número. Campos explicitamente vazios desativam o canal e mostram “Em breve”, sem links quebrados. Sem WhatsApp válido, o botão do formulário fica desativado. O formulário exige JavaScript: o visitante revisa a mensagem no WhatsApp e decide quando enviar. Nada é enviado automaticamente nem armazenado pelo site. Sem JavaScript, os links diretos dos canais continuam disponíveis.

As variáveis `NUXT_PUBLIC_*` são públicas. **Não coloque senhas ou tokens nelas.** Como a publicação é estática, mudanças nesses valores precisam de uma nova geração/publicação. Reinicie o servidor local após editar `.env`.

### Adicionar projetos

O catálogo começa vazio, conforme solicitado. Copie o objeto de `examples/project.ts` para o array `projects` em `app/data/portfolio.ts`, substituindo todos os exemplos por dados reais. Para cada objeto:

1. Defina um `slug` único, com letras minúsculas, números e hífens.
2. Preencha descrição, contexto, solução, tecnologias e funcionalidades.
3. Coloque uma captura real em `public/images/` e informe `image: '/images/arquivo.webp'` e um `imageAlt` descritivo. Sem imagem, aparece uma composição neutra com o nome.
4. Informe o repositório e, opcionalmente, `liveUrl`.

O cartão aparece em `/projetos` e a página `/projetos/seu-slug` é pré-renderizada automaticamente quando `npm run generate` segue o link do cartão. Não há necessidade de criar outra página Vue.

O arquivo em `examples/` não é importado pelo site e não publica um projeto fictício.

## Validar e gerar

```sh
npm run check
npm run format:check
npm run generate
npm run test:output
```

O resultado para publicar fica em **`.output/public`**. Para inspecionar a geração localmente:

```sh
npm run preview
```

A prévia serve os arquivos estáticos na porta 3000, sem precisar executar o servidor Nuxt de produção.

`npm run format` formata os arquivos. A suíte de testes usa o runner nativo do Node, sem serviço externo. A CI executa as mesmas verificações e disponibiliza o HTML estático como artefato.

## Publicar no Render quando quiser

Esta entrega é apenas local. Não é necessário criar conta, repositório ou serviço para desenvolver.

Quando decidir publicar:

1. Crie um repositório no GitHub com branch principal **`main`**, envie o projeto e mantenha `package-lock.json` versionado. Não envie `node_modules`, `.nuxt`, `.output` ou `.env`.
2. Aguarde a primeira execução de **CI → Quality and static build** ficar verde na aba Actions do repositório.
3. No [dashboard do Render](https://dashboard.render.com/), selecione **New → Blueprint**, conecte o GitHub e selecione o repositório. O Render lê `render.yaml`.
4. Confira o plano e os valores antes de confirmar. O Blueprint cria um **Static Site**, não um servidor pago. O site não exige banco de dados ou cartão por causa deste código; as condições da sua conta são definidas pelo Render.
5. Em `NUXT_PUBLIC_SITE_URL`, use a URL `https://...onrender.com` atribuída ao site. Se necessário, faça o primeiro deploy sem esse valor e depois preencha e publique novamente. Preencha os contatos nas variáveis públicas quando estiverem prontos.

### Fluxo CI/CD

```text
Pull request → lint + tipos + testes + geração estática + validação da saída
Merge/push em main → mesmas verificações → Render publica após checks verdes
```

O Blueprint usa `autoDeployTrigger: checksPass`: atualizações de `main` só disparam automaticamente após o GitHub reportar os checks aprovados. O primeiro provisionamento pelo Blueprint é uma ação manual: faça-o depois da CI verde. Ative proteção de `main` com o check **Quality and static build** obrigatório se quiser impedir merges com erro. Não existe token de deploy para guardar: a integração GitHub–Render cuida disso.

**Build command:** `npm ci && npm run generate`  
**Publish directory:** `.output/public`

Não adicione rewrite de `/*` para `index.html`: as páginas são pré-renderizadas e URLs inexistentes devem continuar retornando 404. Os arquivos com hash em `/_nuxt/` recebem cache longo pelo Blueprint.

### Referências oficiais

- [Nuxt: publicação estática](https://nuxt.com/docs/4.x/getting-started/deployment#static-hosting)
- [Render: Blueprint](https://render.com/docs/blueprint-spec)
- [Render: deploys automáticos](https://render.com/docs/deploys#automatic-deploys)

## Antes de divulgar

Troque os contatos provisórios e revise os textos sobre você. Publique projetos apenas quando tiver conteúdo e imagens que queira mostrar. O CI/CD está preparado nos arquivos, mas só pode ser confirmado em execução após conectar um repositório e uma conta Render.

### Fontes

Manrope é distribuída pelo pacote `@fontsource-variable/manrope`. JetBrains Mono 2.304 é servida em `public/fonts/`, com a licença SIL Open Font License em `public/fonts/JetBrainsMono-OFL.txt`. Nenhuma fonte depende de requisições a serviços externos.

### Dependências de build

O lockfile usa Nuxt 4.7.1. A auditoria do npm ainda aponta avisos transitivos em ferramentas de empacotamento (`tar` e `minimatch` pela cadeia do Nitro). O site publicado é apenas HTML, CSS, fontes e JavaScript: essas ferramentas não são copiadas para `.output/public`. Não aplique `npm audit fix --force` sem revisar a mudança — a sugestão atual inclui regressão para uma versão mais antiga do Nuxt. Reavalie as atualizações das ferramentas quando for publicar.
