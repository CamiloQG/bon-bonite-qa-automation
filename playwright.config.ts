import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Carpeta donde Playwright busca los archivos *.spec.ts y *.test.ts.
  testDir: './tests/e2e',

  // Tiempo máximo de cada caso completo.
  timeout: 60_000,

  // Tiempo máximo de las aserciones web-first de expect().
  expect: {
    timeout: 10_000,
  },

  // Política de ejecución de este proyecto: los casos no se ejecutan en paralelo.
  fullyParallel: false,

  // Evita que un test.only llegue accidentalmente a CI.
  forbidOnly: !!process.env.CI,

  // En CI se reintentan los fallos; localmente no se repiten automáticamente.
  retries: process.env.CI ? 2 : 0,

  // En CI se limita a un worker para evitar conflictos con datos y sesión.
  workers: process.env.CI ? 1 : undefined,

  // Reportes nativos de Playwright.
  reporter: [['list'], ['html', { open: 'never' }]],

  // Carpeta nativa para trazas, screenshots y videos de las ejecuciones.
  outputDir: 'test-results',

  use: {
    // Permite usar page.goto('/') en lugar de escribir la URL completa.
    baseURL: 'https://www.bon-bonite.com',

    // Ejecución predeterminada sin abrir una ventana del navegador.
    // Se puede sobrescribir con: npx playwright test --headed
    headless: false,

    // Valores de contexto equivalentes a Desktop Chrome.
    ...devices['Desktop Chrome'],

    // Sin límite adicional para acciones o navegación; aplican los timeouts de arriba.
    actionTimeout: 0,
    navigationTimeout: 0,

    // Configuración explícita de seguridad y entorno del navegador.
    ignoreHTTPSErrors: false,
    bypassCSP: false,
    acceptDownloads: true,

    // Evidencias nativas: se conservan cuando una prueba falla.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'registration',
      testMatch: /registration\.spec\.ts/,
    },
    {
      name: 'purchase',
      testMatch: /purchase\.spec\.ts/,
      use: {
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'update',
      testMatch: /profile-update\.spec\.ts/,
      use: {
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'filters',
      testMatch: /shoes-filter\.spec\.ts/,
    },
  ],
});
