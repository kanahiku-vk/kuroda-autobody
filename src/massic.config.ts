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
    widgetResolvers: {
      location_map: () => {
        const googleMapsEmbedKey = env.PUBLIC_GOOGLE_MAPS_EMBED_KEY?.trim();
        return googleMapsEmbedKey ? { googleMapsEmbedKey } : undefined;
      },
    },
    formFallback: { label: 'Contact us', href: '/contact/' },
    classes: {
      button: 'btn-primary',
      buttonSecondary: 'btn-outline',
      bandButton: 'btn-primary',
      bandButtonSecondary: 'btn-secondary',
    },
  },
});
