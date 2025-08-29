import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: 'm3otie',
  viewportHeight: 1080,
  viewportWidth: 1920,
  chromeWebSecurity: false,

  e2e: {
    env: {
      "user": {
        "email": process.env.EMAIL,
        "password": process.env.PASSWORD
      },
      "mailHogUrl": process.env.MAILHOGURL,
    },
    setupNodeEvents(on: Cypress.PluginEvents, config: Cypress.PluginConfigOptions) {
      // implement node event listeners here
      return config;
    },

    baseUrl: process.env.BASE_URL,
    specPattern: 'cypress/e2e/**/*.{js,jsx,ts,tsx}',
  },
});
