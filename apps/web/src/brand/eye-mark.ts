/**
 * The Unsaid mark: an eye under a brow that is broken by a closing quotation mark.
 * Paths are traced from the original artwork in its 1024-unit space. `public/favicon.svg` uses the same paths.
 */
export const eyeMarkViewBox = '205 256 614 410'

export const eyeMarkPaths = [
  // Brow
  'M205.1 512A312 312 0 0 1 426 268.1V322.4A248 248 0 0 0 267.8 512Z',
  'M818.9 512A312 312 0 0 0 598 268.1V322.4A248 248 0 0 1 756.2 512Z',
  // Quotation mark
  'M452 261.8A312 312 0 0 1 503 256.1V304L483 341H461L477 307H452Z',
  'M521 256.1A312 312 0 0 1 572 261.8V304L552 341H530L546 307H521Z',
  // Eye, with the pupil cut out
  'M512 358a154 154 0 1 0 0 308a154 154 0 1 0 0-308ZM550.5 440a38.5 38.5 0 1 1 0 77a38.5 38.5 0 1 1 0-77Z'
] as const
