const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './convergence-engine/tests',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    headless: true
  }
});
