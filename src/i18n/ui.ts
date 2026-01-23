import type { Language } from '@/i18n/config'

interface Translation {
  title: string
  subtitle: string
  description: string
  posts: string
  about: string
  tags: string
  toc: string
}

export const ui: Record<Language, Translation> = {
  es: {
    title: 'Autobiografía',
    subtitle: 'Una pasada por la vida de Pablo',
    description: 'Acá vas a poder encontrar un contexto de lo que fue mi vida, mis pensamientos y mis experiencias.',
    posts: 'Etapas',
    about: 'Acerca de',
    tags: 'Etiquetas',
    toc: 'Tabla de contenido',
  },
}
