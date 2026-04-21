import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    specPattern: "cypress/**/*.cy.{js,ts}",

    setupNodeEvents(on, config) {
      // node events ici
    },
  },
});