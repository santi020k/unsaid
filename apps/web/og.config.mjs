import { definePresetConfig } from '@santi020k/og/presets'

const cards = [
  {
    data: {
      badge: 'Anonymous. Always.',
      description: 'The things everyone knows. The things nobody says.',
      title: 'Unsaid'
    },
    output: 'en.png'
  },
  {
    data: {
      badge: 'Anónimo. Siempre.',
      description: 'Las cosas que todos saben. Las que nadie dice.',
      title: 'Unsaid'
    },
    output: 'es.png'
  }
]

export default definePresetConfig({
  cards,
  clean: true,
  outputDirectory: 'public/og',
  preset: {
    // Colors follow docs/brand.md: the void background and the electric yellow accent.
    brand: { domain: 'unsaid.santi020k.com', logo: 'public/logo-transparent.png', name: 'Unsaid' },
    theme: { accent: '#e8e000', background: '#0b0b0b', foreground: '#f2ede6' },
    variant: 'simple'
  }
})
