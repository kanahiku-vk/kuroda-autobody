/**
 * Website Builder Design Variables v3 — Kuroda Autobody.
 *
 * Follows "Website Builder Design Variables v3.docx" (same structure as glzr/src/brand-v3.ts).
 * `src/brand.ts` remains the live source for existing `--aw-*` / `--color-*` tokens and
 * emits `msVariables` from this file into `:root` so `@massic/sections` reads the v3 contract.
 *
 * Every value has a `kind`:
 *   defined  the team picks it
 *   read     read from the existing site, always wins
 *   custom   read from the site but not a preset; kept as-is, never rounded
 *   derived  worked out by a doc rule
 *   fixed    same on every site
 *   todo     not verified yet; doc default used, check on the homepage
 *
 * Order (same as the doc):
 *   1 picks  2 colours  3 fonts  4 corners  5 spacing  6 shadows  7 icons
 *   8 motion (NEW, not in doc v3)  9 contrast checks  then presets and --ms-* names
 *
 * Read values cite src/brand.ts (brand.ts) or src/assets/styles/tailwind.css (tw.css).
 */

// SKIN of website //

export type Kind = 'defined' | 'read' | 'custom' | 'derived' | 'fixed' | 'todo';

export interface Val<T> {
  value: T;
  kind: Kind;
  note?: string;
}

const v = <T>(value: T, kind: Kind, note?: string): Val<T> => ({ value, kind, note });

/* ══════════════════════════════════════════════════════════════════════
 * 1. PICKS — the 7 team picks (+ motion). An existing site reads these.
 * ══════════════════════════════════════════════════════════════════════ */
const picks = {
  websiteType: v('Local Service — Auto Body / Collision Repair', 'defined', 'Sets pages only. Does not change the look.'),
  logo: v('/brand/logo-horizontal-color.png', 'read', 'src/components/Logo.astro'),

  primary: v('#047BC1', 'read', 'brand.ts colors.accent, line 82. Kuroda Blue — links, primary CTAs.'),
  secondary: v('#08296C', 'read', 'brand.ts colors.heading, line 84. Kuroda Navy — headings, dark bands.'),
  tertiary: v(null, 'derived', 'Empty, so same as secondary.'),

  headingFont: v('Unbounded', 'read', 'brand.ts fonts.heading, line 25'),
  bodyFont: v('Lato', 'read', 'brand.ts fonts.body, line 47'),
  buttonFont: v('Lato', 'read', 'brand.ts type.button, line 200 — Lato Bold'),

  radius: v('4px', 'custom', 'brand.ts radius.md / base, line 257. Crisp engineered corners. Presets are 0/6/12/20.'),
  spacing: v('Medium', 'defined', '56px mobile → 120px desktop section rhythm (tw.css).'),
  shadow: v('custom', 'custom', 'brand.ts shadows.soft & cardHover (Figma node 153:1678).'),

  /** NEW pick, optional. None | Subtle | Lively. Saved as numbers (presets.motion). */
  motion: v('Subtle', 'read', 'Button timing on the site (200ms, 1px lift) equals the Subtle preset.'),
} as const;

export const themeV3 = {
  meta: {
    doc: 'Website Builder Design Variables v3',
    site: 'kuroda-autobody',
    mode: 'existing-site',
    readFrom: ['src/brand.ts', 'src/assets/styles/tailwind.css'],
  },

  picks,

  /* ══════════════════════════════════════════════════════════════════════
   * 2. COLOURS
   *    Shades: 100 = 85% white, 200 = 60%, 300 = 30%, 400 = picked colour,
   *    500 = 15% black, 600 = 30% black, 700 = 45% black.
   * ══════════════════════════════════════════════════════════════════════ */
  colors: {
    primary: {
      100: '#D9EBF6',
      200: '#9BCAE6',
      300: '#4FA3D4',
      400: picks.primary.value,
      500: '#0369A4',
      600: '#035687',
      700: '#02446A',
    },
    secondary: {
      100: '#DADFE9',
      200: '#9CA9C4',
      300: '#526998',
      400: picks.secondary.value,
      500: '#07235C',
      600: '#061D4C',
      700: '#04173B',
    },
    /** Tertiary is empty, so it is the same scale as secondary. */
    tertiary: v('same as secondary', 'derived'),

    /** Fixed greys and error colour, same on every site. */
    grey: {
      100: '#F5F5F5', // alternate section background
      200: '#E5E5E5', // borders, dividers, image placeholders
      300: '#D4D4D4', // disabled buttons, muted text on dark
      400: '#A3A3A3', // form placeholder
      500: '#737373', // muted text
      600: '#404040', // borders on dark
      700: '#1F1F1F', // body text, dark backgrounds
    },
    error: '#DC2626',

    /* Text */
    heading: v('#08296C', 'read', 'brand.ts colors.heading, line 84 — Kuroda Navy'),
    text: v('#231F20', 'read', 'brand.ts colors.ink / black, line 124 — Ink'),
    muted: v('#5C6B75', 'derived', 'Readable muted slate on white (brand.ts slate #9EACB5 is decorative/secondary)'),
    mutedOnDark: v('#D4D4D4', 'derived', 'Grey 300'),
    onPrimary: v('#FFFFFF', 'derived', 'White passes 4.5:1 on Kuroda Blue #047BC1'),
    onSecondary: v('#FFFFFF', 'derived', 'White passes 4.5:1 on Kuroda Navy #08296C'),

    /* Sections */
    sectionLight: v('#F3F5F7', 'read', 'brand.ts colors.sectionGrey / mist, line 102'),
    sectionDark: v('#08296C', 'read', 'brand.ts colors.sectionDark, line 103 — Kuroda Navy'),

    /* Main button */
    button: {
      fill: v('#047BC1', 'read', 'brand.ts colors.accent, line 82 — Kuroda Blue'),
      hover: v('#0369A4', 'derived', 'Primary 500 — 5.90:1 with white (brand.ts #1A8FD6 fails 4.5:1 at 3.53:1)'),
      pressed: v('#035687', 'derived', 'Primary 600'),
      focusRing: v('#7DBFED', 'read', 'brand.ts shadows.focusRing, line 280 — Sky'),
      text: v('#FFFFFF', 'derived'),
    },
    /* Second button: outline in primary */
    buttonSecondary: {
      borderAndText: v('#047BC1', 'derived', 'Primary 400'),
      hoverFill: v('#D9EBF6', 'derived', 'Primary 100'),
      pressedFill: v('#9BCAE6', 'derived', 'Primary 200'),
    },
    buttonDisabled: {
      fill: v('#D4D4D4', 'fixed', 'Grey 300'),
      text: v('#737373', 'fixed', 'Grey 500'),
    },

    /* Links. Menus and buttons are never underlined. */
    link: v('#047BC1', 'read', 'brand.ts colors.accent, line 82'),
    linkHover: v('#0369A4', 'derived', 'One shade darker: Primary 500'),
    linkUnderline: v('always', 'derived', 'Link vs body text is under 3:1, so always underlined in body copy.'),

    /* Borders */
    border: v('#E3E7EA', 'read', 'brand.ts colors.silver200 / cardMist, line 107'),
    borderSelected: v('#047BC1', 'derived', 'Form field selected: Primary 400'),

    /* Gradient: hero and CTA band only. */
    gradient: {
      from: v('#047BC1', 'read', 'brand.ts colors.ctaBg, line 112 — Kuroda Blue'),
      to: v('#08296C', 'read', 'brand.ts colors.ctaEnd, line 113 — Kuroda Navy'),
      direction: v('left to right', 'read', 'brand.ts --gradient-brand 90deg'),
    },
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 3. FONTS
   * ══════════════════════════════════════════════════════════════════════ */
  fonts: {
    heading: v('Unbounded', 'read'),
    body: v('Lato', 'read'),
    button: v('Lato', 'read'),
    fallbacks: v('sans-serif, then system font', 'fixed'),

    weights: {
      h1toH3: v(300, 'read', 'brand.ts type weight convention: Unbounded Light 300 for display/h1-h3'),
      h4toH6: v(600, 'read', 'brand.ts type weight convention: Unbounded SemiBold 600 for card titles'),
      body: v(400, 'fixed'),
      boldAndButton: v(700, 'read', 'brand.ts type.button — Lato Bold 700'),
    },

    /** px. Body, H1-H4 read from brand.ts. H5-H6 stepped between H4 and body. */
    sizes: {
      body: size(15, 14, 'read', 'brand.ts type.body, line 192'),
      h1: size(52, 32, 'read', 'brand.ts type.h1, line 176'),
      h2: size(48, 34, 'read', 'brand.ts type.h2, line 180'),
      h3: size(32, 26, 'derived', 'Stepped down from brand.ts h3 (42/30) so it sits clearly below h2 in massic sections; brand.ts still drives Kuroda Heading components'),
      h4: size(17, 15, 'read', 'brand.ts type.h4, line 188'),
      h5: size(16, 15, 'derived', 'Step between h4 and body'),
      h6: size(15, 14, 'derived', 'Same as body'),
      small: size(14, 14, 'read', 'brand.ts type.small, line 208'),
      button: size(14, 14, 'derived', 'Section CTA button size'),
    },

    /** Fixed. */
    lineHeightAndSpacing: {
      h1h2: { lineHeight: 1.12, letterSpacing: '-0.02em' },
      h3h4: { lineHeight: 1.2, letterSpacing: '-0.01em' },
      h5h6: { lineHeight: 1.3, letterSpacing: '0' },
      body: { lineHeight: 1.6, letterSpacing: '0' },
      small: { lineHeight: 1.5, letterSpacing: '0.01em' },
      button: { lineHeight: 1, letterSpacing: '0.02em' },
      allCapsLabel: { lineHeight: 1.2, letterSpacing: '0.1em' },
    },
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 4. CORNERS AND BORDERS
   * ══════════════════════════════════════════════════════════════════════ */
  corners: {
    radius: v('4px', 'read', 'brand.ts radius.md / base, line 257'),
    buttonRadius: v('4px', 'read', 'brand.ts radius.md, line 257'),
    borderWidth: v('1px', 'fixed'),
    iconLineThickness: v(1.5, 'derived'),
    smallItems: v('corner at most half the item height', 'derived'),
    boxInBox: v('inner corner = outer corner - padding between, never below 0', 'derived'),
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 5. SPACING AND LAYOUT
   * ══════════════════════════════════════════════════════════════════════ */
  spacing: {
    sectionSpace: {
      desktop: v(80, 'read', 'tw.css --ms-section-space at xl (tightened from 120)'),
      mobile: v(56, 'read', 'tw.css --ms-section-space mobile'),
      fluid: v(fluid(56, 80), 'derived', 'Slides between 375px and 1280px'),
    },
    cardGap: v(24, 'derived', 'From the spacing option (Medium = 24)'),
    pageWidth: v(1440, 'read', 'brand.ts layout.maxWidth, line 240'),

    /** Fixed. */
    steps: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
    sideSpace: { phone: 24, tablet: 32, desktop: 64 },
    headingToContent: { phone: 24, tablet: 32, desktop: 32 },
    paragraphGap: 16,
    cardPadding: { phone: 16, tablet: 24, desktop: 24 },
    buttonPadding: { topBottom: 12, sides: 24 },
    sectionWidths: ['full', 'page', 'narrow (max 820px)'],
    alignment: 'left; centred only in hero, CTA band, short intros; never mixed in one section',
    screensChecked: [375, 768, 1024, 1280],
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 6. SHADOWS
   * ══════════════════════════════════════════════════════════════════════ */
  shadows: {
    colour: v('#08296C', 'read', 'Kuroda Navy tint used in brand.ts shadows'),
    card: v('0 1px 2px rgb(8 41 108 / 6%), 0 4px 12px rgb(8 41 108 / 8%)', 'derived', 'Soft preset (lighter than brand.ts shadows.soft)'),
    hover: v('0px 12px 32px -4px rgba(8,41,108,0.14)', 'read', 'brand.ts shadows.cardHover, line 278'),
    /** Dark sections: never a shadow. */
    darkCard: {
      border: v('1px solid #404040', 'derived', 'Grey 600'),
      borderHover: v('#4FA3D4', 'derived', 'Primary 300'),
    },
    styleIfNotPicked: v('Soft', 'derived'),
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 7. ICONS
   * ══════════════════════════════════════════════════════════════════════ */
  icons: {
    set: v('tabler', 'read', 'package.json @iconify-json/tabler'),
    style: v('outline', 'derived'),
    lineThickness: v(1.5, 'derived'),
    sizes: { inText: 16, buttonsAndMenus: 20, standalone: 24, featureBig: 40 },
    colour: 'Primary 400 on their own; text colour inside text or menus',
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 8. MOTION — NEW, not in doc v3 (proposal in the same defined/derived shape).
   * ══════════════════════════════════════════════════════════════════════ */
  motion: {
    duration: {
      base: v(200, 'read', 'tw.css button transition-duration'),
      fast: v(150, 'derived', 'Colour fades, icons'),
      slow: v(400, 'derived', 'Image zoom'),
      press: v(80, 'derived', 'Active press'),
    },
    easing: v('cubic-bezier(0.22, 1, 0.36, 1)', 'fixed'),
    properties: v(['background-color', 'color', 'border-color', 'box-shadow', 'transform', 'opacity'], 'fixed'),

    button: {
      hoverLift: v('-1px', 'derived', 'Subtle preset'),
      hoverColour: v('colors.button.hover', 'read'),
      pressedLift: v('0px', 'derived'),
      pressedColour: v('colors.button.pressed', 'derived'),
      focusRing: v('0 0 0 3px #7DBFED', 'read', 'brand.ts shadows.focusRing'),
      secondaryHover: v('fill Primary 100', 'derived'),
    },

    card: {
      hoverLift: v('-4px', 'derived', 'Subtle preset'),
      hoverShadow: v('shadows.hover', 'read'),
      hoverBorder: v('none; if the shadow style is None the border turns Primary 300', 'derived'),
      imageZoom: v(1.03, 'derived', 'Subtle preset, image clipped inside the card'),
      imageZoomDuration: v(400, 'derived', 'Slow'),
      onDark: v('no shadow; border Grey 600 turns Primary 300', 'derived'),
    },

    link: {
      colourDuration: v(200, 'derived'),
      arrowNudge: v('2px', 'derived'),
    },

    reveal: {
      distance: v('16px', 'derived', 'Subtle preset'),
      duration: v(600, 'derived', 'Subtle preset'),
      stagger: v(100, 'derived'),
      trigger: v('25% visible, once', 'fixed'),
      desktopOnly: v(true, 'fixed'),
    },

    rules: {
      reducedMotion: v('Turn off lift, zoom and reveal. Keep colour and border fades.', 'fixed'),
      hoverDevicesOnly: v('Wrap hover lift and zoom in @media (hover: hover)', 'fixed'),
    },
  },

  /* ══════════════════════════════════════════════════════════════════════
   * 9. CONTRAST CHECKS — measured from the colours above (WCAG ratio).
   * ══════════════════════════════════════════════════════════════════════ */
  checks: [
    check('Button text: white on Kuroda Blue', '#FFFFFF', '#047BC1', 4.5),
    check('Button text: white on button hover (Primary 500)', '#FFFFFF', '#0369A4', 4.5),
    check('Button text: white on Kuroda Navy', '#FFFFFF', '#08296C', 4.5),
    check('Link on white', '#047BC1', '#FFFFFF', 4.5),
    check('Link on light section', '#047BC1', '#F3F5F7', 4.5),
    check('Body text (Ink) on white', '#231F20', '#FFFFFF', 4.5),
    check('Heading (Navy) on white', '#08296C', '#FFFFFF', 4.5),
    check('Muted text on white', '#5C6B75', '#FFFFFF', 4.5),
    check('Muted on dark band: Grey 300 on Kuroda Navy', '#D4D4D4', '#08296C', 4.5),
  ],

  outOfScope: [
    'Component colour keys in brand.ts (bannerDot, navCta, cardMist, silver50-500). Kept in brand.ts for existing site components.',
    'Extra type styles in brand.ts (display, bodyLg, ticker, numericRating, quote, label, eyebrow, caption). Kept in brand.ts.',
  ],
} as const;

export type ThemeV3 = typeof themeV3;

/* ══════════════════════════════════════════════════════════════════════
 * PRESETS — what each pick option saves.
 * ══════════════════════════════════════════════════════════════════════ */
export const presets = {
  corners: { Sharp: '0px', Slight: '6px', Rounded: '12px', 'Very rounded': '20px' },

  spacing: {
    Compact: { sectionDesktop: 64, sectionMobile: 40, cardGap: 16 },
    Medium: { sectionDesktop: 96, sectionMobile: 56, cardGap: 24 },
    Airy: { sectionDesktop: 128, sectionMobile: 72, cardGap: 32 },
  },

  shadows: {
    None: { card: '1px border, no shadow', hover: 'border turns Primary 300' },
    Soft: {
      card: '0 1px 2px rgb(8 41 108 / 6%), 0 4px 12px rgb(8 41 108 / 8%)',
      hover: '0 8px 20px rgb(8 41 108 / 10%)',
    },
    Strong: {
      card: '0 2px 6px rgb(8 41 108 / 12%), 0 12px 28px rgb(8 41 108 / 16%)',
      hover: '0 16px 36px rgb(8 41 108 / 18%)',
    },
  },

  motion: {
    None: { base: 0, buttonLift: '0px', cardLift: '0px', imageZoom: 1, revealDistance: '0px', revealDuration: 0 },
    Subtle: {
      base: 200,
      buttonLift: '-1px',
      cardLift: '-4px',
      imageZoom: 1.03,
      revealDistance: '16px',
      revealDuration: 600,
    },
    Lively: {
      base: 300,
      buttonLift: '-2px',
      cardLift: '-8px',
      imageZoom: 1.06,
      revealDistance: '32px',
      revealDuration: 800,
    },
  },

  fontScale: {
    desktop: { body: 16, h6: 16, h5: 20, h4: 25, h3: 31, h2: 39, h1: 49, small: 14 },
    mobile: { body: 16, h6: 16, h5: 19, h4: 23, h3: 28, h2: 33, h1: 40, small: 14 },
  },

  iconSets: {
    '0-4px': { first: 'Material Symbols Sharp', backup: 'Tabler' },
    '5-12px': { first: 'Tabler', backup: 'Lucide' },
    '13px+': { first: 'Phosphor', backup: 'Heroicons' },
  },
} as const;

/* ══════════════════════════════════════════════════════════════════════
 * --ms-* NAMES — the doc's developer reference. Built from the theme above.
 * ══════════════════════════════════════════════════════════════════════ */
const SHADES = [100, 200, 300, 400, 500, 600, 700] as const;
const scaleVars = (name: string, s: Record<number, string>) =>
  Object.fromEntries(SHADES.map((n) => [`--ms-${name}-${n}`, s[n]]));
const t = themeV3;

export const msVariables: Record<string, string> = {
  ...scaleVars('primary', t.colors.primary),
  ...scaleVars('secondary', t.colors.secondary),
  ...scaleVars('tertiary', t.colors.secondary),
  ...scaleVars('grey', t.colors.grey),
  '--ms-error': t.colors.error,

  '--ms-heading': t.colors.heading.value,
  '--ms-text': t.colors.text.value,
  '--ms-text-muted': t.colors.muted.value,
  '--ms-action': t.colors.button.fill.value,
  '--ms-action-hover': t.colors.button.hover.value,
  '--ms-action-pressed': t.colors.button.pressed.value,
  '--ms-focus': t.colors.button.focusRing.value,
  '--ms-subtle': t.colors.sectionLight.value,
  '--ms-dark': t.colors.sectionDark.value,
  '--ms-link': t.colors.link.value,
  '--ms-link-hover': t.colors.linkHover.value,
  '--ms-border': t.colors.border.value,

  '--ms-heading-font': 'var(--font-unbounded)',
  '--ms-body-font': 'var(--font-lato)',
  '--ms-cta-font': 'var(--font-lato)',
  '--ms-h1': t.fonts.sizes.h1.fluid,
  '--ms-h2': t.fonts.sizes.h2.fluid,
  '--ms-h3': t.fonts.sizes.h3.fluid,
  '--ms-h4': t.fonts.sizes.h4.fluid,
  '--ms-h5': t.fonts.sizes.h5.fluid,
  '--ms-h6': t.fonts.sizes.h6.fluid,
  '--ms-body-size': `${t.fonts.sizes.body.desktop.value}px`,
  '--ms-small-size': `${t.fonts.sizes.small.desktop.value}px`,

  '--ms-radius': t.corners.radius.value,
  '--ms-button-radius': t.corners.buttonRadius.value,
  '--ms-border-width': t.corners.borderWidth.value,
  '--ms-section-space': t.spacing.sectionSpace.fluid.value,
  '--ms-card-gap': `${t.spacing.cardGap.value}px`,
  '--ms-side-space': `${t.spacing.sideSpace.desktop}px`,
  '--ms-width': `${t.spacing.pageWidth.value}px`,
  '--ms-shadow': t.shadows.card.value,
  '--ms-shadow-hover': t.shadows.hover.value,

  // proposed motion names
  '--ms-duration-fast': `${t.motion.duration.fast.value}ms`,
  '--ms-duration-base': `${t.motion.duration.base.value}ms`,
  '--ms-duration-slow': `${t.motion.duration.slow.value}ms`,
  '--ms-duration-press': `${t.motion.duration.press.value}ms`,
  '--ms-ease': t.motion.easing.value,
  '--ms-lift-button': t.motion.button.hoverLift.value,
  '--ms-lift-card': t.motion.card.hoverLift.value,
  '--ms-zoom-image': String(t.motion.card.imageZoom.value),
  '--ms-reveal-distance': t.motion.reveal.distance.value,
  '--ms-reveal-duration': `${t.motion.reveal.duration.value}ms`,
  '--ms-reveal-stagger': `${t.motion.reveal.stagger.value}ms`,
};

/* ══════════════════════════════════════════════════════════════════════
 * Helpers (pure, used only to keep the values above consistent)
 * ══════════════════════════════════════════════════════════════════════ */

/** Font size: desktop px, mobile px, plus the fluid CSS clamp between 375px and 1280px. */
function size(desktop: number, mobile: number, kind: Kind, note?: string) {
  return {
    desktop: v(desktop, kind, note),
    mobile: v(mobile, kind),
    fluid: fluid(mobile, desktop),
  };
}

/** CSS clamp that slides smoothly from `min` at 375px to `max` at 1280px. */
function fluid(min: number, max: number): string {
  const slope = (max - min) / (1280 - 375);
  const base = min - slope * 375;
  const r = (n: number) => Math.round(n * 100) / 100;
  return `clamp(${min}px, ${r(base)}px + ${r(slope * 100)}vw, ${max}px)`;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two hex colours, and whether it meets `min`. */
function check(label: string, a: string, b: string, min: number, decides?: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  const ratio = Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
  return { label, ratio, min, pass: ratio >= min, decides };
}
