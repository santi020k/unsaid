import { fileURLToPath } from 'node:url'

import { definePresetConfig } from '@santi020k/og/presets'

import { eyeMarkPaths, eyeMarkViewBox } from './src/brand/eye-mark.ts'
import { ui } from './src/i18n/ui.ts'
import { pages, webSite } from './src/lib/seo.ts'

// Colors follow docs/brand.md.
const accent = '#e8e000'
const background = '#0b0b0b'
const foreground = '#f2ede6'
const [markLeft, markTop, markWidth, markHeight] = eyeMarkViewBox.split(' ').map(Number)

const eyeMark = (x, y, width) => {
  const scale = width / markWidth

  return `<g fill="${accent}" fill-rule="evenodd" transform="translate(${x} ${y}) scale(${scale}) translate(${-markLeft} ${-markTop})">${eyeMarkPaths
    .map(path => `<path d="${path}"/>`)
    .join('')}</g>`
}

const statement = {
  footer: false,
  header: false,
  pattern: 'none',
  render: ({ data, height, text, width, wrap }) => {
    const { size } = data
    const lineHeight = Math.round(size * 1.12)

    const lines = data.statements.flatMap((statementText, index) =>
      wrap(statementText, { balance: true, maximumLines: 3, size, weight: 700, maximumWidth: 720 }).map(line => ({
        color: index === 0 ? foreground : accent,
        line
      }))
    )

    const top = height / 2 - (lines.length * lineHeight) / 2 + size * 0.78

    return [
      text('Unsaid', { color: foreground, size: 38, weight: 700, x: 72, y: 96 }),
      text(data.badge, { align: 'right', color: accent, size: 26, weight: 600, x: width - 72, y: 94 }),
      ...lines.map(({ color, line }, index) =>
        text(line, { color, size, weight: 700, x: 72, y: top + index * lineHeight })
      ),
      eyeMark(width - 72 - 312, height / 2 - (312 * markHeight) / markWidth / 2, 312),
      // JetBrains Mono, because the zeros of Syne look like the letter o.
      text('unsaid.santi020k.com', { code: true, color: '#aeaaa2', size: 30, weight: 500, x: 72, y: height - 62 })
    ].join('')
  }
}

// The first statement of a card is off-white and the rest are yellow.
const contents = {
  home: strings => ({ size: 74, statements: strings['hero.headline'].split('\n') }),
  privacy: strings => ({ size: 54, statements: [strings['legal.privacy_title'], strings['og.privacy_line']] }),
  terms: strings => ({ size: 54, statements: [strings['legal.terms_title'], strings['og.terms_line']] })
}

const cards = Object.entries(pages).flatMap(([locale, localePages]) =>
  Object.entries(contents).map(([name, getContent]) =>
    webSite.card(localePages[name], {
      data: page => ({
        badge: ui[locale]['og.archived'],
        layout: 'statement',
        title: page.title,
        ...getContent(ui[locale])
      })
    })
  )
)

export default definePresetConfig({
  // The font is installed at the repository root. Paths relative to it are the same on every computer.
  cache: { sourceRoot: '../..' },
  cards,
  clean: true,
  icons: {
    background,
    manifest: {
      backgroundColor: background,
      description: ui.en['meta.home_desc'],
      id: '/',
      lang: 'en',
      name: 'Unsaid',
      scope: '/',
      startUrl: '/',
      themeColor: background
    },
    source: 'public/favicon.svg'
  },
  outputDirectory: 'public/og',
  preset: {
    brand: { domain: 'unsaid.santi020k.com', name: 'Unsaid' },
    layouts: { statement },
    theme: { accent, background, foreground },
    typography: {
      family: 'Syne',
      file: fileURLToPath(import.meta.resolve('@fontsource-variable/syne/files/syne-latin-wght-normal.woff2'))
    }
  },
  routeManifest: { cacheBust: true, publicPath: '/og' }
})
