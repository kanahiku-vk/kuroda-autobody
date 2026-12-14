import { blogPost } from './documents/blogPost';
import { contactPage } from './documents/contactPage';
import { onlineEstimatePage } from './documents/onlineEstimatePage';
import { siteNavigation } from './documents/siteNavigation';
import { contentPage } from './documents/contentPage';
import { homePage } from './documents/homePage';
import { locationPage } from './documents/locationPage';
import { pagePhotos } from './documents/pagePhotos';
import { siteNotice } from './documents/siteNotice';
import { ratingsBar } from './documents/ratingsBar';
import { testimonial } from './documents/testimonial';
import { jobOpening } from './documents/jobOpening';
import { lead } from './documents/lead';
import { formConfig } from './documents/formConfig';
import { formHelpOption } from './objects/formHelpOption';

/**
 * Sanity manages the homepage, location page, contact page and content-page (Our Story …) copy, the site-wide ratings bar and header & footer navigation, the blog and the customer testimonials shown on /reviews/ and the homepage.
 * Leads and forms are the standard `lead` and `formConfig` collections (shared by every project).
 * Other page copy and imagery live in the codebase (`src/data/`, `public/`).
 */
export const schemaTypes = [
  homePage,
  locationPage,
  contactPage,
  onlineEstimatePage,
  contentPage,
  ratingsBar,
  siteNotice,
  pagePhotos,
  siteNavigation,
  blogPost,
  testimonial,
  jobOpening,

  // --- PROJECT-SPECIFIC DOCUMENTS ---
  // Add a client's own document types here, and their sidebar entries in structure.ts.
  lead,
  formConfig,
  formHelpOption,
];
