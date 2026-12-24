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
        emulatedFormFactor: 'mobile'
      }
    },
    assert: {
      assertions: {
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:performance': ['warn', { minScore: 0.75 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 5000 }],
        'total-blocking-time': ['warn', { maxNumericValue: 900 }],
        'image-delivery-insight': 'warn'
      }
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci-mobile'
    }
  }
}
