// playwright.config.js

import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

// Load settings.json
const settings = JSON.parse(fs.readFileSync('./settings.json', 'utf-8'));

export default defineConfig({
  testDir: './tests',

  // Execute in parallel or sequence
  workers: settings.executionMode === 'sequence' ? 1 : undefined,

  use: {
    baseURL: process.env.BASE_URL,
    headless: settings.browserMode === 'headless',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  reporter: [
    ['list'],
    ['html'],
  ],
});
