// Connects this site to @massic/sections. Loaded by Astro and by the `massic` CLI (plain Node),
// so keep imports to plain .ts/.js files (no .astro, no ~ aliases).
import { defineMassicConfig } from '@massic/sections/core';

const env: Record<string, string | undefined> =
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? process.env;

export default defineMassicConfig({
  sanity: {
    projectId: env.SANITY_PROJECT_ID ?? '',
    dataset: env.SANITY_DATASET || 'production',
    token: env.SANITY_API_TOKEN || undefined,
  },
  render: {
    formFallback: { label: 'Contact us', href: '/contact/' },
    managedFormAction: env.SANITY_DATASET === 'test' ? '/api/massic-form/' : undefined,
    classes: {
      button: 'btn-primary',
      buttonSecondary: 'btn-outline',
      bandButton: 'btn-primary',
      bandButtonSecondary: 'btn-secondary',
    },
  },
});
