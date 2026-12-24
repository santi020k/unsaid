/** @type {import('@lhci/cli').LighthouseRcConfig} */
module.exports = {
  ci: {
    collect: {
      numberOfRuns: 1,
      // Measures the built site with its production headers. Run a build first.
      startServerCommand: 'pnpm exec wrangler dev --ip 127.0.0.1 --port 4668 --inspector-port 0',
      startServerReadyPattern: 'Ready on',
      url: ['http://127.0.0.1:4668/', 'http://127.0.0.1:4668/es/'],
      settings: {
        chromeFlags: '--headless=new --no-sandbox',
        preset: 'desktop'
      }
    },
    assert: {
      assertions: {
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 4000 }],
        'total-blocking-time': ['warn', { maxNumericValue: 600 }],
        'image-delivery-insight': 'warn'
      }
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci'
    }
  }
}
