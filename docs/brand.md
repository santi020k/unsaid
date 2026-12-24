# Unsaid brand

Unsaid lives in the gap between what people think and what they say out loud. The project is archived, but the demo keeps
its look and voice: sharp, quiet and a little uncomfortable, never cruel.

## Name and lines

- Write **Unsaid**, with one capital letter, in every language.
- The headline is "The things everyone knows. The things nobody says." In Spanish: "Las cosas que todos saben. Las que
  nadie dice."
- The short line is "Anonymous. Always." In Spanish: "Anónimo. Siempre."

## Voice

- Be direct and short. One sentence where three would do.
- Use statements. Avoid questions and exclamation marks.
- Say "truth" where another app would say "post" or "story".
- Tell people exactly what happens: "Too short. Say a bit more." The archive must never sound like an open service.
- Write Spanish for Latin America, with "tú". Translate the meaning, not the words.

## The mark

The mark is a hand-drawn eye in the brand yellow. Its paths live in
[`eye-mark.ts`](../apps/web/src/brand/eye-mark.ts) and [`favicon.svg`](../apps/web/public/favicon.svg). The social images
and every icon size come from them: run `pnpm --filter @unsaid/web generate:og` after a change. The header uses the
[wordmark](../apps/web/src/assets/wordmark.webp).

## Color

The palette is dark only. [`tokens.css`](../apps/web/src/styles/partials/tokens.css) defines each color once, and Tailwind
CSS turns it into utilities such as `bg-void` and `text-accent`.

| Token            | Value     | Use                                                 |
| ---------------- | --------- | --------------------------------------------------- |
| `void`           | `#0b0b0b` | Page background and text on yellow                  |
| `surface`        | `#151515` | Cards, the archive notice and the footer            |
| `surface-raised` | `#1c1c1b` | Controls on top of a surface                        |
| `border`         | `#2a2a28` | Dividers and card outlines                          |
| `border-field`   | `#6d6b65` | The outline of the text field                       |
| `text-primary`   | `#f2ede6` | Headings and body text, a warm off-white            |
| `text-muted`     | `#aeaaa2` | Supporting text                                     |
| `text-faint`     | `#918d85` | The field hint and small details                    |
| `accent`         | `#e8e000` | The headline, buttons, links and focus outlines     |
| `accent-dim`     | `#c9c200` | A pressed or hovered button                         |
| `danger`         | `#ff7a85` | Errors, always with a sentence that says what to do |

Body text keeps a contrast of at least 4.5:1, and the outline of a control at least 3:1. Yellow is the only bright color on
a page. Keep it for the one thing that matters most.

## Type

| Role              | Family                                                        |
| ----------------- | ------------------------------------------------------------- |
| Headlines         | [Syne](https://fontsource.org/fonts/syne), bold               |
| Interface         | [Geist](https://fontsource.org/fonts/geist)                   |
| Truths and typing | [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono) |

The site serves its own font files, so a visit contacts no other host. Truths are always monospaced: they should look typed.

Never set a number or the address in Syne. Its zero looks like the letter o, so `santi020k` reads as another name. The
social images use JetBrains Mono for the address.

## Layout and motion

- One centered column with plenty of empty space. No sidebars.
- Cards are flat, with a thin border. Your own preview has a yellow one.
- Motion is one short rise as content appears. People who ask for reduced motion see none, and the page reads in full
  without JavaScript.
