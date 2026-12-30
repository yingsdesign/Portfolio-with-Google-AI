export type VisualWorkCategory = 'motion' | 'graphic';

export interface VisualWorkItem {
  id: string;
  title: string;
  category: VisualWorkCategory;
  formatLabel: string;
  year: string;
  client: string;
  tools: string;
  description: string;
  /** Preview image or animated GIF URL */
  image: string;
  /** Optional future MP4 / WebM URL (e.g. Cloudflare R2 / Stream) for crisp video playback */
  videoSrc?: string;
  /** Optional poster frame used when videoSrc is set or reduced motion is preferred */
  poster?: string;
  alt: string;
  aspect?: 'video' | 'square' | 'portrait' | 'wide';
  caseStudySlug?: string;
  externalUrl?: string;
  externalLabel?: string;
}

const WF = 'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/';

/**
 * Curated Graphic Design & Motion Graphics archive built from existing verified portfolio assets.
 * To upgrade any motion GIF to crisp MP4/WebM later, add `videoSrc` (e.g. from Cloudflare R2)
 * and an optional `poster` URL — the gallery automatically switches to <video>.
 */
export const VISUAL_WORKS: VisualWorkItem[] = [
  // Motion Graphics & Interaction Studies
  {
    id: 'drinkfill-customization-motion',
    title: 'Beverage Customization Micro-Interaction',
    category: 'motion',
    formatLabel: 'Motion Study · Kiosk UI',
    year: '2023–2024',
    client: 'Drinkfill / Aelen',
    tools: 'Figma · After Effects',
    description:
      'Guided drink discovery and flavor customization motion calibrated for vertical touchscreen kiosks within QT hardware limits.',
    image: `${WF}67514652c7cafa9231fa77be_662a22a4d83de5d990f0b561_Kiosk%2520feature%25201_1.gif`,
    alt: 'Animated beverage customization micro-interaction for Drinkfill kiosk',
    aspect: 'video',
    caseStudySlug: 'drinkfill',
  },
  {
    id: 'drinkfill-checkout-motion',
    title: 'Streamlined Checkout Confirmation',
    category: 'motion',
    formatLabel: 'Motion Study · Payment Flow',
    year: '2023–2024',
    client: 'Drinkfill / Aelen',
    tools: 'Figma · After Effects',
    description:
      'Step-by-step confirmation states designed to reduce transaction hesitation during physical self-service checkout.',
    image: `${WF}67514652c7cafa9231fa77a8_662a2f8054b5366ab59dbc67_Kiosk%2520feature%25202.gif`,
    alt: 'Animated checkout confirmation flow for Drinkfill kiosk',
    aspect: 'video',
    caseStudySlug: 'drinkfill',
  },
  {
    id: 'drinkfill-dispensing-motion',
    title: 'Bottle Placement & Dispensing Cue',
    category: 'motion',
    formatLabel: 'Physical-Digital Motion',
    year: '2023–2024',
    client: 'Drinkfill / Aelen',
    tools: 'Figma · After Effects · Illustrator',
    description:
      'Hardware-synced animation bridging digital screen prompts with real-world nozzle alignment and pouring progress.',
    image: `${WF}67514652c7cafa9231fa77ab_662a30c7d7f1dce51b02428d_Kiosk%2520feature%25201_4.gif`,
    alt: 'Animated bottle placement and dispensing progress visual cue',
    aspect: 'video',
    caseStudySlug: 'drinkfill',
  },
  {
    id: 'neesh-onboarding-motion',
    title: 'Onboarding & Topic Discovery Prototype',
    category: 'motion',
    formatLabel: 'Mobile Motion · iOS',
    year: '2022–2024',
    client: 'Neesh (Qrated Studio)',
    tools: 'Figma · Adobe Premiere',
    description:
      'Animated 5-step onboarding transition helping newcomers select familiar topics without facing 50+ identity tags upfront.',
    image: `${WF}67516ac9ba92a270e76b6b77_660e7b507bdf70ca6539565b_Untitled-1.gif`,
    alt: 'Animated onboarding and topic discovery sequence for Neesh iOS app',
    aspect: 'video',
    caseStudySlug: 'neesh',
  },
  {
    id: 'nwt-ar-placement-motion',
    title: 'Spatial Floor Calibration & 3D Placement',
    category: 'motion',
    formatLabel: 'AR Spatial Motion',
    year: '2022',
    client: 'Spectacular NWT · Flow Creative',
    tools: 'Adobe XD · After Effects',
    description:
      'Guided clear-space prompt and animated floor-plane targeting dots improving 3D scene anchoring during field usability tests.',
    image: `${WF}67512074050860a27865518b_6617a507423ff09b3959a881_Model%2520Placement.gif`,
    alt: 'Animated AR floor targeting dots and 3D model placement cue',
    aspect: 'video',
    caseStudySlug: 'nwt-ar-tour',
  },
  {
    id: 'chefling-drawer-motion',
    title: 'Expandable IoT Appliance Control Drawer',
    category: 'motion',
    formatLabel: 'Mobile Micro-Interaction',
    year: '2018',
    client: 'Chefling Inc.',
    tools: 'Sketch · Motion Study',
    description:
      'Bottom drawer micro-interaction letting home cooks monitor smart ovens and coffee makers without crowding recipe steps.',
    image: `${WF}67513eb6b56899e7106577ad_661db79626978f8a35f3a4a1_Streamlined%2520Control%2520Panel.gif`,
    alt: 'Animated expandable bottom control panel for Chefling smart kitchen app',
    aspect: 'video',
    caseStudySlug: 'chefling',
  },
  {
    id: 'chefling-timer-motion',
    title: 'Precision Time-Selector Popup',
    category: 'motion',
    formatLabel: 'Gesture & Feedback Motion',
    year: '2018',
    client: 'Chefling Inc.',
    tools: 'Sketch · Motion Study',
    description:
      'Tap-to-open precision duration picker replacing imprecise multi-hour drag sliders inside a compact cooking control tray.',
    image: `${WF}67513eb6b56899e7106577dc_661dbd1e5da8ad02a60fcf96_Time%2520adjusting%2520bar.gif`,
    alt: 'Animated precision time-selector popup for Chefling IoT app',
    aspect: 'video',
    caseStudySlug: 'chefling',
  },
  {
    id: 'chefling-safety-motion',
    title: 'Accidental Touch Prevention Pattern',
    category: 'motion',
    formatLabel: 'Safety Micro-Interaction',
    year: '2018',
    client: 'Chefling Inc.',
    tools: 'Sketch · Motion Study',
    description:
      'Intentional confirmation gesture thresholds protecting high-heat kitchen actions from wet or hurried accidental taps.',
    image: `${WF}67513eb6b56899e7106577a6_661dc136509b58a31fc68637_Accidental%2520Touch%2520Prevention%2520Design.gif`,
    alt: 'Animated accidental touch prevention interaction for Chefling smart oven controls',
    aspect: 'video',
    caseStudySlug: 'chefling',
  },
  {
    id: 'ixacademia-onboarding-motion',
    title: 'Try-Before-You-Buy Onboarding Sequence',
    category: 'motion',
    formatLabel: 'Web Product Motion',
    year: '2019',
    client: 'ixFintech · ixAcademia',
    tools: 'Figma · Sketch',
    description:
      'Preview-first onboarding flow introducing financial course content and token enrollment before requesting sign-up.',
    image: `${WF}67666b7951f47c4036928b77_66838bc3ceae8eb91758c10e_Sequence%252001_6.gif`,
    alt: 'Animated onboarding flow for ixAcademia financial learning platform',
    aspect: 'video',
    caseStudySlug: 'ixacademia',
  },
  {
    id: 'ixcircle-responsive-motion',
    title: 'Multi-Breakpoint Responsive Showcase',
    category: 'motion',
    formatLabel: 'Responsive Web Motion',
    year: '2018',
    client: 'ixFintech · ixCircle',
    tools: 'Sketch · Zeplin',
    description:
      'Interactive responsive walkthrough demonstrating fluid adaptation across desktop, tablet, and mobile viewports.',
    image: `${WF}66335238bcfcb0aa45833419_ixCircle_prototype.gif`,
    alt: 'Animated responsive prototype showing ixCircle across desktop, tablet, and mobile',
    aspect: 'video',
    caseStudySlug: 'ixcircle',
  },

  // Graphic Design, Visual Identity & Design Systems
  {
    id: 'graphic-lab-archive',
    title: 'Graphic Design, Posters & Brand Identity',
    category: 'graphic',
    formatLabel: 'Identity · Print · Typography',
    year: '2016–2026',
    client: 'Selected Client & Studio Work',
    tools: 'Illustrator · InDesign · Photoshop',
    description:
      'Swiss typography grids, editorial print systems, packaging explorations, and visual communication work spanning Taipei to Vancouver.',
    image: '/src/assets/images/play_graphic_lab_1795763192298.jpg',
    alt: 'Graphic design posters, editorial typography grids, and brand identity prints',
    aspect: 'video',
    externalUrl: 'https://shorturl.at/RMund',
    externalLabel: 'Full Graphic Archive',
  },
  {
    id: 'bluemeg-visual-system',
    title: 'BlueMeg Brand Motif & Visual System',
    category: 'graphic',
    formatLabel: 'Brand System · Color & UI',
    year: '2019',
    client: 'BlueMeg',
    tools: 'Sketch · Illustrator',
    description:
      'Geometric brand-"B" motif system paired with a trust-oriented blue palette and high-contrast orange call-to-action rules.',
    image: `${WF}675143d9396a243621c15dbc_661b4586bd5832badf584eae_Style%2520Guide%2520%2526%2520Visaul%2520System.jpeg`,
    alt: 'BlueMeg style guide showing geometric brand B motif, color system, and UI elements',
    aspect: 'video',
    caseStudySlug: 'bluemeg',
  },
  {
    id: 'ixcircle-ecosystem-infographic',
    title: 'HK Startup Ecosystem Visual Infographic',
    category: 'graphic',
    formatLabel: 'Information Design · Editorial',
    year: '2018',
    client: 'ixFintech · ixCircle',
    tools: 'Illustrator · Sketch',
    description:
      'Structured visual infographic translating Hong Kong’s startup ecosystem relationships into scannable bilingual hierarchy.',
    image: `${WF}6631d3f90456fb94177a9dd3_HongKong_startup_ecosystem%20EN.jpg`,
    alt: 'Hong Kong startup ecosystem infographic and information hierarchy poster',
    aspect: 'video',
    caseStudySlug: 'ixcircle',
  },
  {
    id: 'ixcircle-campaign-banners',
    title: 'Multi-Format Campaign Banner Kit',
    category: 'graphic',
    formatLabel: 'Art Direction · Digital Ads',
    year: '2018',
    client: 'ixFintech · ixCircle',
    tools: 'Photoshop · Illustrator',
    description:
      'Unified digital campaign banner family engineered across web, social, and event promotion ratios for Guangzhou tour launch.',
    image: `${WF}663334e1a573c057060bda34_Marketing_banners.jpg`,
    alt: 'Multi-size digital promotional marketing banners for ixCircle',
    aspect: 'video',
    caseStudySlug: 'ixcircle',
  },
  {
    id: 'drinkfill-style-guide',
    title: 'Drinkfill Kiosk Visual Style Guide',
    category: 'graphic',
    formatLabel: 'Visual System · Hardware UI',
    year: '2023–2024',
    client: 'Drinkfill Beverage Ltd.',
    tools: 'Figma · Illustrator',
    description:
      'Unified typography, contrast palette, icon language, and button specifications calibrated for bright physical kiosk screens.',
    image: `${WF}67514651c7cafa9231fa7770_662ae69ba452013b29d4a936_Screenshot%25202024-04-25%2520at%25204.18.31%25E2%2580%25AFPM.png`,
    alt: 'Drinkfill kiosk visual style guide and design system specification sheet',
    aspect: 'video',
    caseStudySlug: 'drinkfill',
  },
  {
    id: 'ixcircle-reconstructed-guide',
    title: 'Reconstructed Brand & Component Guide',
    category: 'graphic',
    formatLabel: 'Visual Governance · Style Guide',
    year: '2018',
    client: 'ixFintech · ixCircle',
    tools: 'Sketch · Zeplin',
    description:
      'Reverse-engineered typography, spacing, and cross-cultural color documentation restoring visual consistency across tri-lingual pages.',
    image: `${WF}6631dd08653619dff7422cf9_ixCircle_Style%20Guide.png`,
    alt: 'Reconstructed ixCircle style guide and component documentation sheet',
    aspect: 'video',
    caseStudySlug: 'ixcircle',
  },
  {
    id: 'chefling-style-guide',
    title: 'Chefling Smart Kitchen Style Guide',
    category: 'graphic',
    formatLabel: 'Visual System · Mobile UI',
    year: '2018',
    client: 'Chefling Inc.',
    tools: 'Sketch · Zeplin',
    description:
      'Compact visual language balancing culinary photography warmth with high-contrast appliance control indicators.',
    image: `${WF}67513eb6b56899e7106577fa_661ced1d51b339285cc0b68e_0.Style_guide.jpeg`,
    alt: 'Chefling smart kitchen visual style guide',
    aspect: 'video',
    caseStudySlug: 'chefling',
  },
  {
    id: 'ixacademia-system-sheet',
    title: 'Modular FinTech Symbol & Graphic Library',
    category: 'graphic',
    formatLabel: 'Design System · Iconography',
    year: '2019',
    client: 'ixFintech · ixAcademia',
    tools: 'Figma · Sketch',
    description:
      'Reusable visual symbols, badge graphics, and interface components extending the ixFintech brand into EdTech.',
    image: `${WF}67666ade195b9993a403686a_6684c3196b541c2e67adb6d1_ixAcademia_components%2520%2526%2520symbol.png`,
    alt: 'Modular design system components and symbols for ixAcademia',
    aspect: 'video',
    caseStudySlug: 'ixacademia',
  },
];
