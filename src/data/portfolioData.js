// Complete content manifest for Diwakar Nagar pairing original Lanyard editorial photography with real portfolio data.

export const HERO_DATA = {
  backdropImage: '/brand/LONDON.webp',
  logoImage: '/brand/logo.webp',
  firstName: 'DIWAKAR',
  lastName: 'NAGAR',
  badgeLines: ['BASED IN INDIA,', 'WORKING GLOBALLY'],
  description:
    'Full-stack engineer & creative developer. From 1M+ e-commerce stores to motion-driven interfaces built end to end.',
};

export const WORK_HEADLINE = {
  eyebrow: '(01) WORK',
  pill1Image: '/projects/aeroxplore.webp',
  pill1Themed: true,
  pill2Image: '/images/lynJzJlavoh0RLi88K1ARkFxY3Q_HOfA.webp',
};

// All 12 real projects by Diwakar Nagar (unique dataset for /work archive & Modal prev/next cycling)
export const ALL_PROJECTS = [
  {
    id: 'fitbox-sports',
    title: 'FitBox Sports',
    category: 'E-Commerce Website | 1M+ Users',
    year: '2026',
    image: '/projects/fitbox.webp',
    url: 'https://fitboxsports.in',
    summary:
      'Built and managed the complete production e-commerce storefront and backend for FitBox Sports, serving 1M+ customers with high performance and conversion-focused UI.',
  },
  {
    id: 'aeroxplore',
    title: 'AeroXplore.in',
    category: 'Blogging | Aviation & Editorial',
    year: '2026',
    image: '/projects/aeroxplore.webp',
    themed: true,
    url: 'https://aeroxplore.in',
    summary:
      'Editorial aviation & aerospace chronicle authored and engineered from scratch, featuring articles officially appreciated by the Indian Air Force Suryakiran Aerobatic Team (SKAT).',
  },
  {
    id: 'netrium',
    title: 'NetRIUM.site',
    category: 'E-Learning Platform',
    year: '2026',
    image: '/images/UDaVy938NzI4eFdvajzkqNa8_HOfA.webp',
    url: 'https://netrium.site',
    summary:
      'Structured course architecture and interactive learning environment engineered for clean navigation, responsive modules, and fast delivery.',
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard',
    category: 'Operations Suite',
    year: '2026',
    image: '/projects/admin.webp',
    themed: true,
    url: 'https://admin.fitboxsports.in',
    summary:
      'Internal operations and inventory command dashboard powering order workflows, catalog analytics, and real-time merchant telemetry for FitBox Sports.',
  },
  {
    id: 'shipments-dashboard',
    title: 'Shipments Dashboard',
    category: 'Logistics Tracker',
    year: '2026',
    image: '/images/8H0F8xHRXr2ZTN7DNCu9ju3wtI_y1xV.webp',
    url: 'https://shipments.fitboxsports.in',
    summary:
      'End-to-end fulfillment tracking and dispatch portal built to streamline nationwide parcel monitoring and warehouse status updates.',
  },
  {
    id: 'artika-life',
    title: 'ARTIKA.life',
    category: 'Web Development',
    year: '2025',
    image: '/projects/artika.webp',
    url: 'https://github.com/diwakar-web/ARTIKA.life',
    summary:
      'Creative studio web experience pairing intentional visual hierarchy with fluid motion transitions and full-stack architecture.',
  },
  {
    id: 'vigyx',
    title: 'VIGYX',
    category: 'Interactive Platform',
    year: '2025',
    image: '/images/lynJzJlavoh0RLi88K1ARkFxY3Q_HOfA.webp',
    url: 'https://github.com/diwakar-web/VIGYX',
    summary:
      'Modern web platform crafted around modular UI components, responsive layouts, and performance-focused frontend engineering.',
  },
  {
    id: 'project-watermelon',
    title: 'Project Watermelon',
    category: 'Web Design | Brand Exploration',
    year: '2025',
    image: '/projects/watermelon.webp',
    url: 'https://watermelondn.vercel.app/',
    summary:
      'High-impact visual design exploration pushing bold color contrast, expressive typography, and smooth interactive micro-states.',
  },
  {
    id: 'bmw-template',
    title: 'BMW Template',
    category: 'Automotive Web Design',
    year: '2025',
    image: '/images/g3Cl8JHjp3fLtYQWqdmRVm139M_HOfA.webp',
    url: 'https://bmw-template.vercel.app/',
    summary:
      'Interactive automotive showcase template highlighting dynamic spec presentation, editorial framing, and motion rhythm.',
  },
  {
    id: 'cdn-by-dn',
    title: 'CDN-by-DN',
    category: 'CDN Simulation | Edge Network',
    year: '2025',
    image: '/projects/cdn.webp',
    themed: true,
    url: 'https://cdnbydn.vercel.app/',
    summary:
      'Visual content delivery network simulation modeling edge caching, latency routing, and distributed node request visualization.',
  },
  {
    id: 'snooker',
    title: 'Snooker',
    category: 'Retro Game Simulation',
    year: '2025',
    image: '/projects/snooker.webp',
    themed: true,
    url: 'https://snooker-red.vercel.app/',
    summary:
      'Retro browser physics simulation featuring realistic collision mechanics, cue power aiming, and arcade canvas rendering.',
  },
  {
    id: 'weather-extension',
    title: 'Weather Web Extension',
    category: 'Browser Utility | Extension',
    year: '2025',
    image: '/images/VBYtxI2Rz4XFzySO7uSTdtEABf0_002_HOfA.webp',
    url: 'https://webextension01.vercel.app/',
    summary:
      'Lightweight browser extension interface delivering instant weather forecasts with clean UI clarity and minimal overhead.',
  },
];

const PROJECT_MAP = Object.fromEntries(ALL_PROJECTS.map((item) => [item.id, item]));

const pick = (id, slotId, top, height, imageOverride, themedOverride) => {
  const base = PROJECT_MAP[id];
  return {
    ...base,
    slotId,
    top,
    height,
    image: imageOverride || base.image,
    themed: themedOverride !== undefined ? themedOverride : Boolean(base.themed),
  };
};

// 5-column desktop staggered masonry layout featuring theme-matched visuals mapped to Diwakar's 12 projects
export const WORK_COLUMNS = [
  {
    left: -195,
    parallaxSpeed: -160,
    items: [
      pick('fitbox-sports', 'c0-fitbox', 0, 439.432, '/projects/fitbox.webp', false),
      pick('artika-life', 'c0-artika', 451.432, 342.608, '/projects/artika.webp', false),
      pick('cdn-by-dn', 'c0-cdn', 806.04, 391.02, '/projects/cdn.webp', true),
      pick('weather-extension', 'c0-weather', 1209.06, 312.816, '/images/VBYtxI2Rz4XFzySO7uSTdtEABf0_002_HOfA.webp', false),
      pick('shipments-dashboard', 'c0-shipments', 1533.88, 417.088, '/images/8H0F8xHRXr2ZTN7DNCu9ju3wtI_y1xV.webp', false),
    ],
  },
  {
    left: 189.4,
    parallaxSpeed: 190,
    items: [
      pick('aeroxplore', 'c1-aeroxplore', 323.988, 484.12, '/projects/aeroxplore.webp', true),
      pick('admin-dashboard', 'c1-admin', 820.108, 558.6, '/projects/admin.webp', true),
      pick('project-watermelon', 'c1-watermelon', 1390.71, 461.776, '/projects/watermelon.webp', false),
      pick('snooker', 'c1-snooker', 1864.48, 506.464, '/projects/snooker.webp', true),
    ],
  },
  {
    left: 573.8,
    parallaxSpeed: -140,
    items: [
      pick('netrium', 'c2-netrium', 135.926, 312.816, '/images/UDaVy938NzI4eFdvajzkqNa8_HOfA.webp', false),
      pick('vigyx', 'c2-vigyx', 460.742, 417.088, '/images/lynJzJlavoh0RLi88K1ARkFxY3Q_HOfA.webp', false),
      pick('bmw-template', 'c2-bmw', 889.83, 439.432, '/images/g3Cl8JHjp3fLtYQWqdmRVm139M_HOfA.webp', false),
      pick('fitbox-sports', 'c2-fitbox', 1341.26, 342.608, '/images/KthemwYZLMUCcQz7yBrD9QeMhf8_y1xV.webp', false),
      pick('aeroxplore', 'c2-aeroxplore', 1695.87, 391.02, '/projects/aeroxplore.webp', true),
    ],
  },
  {
    left: 958.2,
    parallaxSpeed: 210,
    items: [
      pick('shipments-dashboard', 'c3-shipments', 323.988, 506.464, '/images/KSp1PAnORLh7FEjXPGxFkNKGMk_HOfA.webp', false),
      pick('project-watermelon', 'c3-watermelon', 842.452, 528.808, '/projects/watermelon.webp', false),
      pick('artika-life', 'c3-artika', 1383.26, 484.12, '/projects/artika.webp', false),
    ],
  },
  {
    left: 1342.6,
    parallaxSpeed: -150,
    items: [
      pick('snooker', 'c4-snooker', 0, 342.608, '/projects/snooker.webp', true),
      pick('vigyx', 'c4-vigyx', 354.608, 391.02, '/images/RKGXnzEpqAcAPlG5ElQNbkYEM_HOfA.webp', false),
      pick('weather-extension', 'c4-weather', 757.628, 312.816, '/images/rLbtYzFusW5xUnnkBVOxiyTXw_002_HOfA.webp', false),
      pick('admin-dashboard', 'c4-admin', 1082.44, 417.088, '/projects/admin.webp', true),
      pick('bmw-template', 'c4-bmw', 1511.53, 439.432, '/images/g3Cl8JHjp3fLtYQWqdmRVm139M_HOfA.webp', false),
    ],
  },
];

export const ABOUT_DATA = {
  eyebrow: '(03) ABOUT',
  statement:
    'I design and develop with intention. From UI/UX wireframes to full-stack architectures serving 1M+ users, every detail is engineered to feel effortless.',
  year: 'EST. 2023',
  yearsCopy: '3+ YEARS BUILDING\nPRODUCTS & EXPERIENCES.',
  paragraphs: [
    'Hi, I\'m Diwakar Nagar, a full-stack engineer and designer shaped through real-world systems at FitBox Sports, MERN engineering at IIT Jammu, and 20+ open-source repositories.',
    'Beyond code, I publish aviation chronicles on AeroXplore (appreciated by the IAF Suryakiran Aerobatic Team) and produce independent music with 10K+ Spotify streams.',
  ],
  ctaLabel: 'LET\'S CONNECT',
};

export const ABOUT_PAGE_DATA = {
  eyebrow: '(01) ABOUT',
  bioPrefix: 'I\'m Diwakar Nagar, ',
  bioHighlight: 'a full-stack engineer who also designs.',
  bioSuffix:
    ' From UI systems and React frontends to scalable MERN backends serving 1M+ users, I take digital products from concept to production.',
  headlineTop: 'DESIGNS IT.',
  headlineBottom: 'BUILDS IT.',
  city: 'JAMMU / NEW DELHI',
  since: 'EST. 2023',
  scrollHint: 'SCROLL',
  portraitImage: '/brand/fff.webp',
  letter: {
    eyebrow: '(02) A note from Diwakar',
    deskImage: '/images/CqEj36dOvE6OYfE8ZenIELI_002_FuXE.webp',
    deskAlt: 'A desk lamp glowing over a laptop at night, city lights behind',
    deskCaption: 'Full-stack engineer, UI/UX designer & independent music producer.',
    opening: 'Hi, glad you made it this far.',
    paragraphs: [
      'I started building web interfaces and freelance digital products in 2023 because I cared just as much about how a site feels to scroll as how cleanly the backend runs.',
      'Since then, I\'ve built the end-to-end e-commerce platform and admin operations suite for FitBox Sports (1M+ customers served), deepened MERN engineering at IIT Jammu, ranked Top 2% nationwide (99%) in IIIT Delhi\'s NPTEL Human-Computer Interaction course, and Top 5% at IIIT Hyderabad.',
    ],
    closingPrefix: 'Outside work, I write on ',
    closingHighlight: 'AeroXplore (appreciated by SKAT, IAF)',
    closingSuffix: ' and produce tracks with 10K+ streams on Spotify.',
    signOff: 'Talk soon,',
    signature: 'Diwakar',
    role: 'Diwakar Nagar, Full-Stack Engineer & UI/UX Designer',
  },
  offClock: {
    eyebrow: '(05) Off the clock',
    stageTitle: 'OFF THE CLOCK',
    description:
      'Most of my best ideas start away from VS Code: producing music, writing aviation features for AeroXplore, sketching UI on paper, and slowing down offline.',
    hint: 'Drag to browse',
    frames: [
      {
        index: '01',
        caption: 'Framing light and visual stories before Figma',
        image: '/images/eo2tocBWWUsl6gcZotrhj2ysec_FuXE.webp',
        alt: 'A film camera resting on a sunlit wooden table',
      },
      {
        index: '02',
        caption: 'Early ridge trails around Jammu, phone on silent',
        image: '/images/SS0NYFTg8x0YFegrWWDpsaHsns_FuXE.webp',
        alt: 'A lone runner on a misty mountain ridge',
      },
      {
        index: '03',
        caption: 'Producing mixes behind 10K+ Spotify streams',
        image: '/images/KthemwYZLMUCcQz7yBrD9QeMhf8_FuXE.webp',
        alt: 'A red vinyl record on a turntable',
      },
      {
        index: '04',
        caption: 'Chasing kinetic motion and energy after dark',
        image: '/images/FVmnK4iqQk8XnOvLahuyybdBM4w_FuXE.webp',
        alt: 'A skateboarder in the air at night under street lights',
      },
      {
        index: '05',
        caption: 'First black coffee and morning chess puzzles',
        image: '/images/g5h13L6pkBtpv6CX3UwuqLhpA_FuXE.webp',
        alt: 'An espresso cup beside a tin of coffee and red berries',
      },
      {
        index: '06',
        caption: 'Paper wireframes before writing a line of code',
        image: '/images/8k6TWE3iqxAznSYNUIIJeTJEUlo_FuXE.webp',
        alt: 'Pens and an open sketchbook on a cutting mat',
      },
      {
        index: '07',
        caption: 'Midnight walks listening back to demo stems',
        image: '/images/8H0F8xHRXr2ZTN7DNCu9ju3wtI_FuXE.webp',
        alt: 'A city street at night glowing red',
      },
    ],
  },
  kindWords: {
    eyebrow: '(06) Credentials & Honors',
    title: 'MILESTONES\nEARNED',
    description:
      'Verified production engineering deliverables, academic distinctions, and recognition earned along the way.',
    items: [
      {
        quote:
          'Architected and managed the complete e-commerce platform, internal Admin suite, and Shipments portal serving 1M+ customers at scale.',
        name: 'FitBox Sports',
        role: 'Full-Stack Engineer | 2026',
        company: 'E-COMMERCE & OPERATIONS',
      },
      {
        quote:
          'Secured 99% score (Top 2% of 23,139 candidates) in the 12-week NPTEL Elite Human-Computer Interaction course covering UI/UX, IoT & AI interfaces.',
        name: 'IIIT Delhi',
        role: 'NPTEL Elite Topper | Top 2%',
        company: 'HUMAN COMPUTER INTERACTION',
      },
      {
        quote:
          'Published feature journalism on the Indian Air Force Suryakiran Aerobatic Team via AeroXplore.in, officially recognized and applauded by SKAT.',
        name: 'Suryakiran Aerobatic Team',
        role: 'IAF Recognition | AeroXplore.in',
        company: 'AVIATION & EDITORIAL',
      },
      {
        quote:
          'Engineered MERN stack web applications alongside database modeling, Git workflows, Figma systems, and collaborative architecture at IIT Jammu.',
        name: 'IIT Jammu',
        role: 'Full-Stack Web Dev | 2025',
        company: 'MERN STACK & SYSTEMS',
      },
      {
        quote:
          'Achieved 87% (Top 5% of 28,451 candidates) in Privacy & Security in Online Social Media with IIIT Hyderabad, applying security-first design.',
        name: 'IIIT Hyderabad',
        role: 'NPTEL Elite | Top 5%',
        company: 'PRIVACY & SECURITY',
      },
      {
        quote:
          'Surpassed 10K+ Spotify streams on original releases while collaborating across 25+ Indian & international audio productions as an independent producer.',
        name: 'Independent Producer',
        role: '10,800+ Monthly Listeners',
        company: 'MUSIC & SOUND DESIGN',
      },
    ],
  },
  nextStep: {
    eyebrow: '(07) What\'s next',
    availability: 'Open for freelance & engineering roles',
    titleTop: 'Let\'s',
    titleBottom: 'build.',
    note: 'Have an ambitious product, site, or collaboration in mind? Tell me what you\'re building.',
    ctaLabel: 'Start a project',
    email: 'diwakarnagar01@gmail.com',
    bgImage: '/images/vVe3czE7b4HhMeHXpBsUfRF2VUA_002_FuXE.webp',
    bgAlt: 'Silhouette of a person in profile against a red-lit wall',
  },
};

export const SERVICES_DATA = {
  eyebrow: '(04) SERVICES',
  title: 'SERVICES',
  subtitle: 'SIX DISCIPLINES. COMBINED FROM FIRST WIREFRAME TO LIVE DEPLOY.',
  items: [
    {
      title: 'Full-Stack Web',
      image: '/projects/admin.webp',
      themed: true,
      summary: 'MERN stack applications, REST APIs, MongoDB & SQL databases built for scale.',
    },
    {
      title: 'UI/UX & Visual',
      image: '/projects/artika.webp',
      summary: 'Clean interfaces, Figma design systems, Canva creatives & HCI-grounded UX.',
    },
    {
      title: 'E-Commerce',
      image: '/projects/fitbox.webp',
      summary: 'High-volume storefronts, payment flows, admin panels & shipment dashboards.',
    },
    {
      title: 'Interactive UI',
      image: '/images/g3Cl8JHjp3fLtYQWqdmRVm139M_HOfA.webp',
      summary: 'React motion systems, GSAP choreography & responsive micro-interactions.',
    },
    {
      title: 'Tools & Cloud',
      image: '/projects/cdn.webp',
      themed: true,
      summary: 'Git/GitHub workflows, Vercel deployments, performance optimization & SEO.',
    },
    {
      title: 'Sound & Media',
      image: '/images/KthemwYZLMUCcQz7yBrD9QeMhf8_y1xV.webp',
      summary: 'Music production (10K+ Spotify streams), audio editing & digital branding.',
    },
  ],
};

export const WORKED_WITH_DATA = {
  eyebrow: '(05) WORKED WITH',
  title: 'WORKED WITH',
  subtitle: 'TEAMS, INSTITUTIONS & PLATFORMS I\'VE BUILT WITH, STUDIED UNDER, AND DELIVERED FOR.',
  items: [
    { id: 'fitbox', name: 'FITBOX SPORTS', number: '01', span: 'hero-tile', logo: '/logo/fitbox.webp' },
    { id: 'iit-jammu', name: 'IIT JAMMU', number: '02', span: 'normal', logo: '/logo/iitj.webp' },
    { id: 'gdg', name: 'GDG JAMMU', number: '03', span: 'normal', logo: '/logo/gdg2.webp' },
    { id: 'artika', name: 'ARTIKA', number: '04', span: 'normal', logo: '/logo/artika.webp' },
    { id: 'netrium', name: 'NETRIUM', number: '05', span: 'normal', logo: '/logo/netrium.webp' },
    { id: 'aeroxplore', name: 'AEROXPLORE', number: '06', span: 'tall-tile', logo: '/logo/aeroxplore.webp' },
  ],
  ctaEyebrow: '+ (YOUR TEAM)',
  ctaTitle: 'LET\'S BUILD YOURS NEXT',
};

export const CERTIFICATIONS_DATA = {
  eyebrow: '(06) CERTIFICATIONS & LICENSES',
  title: 'CERTIFICATIONS',
  subtitle:
    'VERIFIED CREDENTIALS, INTERNSHIPS & ACADEMIC HONORS. HOVER TO REVEAL FULL COLOR, CLICK TO INSPECT.',
  countLabel: '08 VERIFIED CREDENTIALS',
  ctaEyebrow: '+ (FULL RECORD)',
  ctaTitle: 'DOWNLOAD FULL RESUME',
  items: [
    {
      id: 'nptel-hci',
      number: '01',
      span: 'hero-tile',
      title: 'HUMAN COMPUTER INTERACTION',
      issuer: 'NPTEL | IIIT Delhi',
      period: 'Jan 2026 to Apr 2026',
      category: 'NPTEL Elite',
      badge: 'Top 2% | 99%',
      credentialId: 'NPTEL26CS70S256800507',
      image: '/Certificates/hci.webp',
      summary:
        'Ranked in the Top 2% nationwide out of 23,139 candidates with a 99% consolidated score (25/25 online assignments, 73.75/75 proctored exam).',
      verifyUrl: '',
    },
    {
      id: 'fitbox-internship',
      number: '02',
      span: 'tall-tile',
      title: 'FULL-STACK & WEB DEV INTERNSHIP',
      issuer: 'FitBox Sports',
      period: 'May 2026 to Jul 2026',
      category: 'Internship',
      badge: '2026 | Production',
      credentialId: 'FitBox Sports | 3 Months',
      image: '/Certificates/fitbox.webp',
      summary:
        'Completed full-stack web development internship contributing production e-commerce architecture, operational dashboards, and storefront performance workflows.',
      verifyUrl: '',
    },
    {
      id: 'iitj-internship',
      number: '03',
      span: 'tall-tile',
      title: 'FULL-STACK WEB DEVELOPMENT INTERNSHIP',
      issuer: 'I3C IIT Jammu | Techible',
      period: 'Jun 2025 to Aug 2025',
      category: 'Internship',
      badge: 'IIT Jammu | MERN',
      credentialId: 'TEC/IIT/SS25/C/M4/0106',
      image: '/Certificates/iitj.webp',
      summary:
        'Summer School 2025 intensive at IIT Jammu focused on MERN stack systems engineering, database modeling, collaborative Git workflows, and UI systems.',
      verifyUrl: '',
    },
    {
      id: 'nptel-privacy',
      number: '04',
      span: 'normal',
      title: 'PRIVACY & SECURITY IN SOCIAL MEDIA',
      issuer: 'NPTEL | IIIT Hyderabad',
      period: 'Jul 2026 to Oct 2026',
      category: 'NPTEL Elite',
      badge: 'Top 5% | 87%',
      credentialId: 'NPTEL26CS141S1056700405',
      image: '/Certificates/privacy.webp',
      summary:
        'Earned NPTEL Elite certification ranking in the Top 5% among 28,451 candidates with an 87% consolidated score.',
      verifyUrl: '',
    },
    {
      id: 'aws-cloud',
      number: '05',
      span: 'normal',
      title: 'AWS ACADEMY CLOUD FOUNDATIONS',
      issuer: 'Amazon Web Services',
      period: 'Jun 2025',
      category: 'Cloud License',
      badge: '20 Hours | Credly',
      credentialId: 'Credly | uD1Rngey',
      image: '/Certificates/aws.webp',
      summary:
        'Completed 20 hours of AWS Academy Graduate coursework covering core AWS cloud architecture, security, compute, networking, and storage fundamentals.',
      verifyUrl: 'https://www.credly.com/go/uD1Rngey',
    },
    {
      id: 'gcp-bigdata',
      number: '06',
      span: 'normal',
      title: 'GOOGLE CLOUD BIG DATA & ML FUNDAMENTALS',
      issuer: 'Google Cloud | Coursera',
      period: 'Nov 2023',
      category: 'Cloud & ML',
      badge: 'Verified',
      credentialId: 'ZVH37IU7MBX3',
      image: '/Certificates/cloud.webp',
      summary:
        'Authorized by Google Cloud and offered through Coursera, covering data pipelines, BigQuery analytics, and machine learning workflows on GCP.',
      verifyUrl: 'https://coursera.org/verify/ZVH37IU7MBX3',
    },
    {
      id: 'udemy-dsa',
      number: '07',
      span: 'normal',
      title: 'DATA STRUCTURES & ALGORITHMS IN C',
      issuer: 'Udemy',
      period: 'Apr 2024',
      category: 'CS Core',
      badge: '10.5 Hours',
      credentialId: 'UC-11904100-c3dc-4cba-a2e2-979ed75673fc',
      image: '/Certificates/dsa.webp',
      summary:
        'Hands-on mastery of memory layout, pointers, recursion, linked structures, trees, graphs, and algorithmic complexity in C.',
      verifyUrl: 'https://ude.my/UC-11904100-c3dc-4cba-a2e2-979ed75673fc',
    },
    {
      id: 'sololearn-python',
      number: '08',
      span: 'normal',
      title: 'INTRODUCTION TO PYTHON',
      issuer: 'Sololearn',
      period: 'Mar 2024',
      category: 'Programming',
      badge: 'Verified ID',
      credentialId: 'CC-SFGRTCFI',
      image: '/Certificates/python.webp',
      summary:
        'Verified Python fundamentals covering control flow, data structures, functions, scripting, and problem-solving patterns.',
      verifyUrl: '',
    },
  ],
};

export const VALUES_DATA = {
  eyebrow: '(07) VALUES',
  title: 'MY\nVALUES',
  intro: 'Every interface and backend line follows a quiet standard: clarity first, zero bloat, and craft that holds up in production.',
  items: [
    {
      title: 'Design with intention',
      description:
        'Rooted in IIIT Delhi HCI fundamentals, every screen reduces cognitive load so complex flows feel natural and immediate.',
    },
    {
      title: 'Engineered to scale',
      description:
        'Proven across production e-commerce serving 1M+ customers with fast queries, resilient state, and zero fragile shortcuts.',
    },
    {
      title: 'Shipped end to end',
      description:
        'From Figma exploration and frontend motion to MongoDB schemas and Vercel deploys, one owner keeps the vision intact.',
    },
    {
      title: 'Performance first',
      description:
        '95+ Lighthouse benchmarks, disciplined bundle sizes, and 60fps GSAP scroll transitions that stay smooth across every screen.',
    },
    {
      title: 'Cross-disciplinary curiosity',
      description:
        'Software, aviation journalism on AeroXplore, chess strategy, and music production all sharpen how I pace and structure work.',
    },
    {
      title: 'Honest craft',
      description:
        'Transparent communication, maintainable codebases, and digital products I am proud to put my name behind.',
    },
  ],
  note: 'WHERE CLARITY, ENGINEERING AND ATMOSPHERE MEET.',
};

export const CONTACT_PAGE_DATA = {
  eyebrow: '(01) GET IN TOUCH',
  title: 'LET\'S TALK',
  backdropImage: '/brand/LONDON.webp',
  logoImage: '/brand/logo.webp',
  nameLabel: 'WHAT\'S YOUR NAME',
  namePlaceholder: 'Alex Rivera',
  emailLabel: 'YOUR E-MAIL',
  emailPlaceholder: 'alex@company.com',
  projectLabel: 'TELL ME ABOUT YOUR PROJECT',
  projectPlaceholder: 'A full-stack web app, an e-commerce store, a portfolio redesign...',
  submitLabel: 'SEND MESSAGE',
  emailAddress: 'diwakarnagar01@gmail.com',
  whatsappNumber: '919906251573',
  details: [
    { label: 'EMAIL', value: 'diwakarnagar01@gmail.com', href: 'mailto:diwakarnagar01@gmail.com' },
    { label: 'PHONE / WHATSAPP', value: '+91 99062 51573', href: 'tel:+919906251573' },
    { label: 'GITHUB', value: 'github.com/diwakar-web', href: 'https://github.com/diwakar-web' },
  ],
};

export const FOOTER_DATA = {
  sitemapLeft: [
    { label: 'Home', path: '/', target: '#hero' },
    { label: 'Work', path: '/work', target: '#work' },
    { label: 'Contact', path: '/contact', target: null },
    { label: 'Resume (PDF)', href: '/docs/Diwakar-Resume.pdf', download: 'Diwakar-Resume.pdf' },
  ],
  sitemapRight: [
    { label: 'About', path: '/about', target: '#about' },
    { label: 'Services', path: '/', target: '#services' },
    { label: 'Worked With', path: '/', target: '#worked-with' },
    { label: 'Certifications', path: '/', target: '#certifications' },
    { label: 'Values', path: '/', target: '#values' },
  ],
  details: [
    { label: 'diwakarnagar01@gmail.com', href: 'mailto:diwakarnagar01@gmail.com' },
    { label: '+91 99062 51573', href: 'tel:+919906251573' },
    { label: 'Based in India, working globally', href: null },
    { label: 'Open for projects', path: '/contact' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/diwakar-web' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/diwakarnagar' },
    { label: 'Instagram', href: 'https://www.instagram.com/diwakar_nagar01' },
    { label: 'X/Twitter', href: 'https://x.com/diwakar_nagar01' },
  ],
  wordmark: 'DIWAKAR NAGAR',
  bottomBar: [
    '2026 DIWAKAR NAGAR',
    'FULL-STACK ENGINEER',
    'OPEN FOR PROJECTS',
    'DESIGNED & BUILT BY DIWAKAR',
  ],
};
