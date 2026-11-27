export interface CaseStudy {
  id: string;
  index: string;
  ticketTitle: string;
  ticketRows: [string, string, string];
  diveKey: string;
  diveDesc: string;
  title: string;
  subtitle: string;
  domain: string;
  role: string;
  year: string;
  image: string;
  detailImage: string;
  imageAlt: string;
  figmaUrl: string;
  figmaLabel: string;
  webflowUrl: string;
  videoUrl?: string;
  summary: string;
  highlights: { label: string; value: string }[];
  problem: string;
  research: string;
  solution: string[];
  deliverables: string[];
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
  focus: string;
}

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const DIVE_ASSETS = {
  plate: '/assets/hero_plate.jpg',
  badge:
    'https://images.higgs.ai/?default=1&output=webp&url=' +
    encodeURIComponent(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png') +
    '&w=1200&q=85',
  trans: '/assets/aistudio/Woman_interacting_with_laptop_776d29c6_67e09a65.mp4',
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'upmeals',
    index: '01',
    ticketTitle: 'UPMEALS OS',
    ticketRows: ['B2B FOODTECH SAAS', '40+ UX FIXES', '2024–2025'],
    diveKey: '// 01 · upmeals os',
    diveDesc:
      '— rebuilt a complex multi-role B2B kitchen & smart-vending SaaS from 12+ stakeholder interviews and 40+ UX fixes.',
    title: 'UpMeals OS — Smart Vending SaaS Redesign',
    subtitle: 'Designing a scalable, role-based B2B operating system for smart nutrition delivery and kitchen ops.',
    domain: 'FoodTech · Enterprise SaaS',
    role: 'Senior Product Designer · UX Research & Design Systems',
    year: '2024 — 2025',
    image:
      'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6b058101d8e59d67516128c4_Upmeal%20OS%20cover.jpg',
    detailImage:
      'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2e1671b16ba25d4010a14_Dashboard%20-%20Approved%20Feb%204%202025.jpg',
    imageAlt: 'UpMeals OS enterprise SaaS platform cover and approved February 2025 dashboard',
    figmaUrl:
      'https://www.figma.com/design/0rzYB8Ve0t2vS1uMYumzTr/Upmeals-OS?node-id=0-1&t=uNJF2dsQjCWQrELF-1',
    figmaLabel: 'Open UpMeals OS Figma File',
    webflowUrl: 'https://ying-lai.webflow.io/projects/upmeals',
    summary:
      'A comprehensive B2B SaaS redesign for UpMeals’ smart-vending platform serving corporate campuses and universities—resolving 40+ usability and accessibility issues while unifying Admins, Managers, and Kitchen Staff under one hybrid design system.',
    highlights: [
      { label: 'Discovery', value: '12+ Stakeholder Interviews' },
      { label: 'Audit Scope', value: '40+ Usability & A11y Fixes' },
      { label: 'Testing', value: '10 Real UpMeals Partners' },
    ],
    problem:
      'Operators felt overwhelmed by a dense legacy portal with broken navigation, inconsistent interactions, keyboard traps, and unclear save/error states across food products, orders, ingredients, and production workflows.',
    research:
      'Interviewed 12+ stakeholders across operations, nutrition, and kitchen staff, ran a full heuristic and accessibility audit uncovering 40+ friction points, and tested early redesign prototypes with 10 real UpMeals partners.',
    solution: [
      'Rebuilt global navigation into 5 clear pillars (Dashboard, Meals, Orders, Users, Settings) with progressive disclosure for power users.',
      'Delivered clear, predictable system feedback and confirmation patterns so operators immediately verify saved or failed batch actions.',
      'Balanced inherited components with a newly architected hybrid Design System built for rapid iteration and engineering handoff.',
    ],
    deliverables: [
      'Heuristic & Accessibility Audit',
      'Role-Based Information Architecture',
      'Hybrid Scalable Design System',
      'Partner-Tested SaaS Prototype',
    ],
  },
  {
    id: 'drinkfill',
    index: '02',
    ticketTitle: 'DRINKFILL UI',
    ticketRows: ['CONNECTED KIOSK', '+11% PURCHASE', '2023–2024'],
    diveKey: '// 02 · drinkfill kiosk',
    diveDesc:
      '— sole designer revamping touchscreen dispensing & checkout UX within QT hardware constraints, lifting purchases 11%.',
    title: 'Drinkfill / Aelen — Beverage Kiosk Revamp',
    subtitle: 'Elevating physical-to-digital touchscreen UI/UX for automated dispensing machines in retail & offices.',
    domain: 'Connected Hardware · Kiosk UI/UX',
    role: 'Sole UI/UX, Graphic & Motion Designer',
    year: '2023 — 2024',
    image:
      'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6625ce711cf506aed536008a_Drinkfill_KIOSK_cover.jpg',
    detailImage:
      'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/662b651bfba923b8dd379e1b_Kiosk%20feature%201_7.gif',
    imageAlt: 'Drinkfill / Aelen kiosk UI cover and interactive feature motion preview',
    figmaUrl:
      'https://www.figma.com/design/gRhTlzSqxgiEKYIO1YInT9/Kiosk-UI?node-id=0-1&t=Zb8MVXroGcuNQpuj-1',
    figmaLabel: 'Open Kiosk UI Figma File',
    webflowUrl: 'https://ying-lai.webflow.io/projects/kiosk-uiux-design',
    videoUrl: 'https://shorturl.at/swS3M',
    summary:
      'As the sole designer revamping Drinkfill’s beverage-dispensing kiosk from scratch within QT system engineering constraints, streamlined payment, flavor selection, and dispensing instructions—resulting in an 11% increase in purchasing conversion.',
    highlights: [
      { label: 'Business Impact', value: '+11% Purchasing Rate' },
      { label: 'Architecture', value: 'QT Hardware & Touch Flow' },
      { label: 'Benchmarks', value: 'Bevi · Freestyle · Algramo' },
    ],
    problem:
      'First-time office workers and students felt intimidated by the legacy kiosk interface, encountering unclear dispensing instructions and high bounce rates during payment.',
    research:
      'Benchmarked beverage and self-service leaders (Bevi, Coca-Cola Freestyle, Algramo, Starbucks, Chatime, IKEA) and ran rapid annotated sketching workshops with hardware, QT software, and marketing teams.',
    solution: [
      'Crafted a refined visual identity and cohesive monochromatic palette with clear visual cues for product selection and customization.',
      'Simplified payment and dispensing confirmation into step-by-step micro-interactions that guide bottle placement and reduce transaction time.',
      'Aligned every touchscreen state to real QT hardware constraints so engineers could ship directly from the redesigned specs.',
    ],
    deliverables: [
      'Competitive & Mood Board Study',
      'Annotated Hardware-Aligned Sketches',
      'Kiosk UI & Motion Micro-interactions',
      'Case Study Video Walkthrough',
    ],
  },
  {
    id: 'neesh',
    index: '03',
    ticketTitle: 'NEESH APP',
    ticketRows: ['0→1 MOBILE IOS', '90.31% SUS', '2022–2026'],
    diveKey: '// 03 · neesh app',
    diveDesc:
      '— 0→1 iOS community product validated across 25 user tests & 19 accessibility checks with a 90.31% SUS score.',
    title: 'Neesh — LGBTQ2S+ Community Mobile App',
    subtitle: 'Empowering LGBTQ2+ college students in Canada to find safe peer support, lived stories, and belonging.',
    domain: 'Social Impact · Mobile iOS',
    role: 'Founder, Product Owner & Senior Product Designer',
    year: '2022 — 2026',
    image:
      'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68e742dfa61d1ace81e10709_Header%20Image_neesh.jpg',
    detailImage:
      'https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/662b94d5eaa3804078ae5c35_Neesh%20Walk%20through.gif',
    imageAlt: 'Neesh LGBTQ2+ mobile app cover and interactive prototype walkthrough',
    figmaUrl:
      'https://www.figma.com/design/SPH3nNBCqxiwgq9PHln6Uj/Neesh---Capstone--Updated_2023-2024-?node-id=1346-22716&t=VQPYZwrVlpcMfRFG-1',
    figmaLabel: 'Open Neesh Figma File',
    webflowUrl: 'https://ying-lai.webflow.io/projects/neesh-lgbtq2-mobile',
    summary:
      'Built from scratch at the Centre for Digital Media and evolved at Qrated Studio Inc., Neesh prioritizes peer support and lived-experience storytelling over dating—validated through 8 insight interviews, 25 usability tests, and 19 accessibility checks.',
    highlights: [
      { label: 'Usability Score', value: '90.31% SUS' },
      { label: 'Validation', value: '25 User Tests · 19 A11y Checks' },
      { label: 'Iterations', value: '10 iOS Prototypes · 4 IA Flows' },
    ],
    problem:
      '42% of queer youth seriously considered attempting suicide even in 2021, yet existing LGBTQ2+ apps focus heavily on romantic or physical connections rather than safe, everyday peer advice and community belonging.',
    research:
      'Led 8+ qualitative user insight interviews with queer college students in Canada, synthesized 3 core personas, and ran 3 rounds of moderated usability testing (25 tests total) alongside 19 accessibility evaluations before handing off v1.0 to the UBC engineering team.',
    solution: [
      'Architected low-anxiety community rooms and topic tags so newcomers can browse lived experiences safely before joining active conversations.',
      'Iterated user flows and functional maps across 4 major revisions and 10 Figma prototype versions to clarify navigation and profile boundaries.',
      'Authored the Information Architecture (IA) and Product Requirement Document (PRD) for seamless handoff to iOS engineering and TestFlight beta release.',
    ],
    deliverables: [
      'Product Requirement Document (PRD)',
      '3 Research Personas & User Flows',
      '10 Iterative Figma Prototypes',
      '90.31% SUS Usability Validation',
    ],
  },
];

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
    period: '2022 — 2026',
    role: 'Senior Product Designer',
    company: 'Qrated Studio',
    location: 'Vancouver, Canada',
    focus: 'Led 0→1 product strategy, 25+ usability tests, and iOS design for the Neesh LGBTQ2S+ community app.',
  },
  {
    period: '2023 — 2024',
    role: 'Visual & Kiosk UI/UX Designer',
    company: 'Drinkfill Beverage Ltd.',
    location: 'Vancouver, Canada',
    focus: 'Redesigned automated beverage dispensing kiosk UI/UX and motion states, lifting purchase rate by 11%.',
  },
  {
    period: '2023 — 2024',
    role: 'Visual UI/UX Designer & AI Web Dev',
    company: 'C-POLAR Innovations',
    location: 'Vancouver, Canada',
    focus: 'Crafted visual web experiences and interactive product interfaces bridging AI tooling and design.',
  },
  {
    period: '2019 — 2020',
    role: 'UI/UX, Web & Graphic Designer',
    company: 'ixFintech Inc.',
    location: 'Hong Kong',
    focus: 'Designed responsive fintech web platforms, branding assets, and digital product workflows.',
  },
  {
    period: '2016 — 2020',
    role: 'UI/UX & Web Designer',
    company: 'BIB Solutions',
    location: 'Taipei, Taiwan',
    focus: 'Delivered end-to-end web interfaces, brand identity systems, and client UX solutions.',
  },
  {
    period: '2018',
    role: 'UI/UX Designer',
    company: 'Chefling',
    location: 'San Francisco, CA',
    focus: 'Contributed mobile culinary UX flows and smart-kitchen interface refinements.',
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
  { label: 'Webflow Portfolio', url: 'https://ying-lai.webflow.io' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yinglaidesign' },
  { label: 'Behance', url: 'https://www.behance.net/yinglaidesign' },
  { label: 'Dribbble', url: 'https://dribbble.com/yinglaidesign' },
  { label: 'Medium', url: 'https://medium.com/@yingdesign' },
  { label: 'CodePen', url: 'https://codepen.io/linedesign' },
  { label: 'Case Study Video', url: 'https://shorturl.at/swS3M' },
];
