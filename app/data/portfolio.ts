export interface Project {
  slug: string
  name: string
  subtitle: string
  category: string
  description: string
  technologies: string[]
  repository: string
  liveUrl?: string
  image?: string
  imageAlt?: string
  challenge: string
  approach: string
  capabilities: string[]
}

export const profile = {
  name: 'Gabriel Bastos',
  firstName: 'Gabriel',
  headline: 'Ideias no papel. Código na prática.',
}

// Add a project here to create its card, detail page and prerendered route.
// Describe only verified work. Use image + imageAlt for a real screenshot.
export const projects: Project[] = []

export const services = [
  {
    number: '01',
    icon: 'window',
    name: 'Sites institucionais',
    description:
      'Um endereço à altura do seu negócio. Apresente sua marca com clareza, personalidade e uma experiência que funciona em qualquer tela.',
    tags: ['Presença digital', 'Credibilidade'],
  },
  {
    number: '02',
    icon: 'cursor',
    name: 'Landing pages',
    description:
      'Uma página, um objetivo. Transforme sua oferta em uma experiência direta, feita para apresentar seu produto e iniciar boas conversas.',
    tags: ['Campanhas', 'Lançamentos'],
  },
  {
    number: '03',
    icon: 'grid',
    name: 'Sistemas web',
    description:
      'Menos tarefas repetitivas, mais tempo para o que importa. Ferramentas sob medida para organizar processos e simplificar sua operação.',
    tags: ['Sob medida', 'Organização'],
  },
]

export const process = [
  {
    number: '01',
    title: 'A gente conversa',
    description: 'Entendo sua ideia, seu público e o que o projeto precisa resolver.',
  },
  {
    number: '02',
    title: 'O plano ganha forma',
    description: 'Alinhamos escopo, visual, prazo e investimento antes de começar.',
  },
  {
    number: '03',
    title: 'Do código à realidade',
    description: 'Desenvolvo o projeto com espaço para você acompanhar e dar feedback.',
  },
  {
    number: '04',
    title: 'Pronto para o mundo',
    description: 'Revisamos os detalhes, publicamos e alinhamos os próximos passos.',
  },
]
