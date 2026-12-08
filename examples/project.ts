import type { Project } from '../app/data/portfolio'

// Reference only: this file is never imported by the website.
// Replace all example content before adding the object to the projects array.
export const exampleProject: Project = {
  slug: 'nome-do-projeto',
  name: 'Nome do projeto',
  subtitle: 'Uma frase curta sobre o propósito do projeto.',
  category: 'Site institucional',
  description: 'O que foi criado e para quem, sem resultados ou números inventados.',
  technologies: ['Nuxt', 'Vue', 'TypeScript'],
  repository: 'https://github.com/seu-usuario/seu-projeto',
  // liveUrl: 'https://seu-projeto.com',
  // image: '/images/seu-projeto.webp',
  // imageAlt: 'Página inicial do projeto, com navegação e apresentação dos serviços.',
  challenge: 'Qual necessidade ou problema motivou o projeto?',
  approach: 'Como o projeto resolve a necessidade apresentada?',
  capabilities: ['Uma funcionalidade real', 'Outra funcionalidade real'],
}
