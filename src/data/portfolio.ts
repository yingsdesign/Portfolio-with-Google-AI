import { CASE_STORY_BLOCKS, type CaseStoryBlock, type StoryRun } from './caseStories';

export type { CaseStoryBlock, StoryRun };

export interface CaseGalleryItem {
  url: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  index: string;
  featured?: boolean;
  device: 'laptop' | 'pad' | 'phone';
  deviceLabel: string;
  ticketTitle: string;
  ticketRows: [string, string, string];
  diveKey: string;
  diveDesc: string;
  title: string;
  subtitle: string;
  eyebrow?: string;
  metaLine?: string;
  summaryLabel?: string;
  domain: string;
  client: string;
  role: string;
  scope?: string;
  users?: string;
  team?: string;
  tools: string;
  year: string;
  image: string;
  detailImage: string;
  diveImage?: string;
  imageAlt: string;
  figmaUrl?: string;
  figmaLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  summary: string;
  highlights: { label: string; value: string; detail?: string; compactValue?: string }[];
  problem: string;
  research: string;
  solution: string[];
  reflection: string[];
  deliverables: string[];
  gallery: CaseGalleryItem[];
  storyBlocks: CaseStoryBlock[];
}

export interface PlayItem {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  image?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  engagement?: string;
  liveUrl?: string;
  liveLabel?: string;
  focus: string;
}

export const RESUME_CONFIG = {
  /**
   * Drop your exported PDF into `/public/resume/Ying-Lai-Resume.pdf`
   * and change `available` to `true` to enable direct PDF viewing/download.
   */
  available: false,
  url: '/resume/Ying-Lai-Resume.pdf',
  label: 'Resume (PDF)',
} as const;

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const WF = 'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/';

export const DIVE_ASSETS = {
  plate: '/assets/hero_plate.jpg',
  badge:
    'https://images.higgs.ai/?default=1&output=webp&url=' +
    encodeURIComponent(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png') +
    '&w=1200&q=85',
  trans: '/assets/aistudio/Woman_interacting_with_laptop_776d29c6_67e09a65.mp4',
};

const RAW_CASE_STUDIES: Omit<CaseStudy, 'storyBlocks'>[] = [
  {
    id: 'upmeals',
    slug: 'upmeals',
    index: '01',
    featured: true,
    device: 'laptop',
    deviceLabel: 'LAPTOP',
    ticketTitle: 'UPMEALS OS',
    ticketRows: ['B2B SAAS · IA', '40% EFFICIENCY', 'MAR 2025'],
    diveKey: '01 / UPMEALS OS',
    diveDesc:
      '— restructured a fragmented food operations portal around user roles, reporting a 40% aggregate workflow efficiency lift.',
    title: 'UpMeals OS: From a Fragmented Admin Portal to a Role-Aware Operations Platform',
    subtitle:
      'I restructured a multi-role food operations platform around the work its users actually do, and users described the result as "less overwhelming."',
    eyebrow:
      'Senior UI/UX Designer / Consultant · B2B SaaS · Information Architecture · Design Systems · Accessibility',
    metaLine: 'Dec 2024 – Mar 2025 · Case study updated December 2026',
    summaryLabel: 'The 30-second version',
    domain: 'B2B SaaS · Operations Platform',
    client: 'UpMeals Technology · Food Operations SaaS',
    role: 'Senior UI/UX Designer / Consultant',
    scope: 'End-to-end redesign of the UpMeals OS admin platform',
    users: 'Admins, Managers, Kitchen Staff',
    team: 'Product Manager, Developers, Operations Stakeholders',
    tools: 'Figma, FigJam, Slack, Adobe Suite',
    year: 'Dec 2024 — Mar 2025',
    image: `${WF}6b058101d8e59d67516128c4_Upmeal%20OS%20cover.jpg`,
    detailImage: `${WF}68a2e1671b16ba25d4010a14_Dashboard%20-%20Approved%20Feb%204%202025.jpg`,
    imageAlt: 'UpMeals OS redesigned role-aware operations dashboard and cover',
    figmaUrl:
      'https://www.figma.com/design/0rzYB8Ve0t2vS1uMYumzTr/Upmeals-OS?node-id=0-1&t=uNJF2dsQjCWQrELF-1',
    figmaLabel: 'Open UpMeals OS Figma File',
    summary:
      'I restructured a multi-role food operations platform around the work its users actually do, and users described the result as "less overwhelming."',
    highlights: [
      {
        label: 'Workflow Efficiency',
        value: '40% improvement',
        detail: 'in workflow efficiency across multiple workflows, per internal reporting (aggregate indicator, not a direct task-time measurement)',
        compactValue: '40% Workflow Efficiency',
      },
      {
        label: 'Qualitative Error Feedback',
        value: 'Fewer errors',
        detail: 'test users qualitatively reported making noticeably fewer mistakes',
        compactValue: 'Fewer Reported Errors',
      },
      {
        label: 'Research & Audit',
        value: '12+ · 40+ · 10',
        detail: '12+ stakeholder interviews · 40+ usability and accessibility issues found · 10 prototype sessions (overlapping cohorts)',
        compactValue: '12+ Interviews · 40+ Issues · 10 Sessions',
      },
      {
        label: 'Delivery Cadence',
        value: '3–5 days',
        detail: "from completed design to production, the team's typical cadence",
        compactValue: '3–5 Days Design-to-Prod',
      },
    ],
    problem:
      'Dense screens, unclear actions, and no clear feedback on whether a save had worked left users overwhelmed. New roles, SKUs, and reporting needs had nowhere to fit.',
    research:
      'I interviewed 12+ stakeholders, audited the product for usability and accessibility (40+ issues, including keyboard traps and contrast failures), and benchmarked ClickUp, Mailchimp, Notion, and Asana.',
    solution: [
      'Simplify how the system is presented, not what it can do — reorganizing the platform into Dashboard · Meals · Orders · Users · Settings with role-aware dashboards and progressive disclosure.',
      'Adapted Untitled UI and extended the design system with WCAG 2.1 AA enterprise tables, bulk actions, inline editing, Production Sequence Editor, and AI-driven predictive alerts.',
      'Validated prototypes with 10 participants, simplified overwhelming cost tables, and shipped annotated specs with Figma Dev Mode tokens and weekly accessibility QA.',
    ],
    reflection: [
      'Complexity in SaaS comes from the relationships between features, roles, information, and workflows, not from the number of screens. Making the underlying system easier to understand is what makes software easier to use.',
    ],
    deliverables: [
      'Heuristic & WCAG 2.1 AA Audit (40+ Issues)',
      '5-Area Role-Aware IA & Progressive Disclosure',
      'Adapted Untitled UI + UpMeals Design System',
      'Annotated Specs, Comparison Decks & Weekly A11y QA',
    ],
    gallery: [
      {
        url: `${WF}68a2c45777af4feb18d535f1_Screenshot%202025-08-17%20at%2011.12.09%E2%80%AFPM.png`,
        caption: 'Ingredient view before and after redesign',
      },
      {
        url: `${WF}68a2a302072e0fa8cb4799ae_Screenshot%202025-08-17%20at%208.50.04%E2%80%AFPM.png`,
        caption: 'Heuristic and accessibility audit findings.',
      },
      {
        url: `${WF}68a2d6b931297cf865b8286b_Top%20bar%20research.jpg`,
        caption: 'Previous navigation beside the new five-area structure.',
      },
      {
        url: `${WF}68a2e1671b16ba25d4010a14_Dashboard%20-%20Approved%20Feb%204%202025.jpg`,
        caption: 'Three role dashboards.',
      },
      {
        url: `${WF}68a2c341ccfcae2e34db5e50_Screenshot%202025-08-17%20at%2011.07.27%E2%80%AFPM.png`,
        caption: 'Original Untitled UI component beside the adapted UpMeals version.',
      },
      {
        url: `${WF}68a2d3309189275cba238456_Details%20Editing.jpg`,
        caption: 'Cost table before and after testing.',
      },
      {
        url: `${WF}68a2d2a95aa2b48f42641d01_Worklist%20-%20With%20editable%20par.jpg`,
        caption: 'Annotated screens for core workflows, led by the Production Sequence Editor.',
      },
      {
        url: `${WF}68a2cc3571fa1ad775a0b63c_Screenshot%202025-08-17%20at%2011.45.44%E2%80%AFPM.png`,
        caption: 'Annotated handoff specs, Dev Mode token mapping, and weekly accessibility QA.',
      },
    ],
  },
  {
    id: 'drinkfill',
    slug: 'drinkfill',
    index: '02',
    featured: true,
    device: 'pad',
    deviceLabel: 'VERTICAL KIOSK PAD',
    ticketTitle: 'DRINKFILL UI',
    ticketRows: ['CONNECTED KIOSK', '+11% PURCHASE', '2023–2024'],
    diveKey: '02 / DRINKFILL KIOSK',
    diveDesc:
      '— sole designer revamping touchscreen dispensing & checkout UX within QT hardware constraints, lifting purchases 11%.',
    title: 'Drinkfill / Aelen — Beverage Kiosk Revamp',
    subtitle: 'Elevating physical-to-digital touchscreen UI/UX for automated dispensing machines in retail & offices.',
    domain: 'Connected Hardware · Kiosk UI/UX',
    client: 'Drinkfill Beverage Ltd. · Connected Kiosk (B2B/B2C)',
    role: 'Sole UI/UX, Graphic & Motion Designer',
    tools: 'Figma, Adobe After Effects, Illustrator, Photoshop',
    year: '2023 — 2024',
    image: `${WF}6625ce711cf506aed536008a_Drinkfill_KIOSK_cover.jpg`,
    detailImage: `${WF}662b651bfba923b8dd379e1b_Kiosk%20feature%201_7.gif`,
    diveImage: `${WF}67514652c7cafa9231fa77be_662a22a4d83de5d990f0b561_Kiosk%2520feature%25201_1.gif`,
    imageAlt: 'Drinkfill / Aelen kiosk UI cover and interactive feature motion preview',
    figmaUrl:
      'https://www.figma.com/design/gRhTlzSqxgiEKYIO1YInT9/Kiosk-UI?node-id=0-1&t=Zb8MVXroGcuNQpuj-1',
    figmaLabel: 'Open Kiosk UI Figma File',
    liveUrl: 'https://yingdesign.medium.com/kiosk-user-interface-ui-design-notes-for-ya-4b58a03240bb',
    liveLabel: 'Kiosk UI Notes on Medium',
    summary:
      'As the sole designer revamping Drinkfill’s beverage-dispensing kiosk from scratch within QT software and hardware engineering constraints, streamlined product selection, customization, payment, and physical dispensing cues—resulting in an 11% increase in purchasing conversion.',
    highlights: [
      { label: 'Business Impact', value: '+11% Purchasing Rate' },
      { label: 'Architecture', value: 'QT Hardware & Touch Flow' },
      { label: 'Benchmarks', value: 'Bevi · Freestyle · Algramo' },
    ],
    problem:
      'First-time office workers and campus students felt intimidated by the legacy kiosk interface, encountering flat visual hierarchy, unclear bottle placement and dispensing cues, and high bounce rates during payment.',
    research:
      'Benchmarked physical-digital beverage and self-service leaders (Bevi, Coca-Cola Freestyle, Algramo, Starbucks, Chatime, IKEA), ran annotated rapid sketching workshops with QT software/hardware engineers and marketing, and aligned visual decisions through three distinct client design directions.',
    solution: [
      'Crafted a cohesive visual identity and monochromatic palette with intuitive visual cues for drink selection, flavor/ice customization, and pricing clarity.',
      'Simplified payment and dispensing confirmation into step-by-step micro-animations that guide physical bottle placement and eliminate transaction hesitation.',
      'Authored a comprehensive Figma UI Style Guide, button configurations, icon system, and full UI flow calibrated to real QT framework limits for rapid developer handoff.',
    ],
    reflection: [
      'Strategic Prioritization Amidst Constraints: Cataloged advanced payment shortcuts for post-MVP releases while shipping high-impact UX wins within QT engineering bandwidth.',
      'Presenting 3 Structured Directions: Framing options around company goals, user clarity, and brand identity eliminated stakeholder deadlocks and accelerated sign-off.',
      'Interdisciplinary Hardware Sync: Close iteration with software, hardware, and marketing ensured copy, motion timing, and physical nozzle cues worked in unison.',
    ],
    deliverables: [
      'Categorized Mood Board & Competitive Benchmark',
      'Hardware-Aligned Sketches & UI Flow',
      'Kiosk UI, Motion Micro-interactions & Video',
      'Comprehensive Figma Style Guide & Asset System',
    ],
    gallery: [
      {
        url: `${WF}67514651c7cafa9231fa777f_66275614cfe832384faaaaa3_Screenshot%25202024-04-22%2520at%252011.32.09%25E2%2580%25AFPM.png`,
        caption: 'Categorized mood board benchmarking Bevi, Coca-Cola Freestyle & self-service kiosks',
      },
      {
        url: `${WF}67514651c7cafa9231fa7756_66278fbd8224c57e4d24683c_Screenshot%25202024-04-23%2520at%25203.38.38%25E2%2580%25AFAM.png`,
        caption: 'Cohesive monochromatic color palette engineered for physical screen readability',
      },
      {
        url: `${WF}67514651c7cafa9231fa7794_6628dfedc1482560a490223d_Sketch_Kiosk.jpeg`,
        caption: 'Rapid annotated kiosk sketches aligning QT engineers, hardware & marketing teams',
      },
      {
        url: `${WF}67514652c7cafa9231fa77c2_662a2375c9dd752ec739b0cf_Product%2520Selection.jpeg`,
        caption: 'Redesigned beverage selection & customization interface reducing first-time intimidation',
      },
      {
        url: `${WF}67514652c7cafa9231fa77be_662a22a4d83de5d990f0b561_Kiosk%2520feature%25201_1.gif`,
        caption: 'Motion study: guided drink discovery & flavor customization micro-interaction',
      },
      {
        url: `${WF}67514652c7cafa9231fa77a8_662a2f8054b5366ab59dbc67_Kiosk%2520feature%25202.gif`,
        caption: 'Motion study: streamlined checkout confirmation within QT system constraints',
      },
      {
        url: `${WF}67514652c7cafa9231fa77ab_662a30c7d7f1dce51b02428d_Kiosk%2520feature%25201_4.gif`,
        caption: 'Motion study: animated bottle placement & real-time beverage dispensing progress',
      },
      {
        url: `${WF}67514651c7cafa9231fa7782_6628802e9f16b51d38780705_Screenshot%25202024-04-23%2520at%25208.41.27%25E2%2580%25AFPM.png`,
        caption: 'End-to-end kiosk UI flow mapping state transitions across stakeholders and developers',
      },
      {
        url: `${WF}67514651c7cafa9231fa7770_662ae69ba452013b29d4a936_Screenshot%25202024-04-25%2520at%25204.18.31%25E2%2580%25AFPM.png`,
        caption: 'Unified Kiosk Style Guide & Design System for engineering & marketing continuity',
      },
    ],
  },
  {
    id: 'neesh',
    slug: 'neesh',
    index: '03',
    featured: true,
    device: 'phone',
    deviceLabel: 'IOS PHONE',
    ticketTitle: 'NEESH APP',
    ticketRows: ['0→1 APP STORE', '90.31% SUS', '2022–2026'],
    diveKey: '03 / NEESH APP',
    diveDesc:
      '— 0→1 iOS app launched on the App Store in ~3.5 mos; scoped 30→20 screens & scored 90.31% SUS (Test #3, n=25 tests across 3 rounds).',
    title: 'Neesh — LGBTQ2S+ Community Mobile App',
    subtitle: 'An affirming 0→1 iOS space where LGBTQ2+ individuals share lived stories, reduce isolation, and find belonging.',
    domain: 'Social Impact · Mobile iOS',
    client: 'Qrated Studio Inc. · Social Impact Mobile',
    role: 'Founder, Product Owner & Design Lead',
    tools: 'Figma, FigJam, Adobe Premiere, Notion, ClickUp',
    year: '2022 — 2026',
    image: `${WF}68e742dfa61d1ace81e10709_Header%20Image_neesh.jpg`,
    detailImage: `${WF}662b94d5eaa3804078ae5c35_Neesh%20Walk%20through.gif`,
    imageAlt: 'Neesh LGBTQ2+ mobile app cover and interactive prototype walkthrough',
    figmaUrl:
      'https://www.figma.com/design/SPH3nNBCqxiwgq9PHln6Uj/Neesh---Capstone--Updated_2023-2024-?node-id=1346-22716&t=VQPYZwrVlpcMfRFG-1',
    figmaLabel: 'Open Neesh Figma File',
    liveUrl: 'https://subsequent-yuzu-309.notion.site/Product-Requirement-Document-114c701c2593483c87e09a99e4eb4ee6?pvs=4',
    liveLabel: 'Notion PRD',
    summary:
      'Led from ideation to an Apple App Store launch in ~3.5 months at Centre for Digital Media & Qrated Studio Inc. Coordinated a cross-functional team of 10+ contributors via Notion PRDs, scoped a crisp 20-screen v1 MVP prioritizing peer support over dating, and validated at 90.31% SUS (Test #3) across 25 moderated usability tests (3 rounds) and 19 accessibility checks.',
    highlights: [
      {
        label: 'Usability & Launch',
        value: '90.31% SUS · App Store (~3.5 mos)',
        detail: 'Measured in prototype Test #3 alongside v1.0 Apple App Store release',
        compactValue: '90.31% SUS (Test #3) · 3.5-Mo Launch',
      },
      { label: 'MVP Scope Cut', value: '30→20 Screens · 10→5 Onboarding' },
      {
        label: 'Moderated Validation',
        value: '25 Tests (3 Rounds) · 19 A11y Checks',
        compactValue: '25 Tests (3 Rounds) · 19 A11y Checks',
      },
    ],
    problem:
      '42% of queer youth seriously considered attempting suicide even in 2021, yet existing LGBTQ2+ apps skew toward dating or hookups rather than safe, everyday peer stories—while early prototypes risked overwhelming newcomers with 50+ identity tags and 10-step onboarding.',
    research:
      'Led 9 user insight interviews in the opening two weeks to synthesize 3 personas (Reza, Alex, Filip representing closeted newcomers, transitioning trans students, and out-to-friends athletes), then ran 3 moderated testing rounds (25 tests total) and 19 accessibility audits.',
    solution: [
      'Cut v1 scope decisively to ship in 3.5 months: aligned two engineering squads via a structured Notion PRD, FigJam user flows, and SMART goals to ship a focused 20-screen MVP (down from 30+) and trimmed onboarding from 10 screens to 5.',
      'Solved onboarding cognitive overload via progressive disclosure: replaced a flat 50-term identity list with popular topics upfront for instant 1-tap selection, tucking deeper identity tags behind an optional opt-in trigger.',
      'Architected low-anxiety community rooms and iterated 4 IA flows across 10 Figma prototypes, steering v1.0 through engineering handoff to a live Apple App Store release.',
    ],
    reflection: [
      'Earn Scope Through Shipping: Launching a concise 20-screen v1 MVP enabled fast real-world iteration rather than maintaining bloated unused screens.',
      'Clarity Over Exhaustiveness: Letting newcomers pick 1–2 familiar topics before optionally exploring 50+ tags preserved inclusion without causing day-one drop-off.',
      'PRD-Driven Engineering Empathy: Combining Notion PRDs, visual assets, and SMART goals empowered student & external dev teams to take ownership and ship reliably.',
    ],
    deliverables: [
      '3 Research Personas (Reza · Alex · Filip)',
      'Notion PRD & FigJam Dev User Flows',
      'MVP Scope & 5-Step Onboarding Flow',
      'App Store Launch · 90.31% SUS',
    ],
    gallery: [
      {
        url: `${WF}67516ac9ba92a270e76b6bb8_6608ddcc2a64b123bed7fdd0_persona1.jpeg`,
        caption: 'Persona 1/3 — Reza (34, newcomer seeking anonymous, low-friction peer reassurance)',
      },
      {
        url: `${WF}67516ac8ba92a270e76b6b70_6608e03ab7bf7090955bbfc2_persona2.jpeg`,
        caption: 'Persona 2/3 — Alex (27, trans student navigating healthcare resources & authentic community)',
      },
      {
        url: `${WF}67516ac9ba92a270e76b6bc1_660914a3ddcc6311b3c2ebea_persona3.jpeg`,
        caption: 'Persona 3/3 — Filip (21, athlete seeking relatable queer peer stories outside dating apps)',
      },
      {
        url: `${WF}67516ac8ba92a270e76b6b6d_66091a57eef4f37b60f17161_paper%2520prototyping2.jpeg`,
        caption: 'Rapid paper prototyping workshop validating core navigation concepts early',
      },
      {
        url: `${WF}67516ac8ba92a270e76b6b73_66091d428f15f22593f475c1_Bullseye.jpeg`,
        caption: 'Bullseye prioritization matrix narrowing 30+ candidate features down to a 20-screen v1 MVP',
      },
      {
        url: `${WF}67516ac9ba92a270e76b6b77_660e7b507bdf70ca6539565b_Untitled-1.gif`,
        caption: 'Animated onboarding & topic discovery motion prototype',
      },
      {
        url: `${WF}67516ac9ba92a270e76b6b7a_660a38e6d4cb0876d072448d_Features.jpeg`,
        caption: 'Final v1 Product Key Features & IA Architecture handed off to iOS engineering',
      },
    ],
  },
  {
    id: 'tourism-ar-game',
    slug: 'nwt-ar-tour',
    index: '04',
    featured: false,
    device: 'phone',
    deviceLabel: 'AR MOBILE',
    ticketTitle: 'NWT AR TOUR',
    ticketRows: ['AR WALKING TOUR', '9 USER TESTS', '2022'],
    diveKey: '04 / NWT AR TOUR',
    diveDesc:
      '— pitched and prototyped a 3D smartphone AR walking tour for Northwest Territories tourism across 3 iterations & 9 usability tests.',
    title: 'NWT AR Walking Tour — Immersive Tourism Experience',
    subtitle: 'Designing an interactive mobile AR walking tour to inspire young Canadian travelers to explore the Northwest Territories.',
    domain: 'AR / 3D Spatial UX · Tourism',
    client: 'Spectacular Northwest Territories & Flow Creative',
    role: 'UI/UX & AR Designer · UI Engineer · Animator',
    tools: 'Adobe XD, After Effects, Illustrator, TestFlight',
    year: '2022',
    image: `${WF}662f7a78a809dc1922caeac9_AR_tour_cover.jpg`,
    detailImage: `${WF}67512074050860a278655188_6613a189e8b895f732721eb2_AR%2520tour%2520-%2520final%2520walk%2520through_1.gif`,
    imageAlt: 'Northwest Territories AR walking tour mobile game cover and animated walkthrough',
    summary:
      'Among 10 product concepts pitched from 0→1 to Spectacular Northwest Territories & Flow Creative, my AR Walking Tour proposal was unanimously selected. Built through TestFlight, tested in 9 moderated 30-minute usability sessions, and refined into a 3rd-generation AR UX spec using KFC (Keep · Fix · Change) synthesis.',
    highlights: [
      { label: 'Concept Selection', value: 'Selected #1 of 10 Pitches' },
      { label: 'Testing & Synthesis', value: '9 Tests · KFC Matrix' },
      { label: 'Spatial Iteration', value: '3 AR Prototype Versions' },
    ],
    problem:
      'While the Northwest Territories is famous for the aurora, few young experience seekers in western Canada know what the region offers year-round—and traditional print or web tourism campaigns fail to convey real physical scale and immersion.',
    research:
      'Studied Apple, Google ARCore, and Unity spatial UX guidelines; built personas and 3D scene route maps; collaborated with developers on ARRaycastManager & ARCore depth calibration; and moderated 9 in-person/field usability tests (30 min each) categorized via priority dot-voting and a Keep·Fix·Change (KFC) framework.',
    solution: [
      'Smart Spatial Navigation Cues: Added an animated directional cue that stays out of the way while exploring, appearing automatically only if a traveler cannot locate the next scene within 15–30 seconds.',
      'Tap-to-Toggle Immersive Controls: Testing revealed small mobile screens felt cluttered over 3D scenes—introduced full-screen tap-to-hide/reveal secondary UI tips so travelers can inspect wildlife and scenery cleanly.',
      'Guided Floor Calibration & Model Placement: Replaced vague text instructions with an explicit clear-space prompt and live floor-plane targeting dots before anchoring the opening 3D scene.',
    ],
    reflection: [
      'Spatial Engineering Literacy: Understanding Unity/ARCore measurement APIs (ARRaycastManager, depth images) directly shapes realistic virtual-to-physical UX tolerances.',
      'Early Cultural & Client Alignment: Navigating early ethical scope pivots around Northern culture reinforced validating client sensitivities upfront within a 2.5-month timeline.',
      'Structured KFC Prioritization: Turning raw usability observations into Keep / Fix / Change buckets kept the 3rd-version spec razor-focused on real user friction.',
    ],
    deliverables: [
      'AR UX Guidelines & Animal-Guide Storyboard',
      '1st–3rd Version Wireframes & Spatial Prototypes',
      '9 Moderated Field Usability Tests & KFC Analysis',
      'AR Interaction Specs & Next-Phase Test Plan',
    ],
    gallery: [
      {
        url: `${WF}67512073050860a2786550e3_660fcc17335a27719eaf3076_Persona_AR.jpeg`,
        caption: 'Target Persona — Young Western Canadian Experience Seeker',
      },
      {
        url: `${WF}67512073050860a2786550e0_660fcf02c167b01905a4b9aa_User%2520flow.jpeg`,
        caption: 'End-to-end AR walking tour user flow from space setup to multi-scene exploration',
      },
      {
        url: `${WF}67512073050860a278655110_661317caff3fd2e80be554f0_Quick%2520sketch_Instruction%2520UI.jpeg`,
        caption: 'Quick spatial UI sketches for onboarding instructions and HUD hierarchy',
      },
      {
        url: `${WF}67512073050860a2786550dd_660fcfb7ad726e1e59e36019_Quick%2520sketch_QR%2520code%2520spots.jpeg`,
        caption: 'Physical QR trigger spot concepts connecting real-world markers to AR scenes',
      },
      {
        url: `${WF}67512073050860a2786550e6_661339c05902f9c02fa14f38_Route%2520Map.jpeg`,
        caption: 'Spatial scene route map pacing guided storytelling across seasonal zones',
      },
      {
        url: `${WF}67512074050860a278655148_6613a381f1c096d672a81fd7_User%2520test%2520%25231.jpeg`,
        caption: 'Moderated AR usability testing session #1 observing onboarding & spatial orientation',
      },
      {
        url: `${WF}67512074050860a278655151_6613a66a0a5b1afe7f8f3344_Analysis%2520activity%2520-%2520Categorize.jpeg`,
        caption: 'Facilitator & observer affinity synthesis categorizing positive/negative findings with priority voting',
      },
      {
        url: `${WF}67512074050860a278655185_6613a6aad84f1696cde07abe_KFC.jpeg`,
        caption: 'Keep · Fix · Change (KFC) prioritization matrix driving the 3rd UI/UX iteration',
      },
      {
        url: `${WF}67512074050860a2786551bf_6617a70b4866110fad28ab76_2nd%2520prototype1.jpeg`,
        caption: 'Before — 2nd prototype lacked contextual wayfinding when users looked away from the next scene',
      },
      {
        url: `${WF}67512074050860a278655142_6617a6de3034f895bf0cedd4_Final%2520prototype1.jpeg`,
        caption: 'After — Time-triggered subtle animated navigation cue guiding lost users back on path',
      },
      {
        url: `${WF}67512074050860a27865514b_6617a620c313ffcd0cec36d8_2nd%2520prototype2.jpeg`,
        caption: 'Before — Persistent HUD overlays crowded small mobile viewports during scene immersion',
      },
      {
        url: `${WF}67512074050860a27865513f_6617a618a515db1da254e8c5_Final%2520prototype2.jpeg`,
        caption: 'After — Clean secondary tips & tap-anywhere toggle giving travelers full viewport control',
      },
      {
        url: `${WF}67512074050860a27865514e_6617a539a5389eb09aa13be4_2nd%2520prototype3.jpeg`,
        caption: 'Before — Unclear floor targeting caused failed model taps during testing',
      },
      {
        url: `${WF}67512074050860a27865518b_6617a507423ff09b3959a881_Model%2520Placement.gif`,
        caption: 'After — Guided clear-space check and floor plane dots for confident 3D model placement',
      },
    ],
  },
  {
    id: 'bluemeg',
    slug: 'bluemeg',
    index: '05',
    featured: false,
    device: 'laptop',
    deviceLabel: 'WEB SAAS',
    ticketTitle: 'BLUEMEG UX',
    ticketRows: ['B2B REGISTRATION', '76% DROP-OFF FIX', '2019'],
    diveKey: '05 / BLUEMEG B2B',
    diveDesc:
      '— redesigned a high-friction B2B company registration & checkout funnel suffering a ~76% early drop-off rate.',
    title: 'BlueMeg — B2B One-Stop Registration Redesign',
    subtitle: 'Restructuring multi-step corporate onboarding and checkout UX to resolve a ~76% jump-out rate.',
    domain: 'B2B SaaS · Conversion Funnel',
    client: 'BlueMeg · Corporate Incorporation SaaS',
    role: 'UI/UX, Interaction & Visual Designer',
    tools: 'Sketch, Zeplin, Draw.io',
    year: '2019',
    image: `${WF}662e3bca50c00927c4c88cc6_Bluemeg_cover.jpg`,
    detailImage: `${WF}675143d9396a243621c15d97_661b35308bda4a590a4eeea3_Order%2520Form.jpeg`,
    imageAlt: 'BlueMeg B2B company registration and checkout redesign',
    summary:
      'Redesigned BlueMeg’s online company-incorporation registration and payment journey—tackling a ~76% early bounce rate through competitive benchmarking, step consolidation, interactive company-name preview hooks, security guarantees, and a bright-blue + contrasting-orange visual system.',
    highlights: [
      { label: 'Target Friction', value: '~76% Bounce Funnel' },
      { label: 'Flow Optimization', value: '3→1 Entry Step + Sticky Summary' },
      { label: 'Brand Direction', value: '3 Visual System Options' },
    ],
    problem:
      'Quantitative funnel analytics showed ~76% of prospective founders abandoning registration on the 1st or 2nd screen due to fragmented multi-page jumps, dark/tedious visual hierarchy, weak CTAs, hidden pricing breakdown, and lack of security reassurance around sensitive personal documents.',
    research:
      'Audited the legacy Welcome, Payment, and Order Confirmation screens; benchmarked high-converting B2B SaaS & legal incorporation services; and mapped full User Stories, Functional Maps, Flow Charts, and Information Architecture to locate drop-off triggers.',
    solution: [
      'Consolidated 3 fragmented entry pages (Introduction, Get Started, Country Selection) into a single scannable entry experience with top header navigation and unmistakable primary CTAs.',
      'Designed an interactive company-name preview hook inside the Order Form, pre-expanded the core recommended plan, and added a persistent floating order summary showing country, user type, coupon field, one-time fee, annual fee, and total cost.',
      'Elevated checkout trust with security assurances, visual card/payment graphics, and a refreshed bright-blue + brand-"B" motif system paired with high-contrast orange CTAs (plus 3 tailored visual direction options for rapid executive sign-off).',
    ],
    reflection: [
      'Engineering Architecture Awareness: Discovered late that the backend enforced a strict two-step technical boundary—proving designers must align flow consolidation early with engineering constraints.',
      'Options Accelerate Alignment: Presenting three distinct visual & color schemes sparked faster stakeholder decisions and cut back-and-forth revision costs.',
      'Trust Signals Convert: Surfacing transparent fee breakdowns and security badges directly beside personal-info inputs is essential in B2B financial flows.',
    ],
    deliverables: [
      'Funnel Audit & Competitive Mood Board',
      'Information Architecture & UI Flow Specs',
      'Wireframes & Interactive Order/Checkout UI',
      'Style Guide & 3 Executive Visual Directions',
    ],
    gallery: [
      {
        url: `${WF}675143d9396a243621c15d88_661afa4f0e5f306f0bf58bb5_Before1.jpeg`,
        caption: 'Before — Legacy Welcome page with fragmented layout and low-contrast CTAs',
      },
      {
        url: `${WF}675143d9396a243621c15dc9_661af9efce69af0c08ad149f_Before2.jpeg`,
        caption: 'Before — Legacy Payment page contributing to ~76% early registration drop-off',
      },
      {
        url: `${WF}675143d9396a243621c15d85_661af9d3206333dca49f7d90_Before3.jpeg`,
        caption: 'Before — Legacy Order Confirmation screen',
      },
      {
        url: `${WF}675143d9396a243621c15d9a_661b38f1bd5832badf4ef673_Moodboard.jpeg`,
        caption: 'Competitive research mood board benchmarking one-stop B2B registration flows',
      },
      {
        url: `${WF}675143d9396a243621c15da3_661b3d29478d2158a7541d62_BlueMeg_Information%2520Architecture.jpeg`,
        caption: 'Restructured Information Architecture & user flow reducing redundant steps',
      },
      {
        url: `${WF}675143d9396a243621c15d94_661b441769beade56c52b128_1st%2520step%2520pages.jpeg`,
        caption: 'Wireframe study combining Intro, Get Started & Country Selection into one cohesive step',
      },
      {
        url: `${WF}675143d9396a243621c15d91_661b449a28421aa7a57c81b8_2nd%2520step%2520-%2520Order%2520Form.jpeg`,
        caption: '2nd Step Order Form wireframe with interactive company-name hook & recommended tier',
      },
      {
        url: `${WF}675143d9396a243621c15db5_661afde4ce45512f8d8c2d81_UI%2520Flow.jpeg`,
        caption: 'Redesigned end-to-end UI flow',
      },
      {
        url: `${WF}675143d9396a243621c15dc3_661afe138bda4a590a22e292_Get%2520started.jpeg`,
        caption: 'Hi-Fi Entry Screen — Clear value framing & unified orange CTA',
      },
      {
        url: `${WF}675143d9396a243621c15dae_661b34cbdfa515670ac64159_Country%2520selection.jpeg`,
        caption: 'Hi-Fi Jurisdiction Selection with scannable flags & pricing cues',
      },
      {
        url: `${WF}675143d9396a243621c15d97_661b35308bda4a590a4eeea3_Order%2520Form.jpeg`,
        caption: 'Hi-Fi Order Form with persistent floating fee breakdown & trust badges',
      },
      {
        url: `${WF}675143d9396a243621c15db1_661b35ae40edaca5a892953e_Checkout.jpeg`,
        caption: 'Hi-Fi Checkout pairing itemized invoice summary with visual payment graphics',
      },
      {
        url: `${WF}675143d9396a243621c15dbc_661b4586bd5832badf584eae_Style%2520Guide%2520%2526%2520Visaul%2520System.jpeg`,
        caption: 'BlueMeg Style Guide & Visual System featuring brand-"B" geometric motifs',
      },
      {
        url: `${WF}675143d9396a243621c15da6_661b469adfa515670ad305d6_Option1.jpeg`,
        caption: 'Executive Visual Direction Option 1',
      },
      {
        url: `${WF}675143d9396a243621c15dc6_661b4695ce69af0c08e7d1d3_Option2.jpeg`,
        caption: 'Executive Visual Direction Option 2',
      },
      {
        url: `${WF}675143d9396a243621c15da0_661b468c98de582ed369afde_Option3.jpeg`,
        caption: 'Executive Visual Direction Option 3',
      },
    ],
  },
  {
    id: 'ixacademia',
    slug: 'ixacademia',
    index: '06',
    featured: false,
    device: 'laptop',
    deviceLabel: 'WEB PLATFORM',
    ticketTitle: 'IXACADEMIA',
    ticketRows: ['FINTECH EDTECH', 'DUAL DASHBOARDS', '2019'],
    diveKey: '06 / IXACADEMIA',
    diveDesc:
      '— designed a two-sided investment education platform with token enrollment, instructor verification & dual dashboards.',
    title: 'ixAcademia — Investment Education & Token Platform',
    subtitle: 'Empowering young investors and verified financial instructors with a dual-role learning & token platform.',
    domain: 'FinTech · EdTech Platform',
    client: 'ixFintech · FinTech & Online Learning (B2C)',
    role: 'UI/UX, Interaction & Graphic Designer',
    tools: 'Figma, Sketch, Adobe Creative Suite',
    year: '2019',
    image: `${WF}6683e1ab195c8edb731fb149_Screenshot%202024-07-02%20at%204.16.46%E2%80%AFAM.png`,
    detailImage: `${WF}668479e54bbd94f2fbbbec54_ixAcademia_overview.png`,
    imageAlt: 'ixAcademia financial learning platform dashboard and design system',
    summary:
      'Designed ixAcademia from competitive research through modular design systems—creating frictionless "try before you buy" student onboarding, credibility-focused instructor credential verification, hybrid crypto-token/card enrollment, and tailored progress & revenue dashboards.',
    highlights: [
      { label: 'Two-Sided UX', value: 'Student & Instructor Flows' },
      { label: 'Monetization', value: 'Token + Credit Card Checkout' },
      { label: 'System Architecture', value: 'Modular Symbol Library' },
    ],
    problem:
      'Young retail investors often rely on unverified market rumors or "expert tips" because intimidating financial jargon and steep paywalls create high barriers to structured financial education.',
    research:
      'Conducted competitive research across online learning and FinTech platforms, mapped distinct motivation gaps between casual learners and credentialed educators, and maintained annotated remote design documentation for distributed engineering alignment.',
    solution: [
      'Unlocked Preview Onboarding ("Try Before You Buy"): Surfaced core platform functionality and sample lessons upfront to build learner trust prior to sign-up.',
      'Dual Registration & Credibility Gate: Streamlined rapid 1-minute student onboarding while building a thorough credential-upload & verification workflow for instructors to safeguard platform trust.',
      'Role-Specific Dashboards & Modular System: Designed visual milestone charts for learners, schedule/earnings tracking for instructors, and a reusable component library unified with the ixFintech brand.',
    ],
    reflection: [
      'Modular Design Systems: Building shared symbol libraries kept multiple user roles visually consistent and accelerated multi-screen iteration.',
      'Role-Targeted Journeys: Separating student ease-of-entry from instructor vetting proved crucial for balancing conversion with platform credibility.',
      'Remote Annotation Discipline: Explicit interaction notes bridged distributed product and engineering communication smoothly.',
    ],
    deliverables: [
      'Competitive Research & Strategy',
      'Annotated Wireframes & Remote Dev Specs',
      'Animated Onboarding, Register & Dashboard Flows',
      'Modular FinTech Design System & Symbols',
    ],
    gallery: [
      {
        url: `${WF}668479e54bbd94f2fbbbec54_ixAcademia_overview.png`,
        caption: 'ixAcademia platform overview uniting learners, verified instructors & token enrollment',
      },
      {
        url: `${WF}67666b7951f47c4036928b81_667dec5d7b73866eb2d9eb48_ixAcademia_competitive%2520research.png`,
        caption: 'Competitive landscape study across EdTech and financial education platforms',
      },
      {
        url: `${WF}67666b7851f47c4036928b6f_667deeea41579d8e032456c5_ixAcademia_wireframe.png`,
        caption: 'Structural wireframes aligning dual student and instructor workflows',
      },
      {
        url: `${WF}67666b7951f47c4036928b86_667def65031e53ca2008e6c0_ixAcademia_communication%2520example.png`,
        caption: 'Detailed remote interaction comments & developer handoff annotations',
      },
      {
        url: `${WF}67666b7951f47c4036928b77_66838bc3ceae8eb91758c10e_Sequence%252001_6.gif`,
        caption: 'Animated Onboarding Flow showcasing "try before you buy" preview access',
      },
      {
        url: `${WF}67666b7951f47c4036928b89_6683bbd18cd6aa89c1a27a07_Instuctor%2520register.gif`,
        caption: 'Animated Instructor Registration & credential verification flow',
      },
      {
        url: `${WF}67666b7951f47c4036928b94_6683d0a30ab85a59e6e6e8b9_Instructor%2520Dashboard.gif`,
        caption: 'Animated Instructor Dashboard tracking upcoming classes and token earnings',
      },
      {
        url: `${WF}67666ade195b9993a403686a_6684c3196b541c2e67adb6d1_ixAcademia_components%2520%2526%2520symbol.png`,
        caption: 'Modular Design System components & symbols aligned with ixFintech brand guidelines',
      },
    ],
  },
  {
    id: 'chefling',
    slug: 'chefling',
    index: '07',
    featured: false,
    device: 'phone',
    deviceLabel: 'IOT MOBILE',
    ticketTitle: 'CHEFLING IOT',
    ticketRows: ['CONNECTED KITCHEN', '3 MICRO-INTERACTIONS', '2018'],
    diveKey: '07 / CHEFLING IOT',
    diveDesc:
      '— connected Chefling’s pantry & recipe database to smart ovens and coffee makers with custom IoT micro-interactions.',
    title: 'Chefling — Smart Kitchen IoT Mobile App',
    subtitle: 'Bridging pantry recipes and connected ovens/coffee makers through tactile iOS micro-interactions.',
    domain: 'Smart Home · Culinary IoT',
    client: 'Chefling Inc. · San Francisco, CA',
    role: 'UI/UX & Interaction Designer',
    tools: 'Sketch, Zeplin, Draw.io',
    year: '2018',
    image: `${WF}662f5f617f53d3112d45a043_Chefling_cover4.jpg`,
    detailImage: `${WF}661dc801ef8a40ebc0979836_Chefling_cover.gif`,
    imageAlt: 'Chefling smart kitchen IoT mobile interface and animated controls',
    summary:
      'Partnered with appliance makers at Chefling Inc. to embed smart-oven and coffee-maker controls seamlessly inside Chefling’s pantry-to-recipe iOS app—solving precision multi-hour timer selection, compact tray expansion, and accidental-touch safety.',
    highlights: [
      { label: 'Hardware Bridge', value: 'Smart Oven & Coffee Maker IoT' },
      { label: 'Usability Win', value: 'Validated Time Selector Popup' },
      { label: 'Safety UX', value: 'Accidental Touch Prevention' },
    ],
    problem:
      'Extending a dense pantry and recipe app with live IoT appliance controls risked cluttering the mobile screen, making multi-hour baking sliders imprecise on small touchscreens, and exposing dangerous accidental taps around high-heat oven controls.',
    research:
      'Benchmarked iOS native system patterns (including Apple Maps route-guidance drawers), ran rapid collaborative interaction sketching with the Product Owner and UX team, and tested three competing timer-control mechanics before shipping.',
    solution: [
      'Streamlined Bottom Control Panel: Inspired by iOS Maps drawers, users expand or collapse live appliance telemetry via a slim bottom indicator bar without crowding recipe reading.',
      'Precision Time-Adjusting Popup: Evaluated 3 slider concepts for durations spanning minutes to hours and shipped a tap-to-open Time Selector Popup—validated in usability testing and boosting feature conversion.',
      'Accidental Touch Prevention: Added intentional gesture thresholds and safe control spacing so wet or busy kitchen hands cannot unintentionally trigger or abort cooking cycles.',
    ],
    reflection: [
      'Hardware-Aware Touch Precision: Native slide bars break down across 5-minute vs. 4-hour cooking ranges; validating 3 alternatives saved engineering rework.',
      'Familiarity Accelerates Adoption: Borrowing mental models from iOS Maps reduced the learning curve for multi-appliance multitasking.',
    ],
    deliverables: [
      'iOS Maps Interaction Benchmark & Sketches',
      '3 Animated IoT Control Micro-Interactions',
      'Developer-Ready UI Flow & Zeplin Specs',
      'Chefling IoT Style Guide',
    ],
    gallery: [
      {
        url: `${WF}661dc801ef8a40ebc0979836_Chefling_cover.gif`,
        caption: 'Connected smart kitchen experience uniting recipes with live appliance control',
      },
      {
        url: `${WF}67513eb6b56899e7106577df_661c67601baf0b04d0eb326b_Screenshot%25202024-04-14%2520at%25204.31.30%25E2%2580%25AFPM.png`,
        caption: 'Problem definition mapping pantry inventory, recipe selection & appliance states',
      },
      {
        url: `${WF}67513eb6b56899e7106577b0_661c6b5638e41da2242a35a0_Design%2520reference%2520-%2520ios%2520map%2520interaction.png`,
        caption: 'Interaction reference dissecting iOS Maps route-guidance bottom drawer ergonomics',
      },
      {
        url: `${WF}67513eb6b56899e7106577a3_661c6c477a14900ef302f390_Interaction%2520Sketch.png`,
        caption: 'Rapid interaction sketches aligning oven & coffee maker control flows',
      },
      {
        url: `${WF}67513eb6b56899e7106577ad_661db79626978f8a35f3a4a1_Streamlined%2520Control%2520Panel.gif`,
        caption: 'Feature 1 — Expandable bottom indicator panel keeping recipe view uncluttered',
      },
      {
        url: `${WF}67513eb6b56899e7106577dc_661dbd1e5da8ad02a60fcf96_Time%2520adjusting%2520bar.gif`,
        caption: 'Feature 2 — Precision time-selector popup chosen over pure drag sliders after testing',
      },
      {
        url: `${WF}67513eb6b56899e7106577a6_661dc136509b58a31fc68637_Accidental%2520Touch%2520Prevention%2520Design.gif`,
        caption: 'Feature 3 — Intentional gesture safeguards preventing accidental kitchen touches',
      },
      {
        url: `${WF}67513eb6b56899e7106577be_661ce4729911086b9056a33a_Screenshot%25202024-04-15%2520at%25201.23.38%25E2%2580%25AFAM.png`,
        caption: 'Complete IoT UI flow & state specification handed off to mobile developers',
      },
      {
        url: `${WF}67513eb6b56899e7106577fa_661ced1d51b339285cc0b68e_0.Style_guide.jpeg`,
        caption: 'Chefling IoT Visual Style Guide',
      },
    ],
  },
  {
    id: 'ixcircle',
    slug: 'ixcircle',
    index: '08',
    featured: false,
    device: 'laptop',
    deviceLabel: 'RESPONSIVE WEB',
    ticketTitle: 'IXCIRCLE RWD',
    ticketRows: ['STARTUP ECOSYSTEM', 'TRI-LINGUAL RWD', '2018'],
    diveKey: '08 / IXCIRCLE WEB',
    diveDesc:
      '— reverse-engineered missing design guidelines for an investor-startup portal, delivering tri-lingual RWD & campaign systems.',
    title: 'ixCircle — Responsive Web Design & Design System',
    subtitle: 'Reconstructing a missing design system and shipping tri-lingual responsive pages for Hong Kong’s startup ecosystem.',
    domain: 'FinTech · Responsive Web',
    client: 'ixFintech · Hong Kong Startup Ecosystem',
    role: 'Web Designer · UI/UX Designer',
    tools: 'Sketch, Zeplin, Draw.io',
    year: '2018',
    image: `${WF}6630add8e9ae45dcd5b289b1_Macbook_color.jpg`,
    detailImage: `${WF}66335238bcfcb0aa45833419_ixCircle_prototype.gif`,
    imageAlt: 'ixCircle responsive web design showcase across desktop, tablet and mobile',
    liveUrl: 'https://ixcircle.com/en/communities/hk-startup-ecosystem',
    liveLabel: 'Live Website',
    summary:
      'Following an external agency handoff that left zero retained design documentation, audited the live ixCircle investor-startup platform to reconstruct its UI system, resolved cross-cultural color connotations, and shipped tri-lingual responsive web pages plus integrated digital/print campaign kits.',
    highlights: [
      { label: 'Infrastructure', value: 'Rebuilt Missing Style Guide' },
      { label: 'Localization', value: 'EN · 繁體中文 · 简体中文' },
      { label: 'Cultural Pivot', value: 'Cross-Market Palette Fix' },
    ],
    problem:
      'After the previous outsourced design vendor departed without leaving a style guide or component library, ixCircle faced inconsistent UI interactions and blocked expansion of new bilingual ecosystem and event pages.',
    research:
      'Reverse-engineered live code and styling into a structured UI Flow diagram and design system, analyzed copywriting narratives across English, Traditional Chinese, and Simplified Chinese, and incorporated cross-cultural Western consulting feedback on color semantics.',
    solution: [
      'Reconstructed Design System & Documentation: Mapped every existing spacing rule, component, typography scale, and color token into a permanent Style Guide for future designers and engineers.',
      'Cross-Cultural Color & Localization Adaptation: Identified that the legacy purple primary carried unintended connotations in Western markets and recalibrated the palette while structuring tri-lingual (EN / TC / SC) layouts.',
      'Responsive Execution + Integrated Campaign System: Shipped desktop/tablet/mobile pages for the HK Startup Ecosystem alongside Guangzhou tour landing pages, pop-ups, and multi-size promotional banners.',
    ],
    reflection: [
      'Cultural Sensitivity in Color Systems: Confirming regional color semantics upfront prevents expensive late-stage palette pivots across Asian and Western audiences.',
      'Advocating User Testing: Documented concrete business cases for post-launch usability testing to champion human-centered validation on future releases.',
      'End-to-End Versatility: Bridging responsive web UI, tri-lingual typography, motion, and physical campaign print assets ensured total brand coherence.',
    ],
    deliverables: [
      'Reconstructed Design System & Style Guide',
      'Tri-Lingual UI Flow & Responsive Wireframes',
      'Live HK Startup Ecosystem Web Pages (RWD)',
      'Campaign Landing Page, Pop-Up & Banner Kit',
    ],
    gallery: [
      {
        url: `${WF}66335238bcfcb0aa45833419_ixCircle_prototype.gif`,
        caption: 'Interactive responsive prototype across desktop, tablet, and mobile viewports',
      },
      {
        url: `${WF}6631b46b628d89a89f8202e5_UI_Flow%20(1).png`,
        caption: 'Reconstructed UI Flow diagram aligning copywriters, founder & engineering',
      },
      {
        url: `${WF}6631d3f90456fb94177a9dd3_HongKong_startup_ecosystem%20EN.jpg`,
        caption: 'Hong Kong Startup Ecosystem visual infographic & information hierarchy',
      },
      {
        url: `${WF}6631d3d4b64cf314969b7248_wirefram_ixcircle.png`,
        caption: 'Responsive wireframes validating page hierarchy prior to hi-fi styling',
      },
      {
        url: `${WF}6631daaeeb2671bc12968539_ixCircle_HI-FI%20mockup.jpg`,
        caption: 'High-Fidelity web mockups shipped to live production',
      },
      {
        url: `${WF}6631dbeb95ad5d2eb22499fb_Portfolio-YingLai.png`,
        caption: 'Multi-breakpoint responsive implementation across laptop, tablet & mobile',
      },
      {
        url: `${WF}6631b262a029879a924dcbec_Screenshot%202024-04-30%20at%207.46.10%E2%80%AFPM.png`,
        caption: 'Traditional Chinese copy & layout localization',
      },
      {
        url: `${WF}6631b25c80f2d02d4f95dadf_Screenshot%202024-04-30%20at%207.46.44%E2%80%AFPM.png`,
        caption: 'Simplified Chinese copy & layout localization',
      },
      {
        url: `${WF}6631b2eac6076533c8b180f0_Screenshot%202024-04-30%20at%207.47.20%E2%80%AFPM.png`,
        caption: 'English content layout',
      },
      {
        url: `${WF}6631dd08653619dff7422cf9_ixCircle_Style%20Guide.png`,
        caption: 'Reconstructed Style Guide & Component Documentation preventing future design drift',
      },
      {
        url: `${WF}6631df8b8159be68f26ab6aa_GZtour_adpage_en.jpg`,
        caption: 'Integrated Guangzhou Tour campaign event landing page',
      },
      {
        url: `${WF}663334e1a573c057060bda34_Marketing_banners.jpg`,
        caption: 'Multi-size digital promotional banners',
      },
      {
        url: `${WF}6631de418159be68f2698393_Marketing_Web%20popup.png`,
        caption: 'Campaign enrollment landing page pop-up',
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = RAW_CASE_STUDIES.map((study) => ({
  ...study,
  storyBlocks: CASE_STORY_BLOCKS[study.id] ?? [],
}));

const SLUG_ALIASES: Record<string, string> = {
  'upmeals-os': 'upmeals',
  'kiosk-uiux-design': 'drinkfill',
  'drinkfill-kiosk': 'drinkfill',
  'neesh-app': 'neesh',
  'neesh-lgbtq2-mobile': 'neesh',
  'tourism-ar-game': 'nwt-ar-tour',
  'redisign-b2b-register': 'bluemeg',
  'redesign-b2b-register': 'bluemeg',
  'online-learning-platform': 'ixacademia',
  'iot-mobile-app': 'chefling',
  'ixcircle-responsive-web-design': 'ixcircle',
};

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  const clean = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  const normalized = SLUG_ALIASES[clean] || clean;
  return CASE_STUDIES.find((c) => c.slug === normalized || c.id === normalized);
}

export const DIVE_CASE_STUDIES = CASE_STUDIES.filter((c) => c.featured);

export const PLAY_ITEMS: PlayItem[] = [
  {
    id: 'graphic-portfolio',
    title: 'Graphic Design & Brand Systems',
    category: 'Identity · Print · Visual Direction',
    description:
      'Editorial typography grids, packaging explorations, and visual communication projects from Taipei to Vancouver.',
    url: 'https://shorturl.at/RMund',
    image: '/src/assets/images/play_graphic_lab_1795763192298.jpg',
  },
  {
    id: 'behance',
    title: 'Behance Visual Archive',
    category: 'Case Presentations · Art Direction',
    description: 'Full-bleed visual storytelling, brand identity launches, and multi-disciplinary product visuals.',
    url: 'https://www.behance.net/yinglaidesign',
  },
  {
    id: 'dribbble',
    title: 'Dribbble Interaction Shots',
    category: 'UI Craft · Micro-animations',
    description: 'Focused interface studies, dashboard layouts, and 2D motion graphics.',
    url: 'https://dribbble.com/yinglaidesign',
  },
  {
    id: 'codepen',
    title: 'CodePen Front-End Lab',
    category: 'HTML · CSS · Interactive Motion',
    description: 'Browser-native CSS layout sketches and kinetic micro-interaction prototypes.',
    url: 'https://codepen.io/linedesign',
  },
  {
    id: 'medium',
    title: 'Writing on Medium',
    category: 'UX Research · Product Thinking',
    description: 'Reflections on human-centered design, systems architecture, and physical-digital UX.',
    url: 'https://medium.com/@yingdesign',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2025 — 2026',
    role: 'Visual UI/UX Designer & AI Web Dev',
    company: 'C-POLAR Innovations',
    location: 'Vancouver, Canada',
    liveUrl: 'https://cpolar.tech',
    liveLabel: 'cpolar.tech',
    focus:
      'Used Claude Code, Codex, and AI-assisted development workflows to explore product concepts, build functional proofs of concept, ship cpolar.tech, and bridge Figma with production code.',
  },
  {
    period: '2022 — 2026',
    role: 'Founder & Senior Product Designer',
    company: 'Qrated Studio',
    location: 'Vancouver, Canada',
    engagement: 'Founder · Concurrent Product Studio',
    focus:
      'Owned product direction, Notion PRDs, and design/delivery across a 10+ contributor cross-functional team to ship the Neesh iOS MVP to the App Store in ~3.5 months (90.31% SUS in Test #3; 25 tests across 3 rounds). Runs concurrently alongside client & product roles.',
  },
  {
    period: 'Dec 2024 — Mar 2025',
    role: 'Senior UI/UX Designer / Consultant',
    company: 'UpMeals Technology',
    location: 'Vancouver, BC, Canada',
    engagement: 'Consultant · B2B SaaS Redesign',
    focus:
      'Redesigned the five-area, three-role food operations SaaS platform (12+ interviews and 10 prototype sessions with overlapping cohorts, 40+ usability/accessibility issues audited); internal reporting cited a 40% aggregate workflow efficiency lift with a 3–5 day design-to-production cadence.',
  },
  {
    period: '2023 — 2024',
    role: 'Visual & Kiosk UI/UX Designer',
    company: 'Drinkfill Beverage Ltd.',
    location: 'Vancouver, Canada',
    focus: 'Sole designer revamping automated beverage dispensing kiosk UI/UX and motion states within QT constraints, lifting purchase rate by 11%.',
  },
  {
    period: '2019 — 2020',
    role: 'UI/UX, Web & Graphic Designer',
    company: 'ixFintech Inc.',
    location: 'Hong Kong',
    liveUrl: 'https://www.ixfintech.com',
    liveLabel: 'ixfintech.com',
    focus: 'Designed and shipped responsive fintech web platforms (ixCircle, ixAcademia, ixfintech.com), branding assets, and digital product workflows.',
  },
  {
    period: '2016 — 2020',
    role: 'UI/UX & Web Designer',
    company: 'BIB Solutions',
    location: 'Taipei, Taiwan',
    focus: 'Delivered end-to-end web interfaces (including BlueMeg B2B UX), brand identity systems, and client UX solutions.',
  },
  {
    period: '2018',
    role: 'UI/UX Designer',
    company: 'Chefling',
    location: 'San Francisco, CA',
    focus: 'Contributed mobile culinary IoT UX flows and smart-kitchen interface micro-interactions.',
  },
];

export const EDUCATION = [
  {
    degree: "Master's Degree in Digital Media (MDM)",
    school: 'The University of British Columbia, BCIT, Emily Carr',
    location: 'Vancouver, Canada',
  },
  {
    degree: 'Design Kit: Human-Centered Design',
    school: '+Acumen & IDEO.org',
    location: 'Hybrid',
  },
];

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yinglaidesign' },
  { label: 'Behance', url: 'https://www.behance.net/yinglaidesign' },
  { label: 'Dribbble', url: 'https://dribbble.com/yinglaidesign' },
  { label: 'Medium', url: 'https://medium.com/@yingdesign' },
  { label: 'CodePen', url: 'https://codepen.io/linedesign' },
];
