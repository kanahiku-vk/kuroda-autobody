import { defineMassicConfig } from '@massic/sections/core';
import { isSitePagePathReserved } from './lib/content/sitePageRoutes.ts';

const env: Record<string, string | undefined> =
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? process.env;

const massicConfig = defineMassicConfig({
  sanity: {
    projectId: env.SANITY_PROJECT_ID ?? '',
    dataset: env.SANITY_DATASET || 'production',
    token: env.SANITY_API_TOKEN,
  },
  isReservedPath: isSitePagePathReserved,
  defaults: { blog: { showSiteCta: false } },
  render: {
    band: 'full',
    classes: {
      button: 'btn-primary',
      buttonSecondary: 'btn-outline',
      bandButton: 'btn-inverse',
      bandButtonSecondary: 'btn-ghost',
    },
    formFallback: { label: 'Request an estimate', href: '/online-estimate/' },
  },
});

export default massicConfig;
