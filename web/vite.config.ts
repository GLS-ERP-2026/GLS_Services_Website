import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { seo } from './scripts/seo-plugin';

// GitHub Pages serves this repo at /GLS_Services_Website/, not the domain root,
// so every asset/link needs that prefix. If a custom domain is ever attached
// (serving from root), change BASE to '/' and ORIGIN to that domain, and rebuild.
const BASE = '/GLS_Services_Website/';
const ORIGIN = 'https://gls-erp-2026.github.io';

const PAGES = {
  home: 'index.html',
  about: 'about.html',
  services: 'services.html',
  servicesCranes: 'services/cranes.html',
  servicesDrillingMro: 'services/drilling-equipment-mro.html',
  servicesJackingSkidding: 'services/jacking-skidding.html',
  servicesUsedEquipment: 'services/used-equipment-supply.html',
  careers: 'careers.html',
  certifications: 'certifications.html',
  contact: 'contact.html',
  privacyPolicy: 'privacy-policy.html',
};

/** Still built, but no longer linked from the site, so left out of the sitemap. */
const UNLISTED = [
  PAGES.servicesCranes,
  PAGES.servicesDrillingMro,
  PAGES.servicesJackingSkidding,
  PAGES.servicesUsedEquipment,
];

export default defineConfig({
  base: BASE,
  plugins: [react(), seo({ siteUrl: ORIGIN + BASE, pages: Object.values(PAGES), unlisted: UNLISTED })],
  // Certificate PDFs are imported from ../content-source.
  server: { fs: { allow: ['..'] } },
  build: {
    rollupOptions: {
      input: Object.fromEntries(Object.entries(PAGES).map(([name, file]) => [name, resolve(__dirname, file)])),
    },
  },
});
