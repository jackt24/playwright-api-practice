import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

// Load API_TOKEN from a local .env file when present (CI uses repo secrets instead).
if (existsSync('.env')) process.loadEnvFile();
export default defineConfig({
  use: {
    // All requests we send go to this API endpoint.
    baseURL: 'https://api.github.com',
    extraHTTPHeaders: {
      // We set this header per GitHub guidelines.
      'Accept': 'application/vnd.github.v3+json',
      // Add authorization token to all requests.
      // Assuming personal access token available in the environment.
      'Authorization': `token ${process.env.API_TOKEN}`,
    },
  }
});