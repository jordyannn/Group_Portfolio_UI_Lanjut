/**
 * Studio 05 — Unified Team Portfolio Data
 * Visual DNA inspired by hiartem.com obsidian-to-aurora spectral lighting.
 */

function createArtwork({ bg1, bg2, glow, accent, pattern = 'aurora', label = '', code = '' }) {
  const patterns = {
    aurora: `
      <circle cx="480" cy="140" r="210" fill="${glow}" fill-opacity="0.28" filter="url(#blur)"/>
      <circle cx="170" cy="340" r="180" fill="${accent}" fill-opacity="0.2" filter="url(#blur)"/>
      <rect x="76" y="72" width="488" height="292" rx="22" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.14)"/>
      <line x1="76" y1="126" x2="564" y2="126" stroke="rgba(255,255,255,0.09)"/>
      <circle cx="106" cy="99" r="5" fill="${accent}" fill-opacity="0.85"/>
      <circle cx="126" cy="99" r="5" fill="rgba(255,255,255,0.28)"/>
      <circle cx="146" cy="99" r="5" fill="rgba(255,255,255,0.16)"/>
      <rect x="108" y="156" width="214" height="176" rx="14" fill="rgba(255,255,255,0.05)" stroke="${accent}" stroke-opacity="0.34"/>
      <rect x="342" y="156" width="190" height="80" rx="14" fill="${accent}" fill-opacity="0.14" stroke="rgba(255,255,255,0.16)"/>
      <rect x="342" y="252" width="190" height="80" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <path d="M132 292 C178 228, 232 268, 294 198" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
    `,
    transit: `
      <circle cx="490" cy="130" r="220" fill="${glow}" fill-opacity="0.26" filter="url(#blur)"/>
      <path d="M58 310 C180 180, 290 315, 420 190 S545 140, 595 168" fill="none" stroke="${accent}" stroke-width="3.2" stroke-opacity="0.85"/>
      <path d="M58 345 C195 230, 305 348, 435 235 S550 185, 595 210" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5" stroke-dasharray="6 8"/>
      <circle cx="176" cy="242" r="10" fill="#070607" stroke="${accent}" stroke-width="3"/>
      <circle cx="348" cy="245" r="10" fill="#070607" stroke="#ffffff" stroke-width="2.5"/>
      <circle cx="486" cy="166" r="14" fill="${accent}" fill-opacity="0.24" stroke="${accent}" stroke-width="2.5"/>
      <rect x="76" y="74" width="212" height="96" rx="16" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)"/>
      <rect x="98" y="98" width="96" height="10" rx="5" fill="${accent}" fill-opacity="0.75"/>
      <rect x="98" y="122" width="154" height="8" rx="4" fill="rgba(255,255,255,0.28)"/>
      <rect x="98" y="140" width="118" height="8" rx="4" fill="rgba(255,255,255,0.16)"/>
    `,
    ledger: `
      <circle cx="160" cy="120" r="200" fill="${glow}" fill-opacity="0.26" filter="url(#blur)"/>
      <rect x="72" y="68" width="496" height="304" rx="22" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.14)"/>
      <rect x="102" y="102" width="142" height="72" rx="14" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-opacity="0.38"/>
      <rect x="260" y="102" width="136" height="72" rx="14" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.12)"/>
      <rect x="412" y="102" width="126" height="72" rx="14" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.12)"/>
      <rect x="102" y="198" width="436" height="36" rx="10" fill="rgba(255,255,255,0.05)"/>
      <rect x="102" y="248" width="436" height="36" rx="10" fill="rgba(255,255,255,0.035)"/>
      <rect x="102" y="298" width="436" height="36" rx="10" fill="rgba(255,255,255,0.025)"/>
      <circle cx="126" cy="216" r="5" fill="${accent}"/>
      <circle cx="126" cy="266" r="5" fill="#3ea790"/>
      <circle cx="126" cy="316" r="5" fill="rgba(255,255,255,0.4)"/>
    `,
    stage: `
      <circle cx="320" cy="210" r="195" fill="${glow}" fill-opacity="0.32" filter="url(#blur)"/>
      <ellipse cx="320" cy="356" rx="188" ry="30" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-opacity="0.55"/>
      <ellipse cx="320" cy="356" rx="116" ry="16" fill="none" stroke="rgba(255,255,255,0.35)"/>
      <polygon points="212,352 428,352 384,84 256,84" fill="url(#beam)"/>
      <circle cx="320" cy="202" r="58" fill="rgba(255,255,255,0.08)" stroke="${accent}" stroke-width="1.6"/>
      <circle cx="320" cy="202" r="98" fill="none" stroke="rgba(255,255,255,0.14)" stroke-dasharray="4 6"/>
    `,
    portrait: `
      <circle cx="320" cy="190" r="175" fill="${glow}" fill-opacity="0.32" filter="url(#blur)"/>
      <circle cx="320" cy="166" r="64" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
      <circle cx="320" cy="166" r="40" fill="${accent}" fill-opacity="0.28"/>
      <path d="M188 398 C188 292, 452 292, 452 398" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <circle cx="320" cy="220" r="142" fill="none" stroke="${accent}" stroke-opacity="0.2" stroke-dasharray="3 7"/>
    `,
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 460">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.02"/>
        <stop offset="55%" stop-color="${accent}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0.32"/>
      </linearGradient>
      <filter id="blur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="46"/>
      </filter>
    </defs>
    <rect width="640" height="460" fill="url(#bg)"/>
    ${patterns[pattern] || patterns.aurora}
    ${
      code
        ? `<text x="36" y="42" fill="${accent}" fill-opacity="0.82" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="1.4">${code}</text>`
        : ''
    }
    ${
      label
        ? `<text x="36" y="424" fill="#ffffff" fill-opacity="0.72" font-family="Instrument Sans, sans-serif" font-size="15" font-weight="500">${label}</text>`
        : ''
    }
  </svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const teamInfo = {
  name: 'Studio 05',
  brandMark: 'Studio 05®',
  tagline: 'Indonesia · Remote · UI Lanjut Collective',
  headline: 'Interfaces shaped by clarity and kinetic craft.',
  subheadline:
    'We are a five-person frontend and product design collective crafting modular Vue 3 systems, cinematic scroll experiences, and zero-noise digital products.',
  heroNote: '5 builders · 1 seamless craft',
  email: 'hello@studio05.design',
  github: 'https://github.com/studio05-team',
  linkedin: 'https://linkedin.com/company/studio05-design',
  location: 'Jakarta · Bandung · Yogyakarta · Surabaya',
  availability: 'Available for Q2–Q3 collaborations & academic showcase',
}

export const teamValues = [
  {
    index: '01',
    title: 'Obsidian clarity over clutter',
    description:
      'We build hierarchy through typographic scale, spatial weight, and negative space—removing decoration until every pixel earns its place.',
    metric: 'Typography-first',
  },
  {
    index: '02',
    title: 'Seamless motion architecture',
    description:
      'Scroll choreography driven by Lenis and GSAP ScrollTrigger keeps transitions continuous across every viewport without harsh section cuts.',
    metric: '60fps GPU-safe',
  },
  {
    index: '03',
    title: 'Modular Vue 3 engineering',
    description:
      'Composition API primitives, tokenized design layers, and predictable component contracts built to scale from prototype to production.',
    metric: 'Composition API',
  },
]

export const marqueeCards = [
  {
    id: 'm1',
    title: 'Monolith Archive Reader',
    tag: 'Editorial Web · 2026',
    tilt: '-2.6deg',
    image: createArtwork({
      bg1: '#050608',
      bg2: '#0f2d34',
      glow: '#267176',
      accent: '#5cffc0',
      pattern: 'aurora',
      code: '01 / EDITORIAL',
      label: 'Monolith Archive Reader',
    }),
  },
  {
    id: 'm2',
    title: 'Civic Transit Wayfinder',
    tag: 'Wayfinding · 2026',
    tilt: '2.1deg',
    image: createArtwork({
      bg1: '#050914',
      bg2: '#0f2854',
      glow: '#1537b3',
      accent: '#5cffc0',
      pattern: 'transit',
      code: '02 / TRANSIT UI',
      label: 'Civic Transit Wayfinder',
    }),
  },
  {
    id: 'm3',
    title: 'Optical Light Stage',
    tag: 'Interactive UI · 2026',
    tilt: '-1.8deg',
    image: createArtwork({
      bg1: '#050607',
      bg2: '#10313d',
      glow: '#3ea790',
      accent: '#5cffc0',
      pattern: 'stage',
      code: '03 / MOTION LAB',
      label: 'Optical Light Stage',
    }),
  },
  {
    id: 'm4',
    title: 'Ledger Workspace',
    tag: 'SaaS Product · 2025',
    tilt: '2.8deg',
    image: createArtwork({
      bg1: '#070a0f',
      bg2: '#133a44',
      glow: '#267176',
      accent: '#95eabb',
      pattern: 'ledger',
      code: '04 / SAAS SYSTEM',
      label: 'Ledger Workspace',
    }),
  },
  {
    id: 'm5',
    title: 'Design Token Matrix',
    tag: 'System Spec · 2026',
    tilt: '-2.2deg',
    image: createArtwork({
      bg1: '#07070b',
      bg2: '#0d2638',
      glow: '#0f445d',
      accent: '#5cffc0',
      pattern: 'aurora',
      code: '05 / TOKENS',
      label: 'Studio 05 Design Tokens',
    }),
  },
  {
    id: 'm6',
    title: 'Kinetic Scroll Study',
    tag: 'GSAP + Lenis · 2026',
    tilt: '1.9deg',
    image: createArtwork({
      bg1: '#06070a',
      bg2: '#0c302c',
      glow: '#00c479',
      accent: '#5cffc0',
      pattern: 'stage',
      code: '06 / CHOREOGRAPHY',
      label: 'ScrollTrigger & Lenis Sync',
    }),
  },
]

export const capabilities = [
  {
    index: '01',
    title: 'Design Systems & Tokens',
    description:
      'Three-layer CSS custom property architectures, responsive type ramps, and reusable Vue 3 primitives.',
  },
  {
    index: '02',
    title: 'Scroll Choreography & Motion',
    description:
      'Lenis inertia physics paired with GSAP ScrollTrigger timelines for continuous, filmic visual continuity.',
  },
  {
    index: '03',
    title: 'UX Architecture & Wayfinding',
    description:
      'Research-driven user flows, accessible WCAG AA+ contrast pairs, and intuitive navigation hierarchies.',
  },
  {
    index: '04',
    title: 'Frontend Engineering',
    description:
      'Clean Composition API codebases, Vue Router multi-view orchestration, and lean Vite production bundles.',
  },
]

export const teamMembers = [
  {
    id: 'jordan',
    index: '01',
    name: 'Jordan',
    role: 'Fullstack Software & DevOps Engineer',
    location: 'Jakarta, ID',
    bio: 'I build fullstack web apps, backend APIs, and containerized setups for real teams.',
    skills: ['Next.js', '.NET 10', 'Laravel', 'FastAPI', 'PostgreSQL', 'Kubernetes'],
    note: 'Fullstack & DevOps',
    accent: '#5cffc0',
    avatar: '/foto/jordan/profile-editorial.webp',
    links: {
      email: 'mailto:jordantvyt1@gmail.com',
      github: 'https://github.com/jordyannn',
      linkedin: 'https://github.com/jordyannn',
    },
  },
  {
    id: 'marta',
    index: '02',
    name: 'Marta',
    role: 'UX & Wayfinding Lead',
    location: 'Bandung, ID',
    bio: 'Approaches digital products through research-backed spatial hierarchy and calm micro-interactions. Committed to accessible, human-paced interfaces.',
    skills: ['UX Strategy', 'User Flows', 'WCAG Accessibility', 'Usability Testing', 'Figma'],
    note: 'Human-paced UX',
    accent: '#6dcea4',
    avatar: createArtwork({
      bg1: '#050a18',
      bg2: '#102d5c',
      glow: '#1537b3',
      accent: '#5cffc0',
      pattern: 'portrait',
      code: 'MEMBER 02',
      label: 'Marta · UX & Wayfinding Lead',
    }),
    links: {
      email: 'mailto:marta@studio05.design',
      github: 'https://github.com/studio05-team',
      linkedin: 'https://linkedin.com/company/studio05-design',
    },
  },
  {
    id: 'nadya',
    index: '03',
    name: 'Nadya',
    role: 'Visual & Typography Lead',
    location: 'Yogyakarta, ID',
    bio: 'Blends print-inspired editorial pacing with responsive web engineering. Builds expressive yet restrained layouts that prioritize reading comfort and visual poise.',
    skills: ['Art Direction', 'Responsive Type', 'Brand Systems', 'Visual Storytelling', 'CSS Grid'],
    note: 'Type & rhythm',
    accent: '#95eabb',
    avatar: createArtwork({
      bg1: '#08090c',
      bg2: '#0f3c42',
      glow: '#3ea790',
      accent: '#95eabb',
      pattern: 'portrait',
      code: 'MEMBER 03',
      label: 'Nadya · Visual & Typography Lead',
    }),
    links: {
      email: 'mailto:nadya@studio05.design',
      github: 'https://github.com/studio05-team',
      linkedin: 'https://linkedin.com/company/studio05-design',
    },
  },
  {
    id: 'shafira',
    index: '04',
    name: 'Shafira',
    role: 'Product & IA Lead',
    location: 'Surabaya, ID',
    bio: 'Designs structured workflows and modular interfaces for complex tools. Believes clarity is achieved by removing unnecessary decisions rather than adding options.',
    skills: ['Information Architecture', 'Data Ergonomics', 'Product Scoping', 'UX Audit', 'QA'],
    note: 'Structure & logic',
    accent: '#3ea790',
    avatar: createArtwork({
      bg1: '#070a10',
      bg2: '#172c3c',
      glow: '#0f445d',
      accent: '#5cffc0',
      pattern: 'portrait',
      code: 'MEMBER 04',
      label: 'Shafira · Product & IA Lead',
    }),
    links: {
      email: 'mailto:shafira@studio05.design',
      github: 'https://github.com/studio05-team',
      linkedin: 'https://linkedin.com/company/studio05-design',
    },
  },
  {
    id: 'denis',
    index: '03',
    name: 'Denis Hendri Wawo',
    role: 'Fullstack Software Engineer & Cyber Security',
    location: 'Jakarta, ID',
    bio: 'Mahasiswa Sistem Informasi Telkom University yang berfokus pada Software Engineering, pengembangan web full-stack, dan keamanan siber tersertifikasi. Di tim ini menangani logika aplikasi Vue, routing, struktur Mock API, serta komponen antarmuka interaktif.',
    skills: ['Vue.js', 'Next.js', 'TypeScript', 'Laravel', 'Express.js', 'Python', 'MySQL', 'Linux'],
    note: 'Fullstack & Security',
    accent: '#5cffc0',
    avatar: '/foto/denis/profile.jpg',
    links: {
      email: 'mailto:hendrikdenis3@gmail.com',
      github: 'https://github.com/JU5T4F0X',
      linkedin: 'https://www.linkedin.com/in/denis-hendri-wawo-900613385/',
    },
  },
]

export const projects = [
  {
    id: 'monolith-archive',
    index: '01',
    title: 'Monolith Archive Reader',
    category: 'Editorial Web',
    year: '2026',
    featured: true,
    accent: '#5cffc0',
    summary:
      'A long-form digital publication and monograph reader designed for distraction-free reading with adaptive typography and chapter choreography.',
    technologies: ['Vue 3', 'Vue Router', 'GSAP', 'CSS Tokens', 'Vite'],
    liveUrl: 'https://github.com/studio05-team',
    repoUrl: 'https://github.com/studio05-team',
    coverImage: createArtwork({
      bg1: '#050608',
      bg2: '#0f2d34',
      glow: '#267176',
      accent: '#5cffc0',
      pattern: 'aurora',
      code: 'CASE 01 · EDITORIAL WEB',
      label: 'Monolith Archive Reader',
    }),
    background:
      'Digital archives and academic journals frequently suffer from cramped multi-column layouts, intrusive sidebars, and erratic mobile line lengths that exhaust readers within minutes.',
    objective:
      'Craft a serene, print-inspired web publication platform with strict typographic rhythm, continuous chapter tracking, and zero visual friction across desktop and mobile.',
    features: [
      'Fluid clamp() typographic scale locked to an ergonomic 60ch reading measure',
      'Sticky chapter progress timeline synchronized smoothly with scroll progress',
      'Keyboard-accessible footnote drawer and instant section jump navigation',
      'Sub-second static bundle engineered with Vite and tree-shaken Vue 3 modules',
    ],
    visualDocs: [
      {
        title: 'Editorial Grid & Type Scale',
        caption: '960px reading column balanced with generous obsidian whitespace and Instrument Sans display headers.',
        image: createArtwork({
          bg1: '#060709',
          bg2: '#133136',
          glow: '#267176',
          accent: '#5cffc0',
          pattern: 'aurora',
          code: 'DOC 01 · GRID',
          label: 'Typography & Editorial Measure',
        }),
      },
      {
        title: 'Chapter Progress Choreography',
        caption: 'Continuous scroll-scrubbed reading rail tracking active essay segments without jitter.',
        image: createArtwork({
          bg1: '#060d1d',
          bg2: '#0f3056',
          glow: '#0f445d',
          accent: '#95eabb',
          pattern: 'transit',
          code: 'DOC 02 · SCROLL',
          label: 'Sticky Chapter Timeline',
        }),
      },
      {
        title: 'Adaptive Mobile Reading Sheet',
        caption: 'Thumb-reachable chapter switcher preserving scroll inertia on narrow screens.',
        image: createArtwork({
          bg1: '#09090d',
          bg2: '#1b2d32',
          glow: '#3ea790',
          accent: '#5cffc0',
          pattern: 'stage',
          code: 'DOC 03 · MOBILE',
          label: 'Responsive Breakpoint System',
        }),
      },
    ],
    contributions: [
      {
        memberId: 'jordan',
        memberName: 'Jordan',
        role: 'Design Systems Lead',
        contribution: 'Defined spacing rhythm, token layers, and reusable glass surface primitives.',
      },
      {
        memberId: 'nadya',
        memberName: 'Nadya',
        role: 'Visual & Typography Lead',
        contribution: 'Directed the Instrument Sans + IBM Plex Mono hierarchy and long-form reading cadence.',
      },
      {
        memberId: 'denis',
        memberName: 'Denis',
        role: 'Frontend & Motion Engineer',
        contribution: 'Implemented the Vue 3 reader architecture and GSAP scroll-synced chapter indicator.',
      },
    ],
  },
  {
    id: 'civic-transit-wayfinder',
    index: '02',
    title: 'Civic Transit Wayfinder',
    category: 'Mobile & Web System',
    year: '2026',
    featured: true,
    accent: '#6dcea4',
    summary:
      'A commuter route-planning web app transforming multi-modal bus and rail transfers into crisp, scannable spatial step cards.',
    technologies: ['Vue 3', 'Pinia', 'SVG Corridors', 'WCAG AA+', 'Vite'],
    liveUrl: 'https://github.com/studio05-team',
    repoUrl: 'https://github.com/studio05-team',
    coverImage: createArtwork({
      bg1: '#050914',
      bg2: '#0f2854',
      glow: '#1537b3',
      accent: '#5cffc0',
      pattern: 'transit',
      code: 'CASE 02 · WAYFINDING',
      label: 'Civic Transit Wayfinder',
    }),
    background:
      'Daily public transit riders often face dense timetable matrices and cluttered map pins with poor readability in bright outdoor glare or crowded commutes.',
    objective:
      'Deliver a high-contrast, accessible wayfinding application that clarifies the next transfer platform and arrival window in under 3 seconds.',
    features: [
      'WCAG AA+ contrast tokens validated for outdoor legibility',
      'Step-by-step transfer cards with instant corridor and line filtering',
      'Full keyboard navigation and semantic ARIA landmarks for screen readers',
      'Ultra-lightweight custom SVG transit spine with zero heavy map tile bloat',
    ],
    visualDocs: [
      {
        title: 'Transfer Step Card Anatomy',
        caption: 'Color-coded route badges paired with plain-language platform instructions.',
        image: createArtwork({
          bg1: '#050a18',
          bg2: '#132e5e',
          glow: '#1537b3',
          accent: '#5cffc0',
          pattern: 'ledger',
          code: 'DOC 01 · CARDS',
          label: 'Step-by-Step Transfer Cards',
        }),
      },
      {
        title: 'Vector Corridor Diagram',
        caption: 'Interactive SVG spine illuminating stops, interchanges, and walking legs.',
        image: createArtwork({
          bg1: '#061018',
          bg2: '#0f3c48',
          glow: '#267176',
          accent: '#95eabb',
          pattern: 'transit',
          code: 'DOC 02 · CORRIDOR',
          label: 'SVG Interchange Spine',
        }),
      },
      {
        title: 'Accessibility & Motion Audit',
        caption: 'Verified focus indicators, logical heading order, and prefers-reduced-motion fallbacks.',
        image: createArtwork({
          bg1: '#07080d',
          bg2: '#1a2736',
          glow: '#3ea790',
          accent: '#5cffc0',
          pattern: 'aurora',
          code: 'DOC 03 · AUDIT',
          label: 'WCAG AA+ Verification',
        }),
      },
    ],
    contributions: [
      {
        memberId: 'marta',
        memberName: 'Marta',
        role: 'UX & Wayfinding Lead',
        contribution: 'Led commuter journey mapping, wireframes, and WCAG contrast verification.',
      },
      {
        memberId: 'shafira',
        memberName: 'Shafira',
        role: 'Product & IA Lead',
        contribution: 'Modeled multi-transfer route schemas and streamlined corridor filtering.',
      },
      {
        memberId: 'denis',
        memberName: 'Denis',
        role: 'Frontend & Motion Engineer',
        contribution: 'Built responsive Vue components and animated SVG corridor state transitions.',
      },
    ],
  },
  {
    id: 'optical-light-stage',
    index: '03',
    title: 'Optical Light Stage',
    category: 'Interactive UI',
    year: '2026',
    featured: true,
    accent: '#5cffc0',
    summary:
      'An interactive portfolio showcase blending deep obsidian glassmorphism, evolving spectral lighting, and GSAP + Lenis scroll choreography.',
    technologies: ['Vue 3', 'GSAP ScrollTrigger', 'Lenis', 'HTML5 Canvas', 'Vue Router'],
    liveUrl: 'https://github.com/studio05-team',
    repoUrl: 'https://github.com/studio05-team',
    coverImage: createArtwork({
      bg1: '#050607',
      bg2: '#10313d',
      glow: '#3ea790',
      accent: '#5cffc0',
      pattern: 'stage',
      code: 'CASE 03 · INTERACTIVE UI',
      label: 'Optical Light Stage',
    }),
    background:
      'Most academic and studio portfolios rely on disjointed solid-colored sections that break immersion as visitors scroll between narratives and case studies.',
    objective:
      'Engineer a unified, seamless full-viewport background canvas that morphs organically in sync with scroll progress while maintaining 60fps legibility.',
    features: [
      'Persistent fixed full-viewport BackgroundScene interpolating spectral orbs and dust canvas',
      'Zero-drift Lenis + GSAP ticker synchronization with ScrollTrigger.update()',
      'Dual-row scroll-accelerated marquee gallery with floating glassmorphic tiles',
      'Modular five-route Vue Router architecture with coordinated scroll reset',
    ],
    visualDocs: [
      {
        title: 'Seamless Spectral Canvas',
        caption: 'Continuous multi-orb radial interpolation driven by GSAP ScrollTrigger scrub.',
        image: createArtwork({
          bg1: '#040507',
          bg2: '#0c3037',
          glow: '#3ea790',
          accent: '#5cffc0',
          pattern: 'stage',
          code: 'DOC 01 · BACKGROUND',
          label: 'Evolving Obsidian Aurora Field',
        }),
      },
      {
        title: 'Lenis × GSAP Sync Architecture',
        caption: 'Single frame driver eliminating scroll lag and ensuring crisp ScrollTrigger triggers.',
        image: createArtwork({
          bg1: '#060811',
          bg2: '#112c48',
          glow: '#0f445d',
          accent: '#5cffc0',
          pattern: 'aurora',
          code: 'DOC 02 · ENGINE',
          label: 'useLenisGsap Composable Flow',
        }),
      },
      {
        title: 'Glassmorphic Component Kit',
        caption: 'Reusable ProjectCard, TeamMemberCard, and SectionHeading built on shared tokens.',
        image: createArtwork({
          bg1: '#07090c',
          bg2: '#172e2c',
          glow: '#00c479',
          accent: '#95eabb',
          pattern: 'ledger',
          code: 'DOC 03 · UI KIT',
          label: 'Composable Card Primitives',
        }),
      },
    ],
    contributions: [
      {
        memberId: 'denis',
        memberName: 'Denis',
        role: 'Frontend & Motion Engineer',
        contribution: 'Architected useLenisGsap, BackgroundScene canvas, and GSAP ScrollTrigger choreography.',
      },
      {
        memberId: 'nadya',
        memberName: 'Nadya',
        role: 'Visual & Typography Lead',
        contribution: 'Crafted the obsidian visual direction, typography ramp, and spectral color moods.',
      },
      {
        memberId: 'jordan',
        memberName: 'Jordan',
        role: 'Design Systems Lead',
        contribution: 'Standardized reusable component props, tokens, and responsive grid geometry.',
      },
    ],
  },
  {
    id: 'ledger-workspace',
    index: '04',
    title: 'Ledger Workspace',
    category: 'SaaS Web App',
    year: '2025',
    featured: false,
    accent: '#95eabb',
    summary:
      'A modular financial operations dashboard engineered for clarity—turning sprawling spreadsheets into scannable views and keyboard-first tables.',
    technologies: ['Vue 3', 'Composition API', 'CSS Grid', 'Tabular Numerals', 'Vite'],
    liveUrl: 'https://github.com/studio05-team',
    repoUrl: 'https://github.com/studio05-team',
    coverImage: createArtwork({
      bg1: '#070a0f',
      bg2: '#133a44',
      glow: '#267176',
      accent: '#95eabb',
      pattern: 'ledger',
      code: 'CASE 04 · SAAS WEB APP',
      label: 'Ledger Workspace',
    }),
    background:
      'Small creative studios struggle with bloated accounting tools where cashflow totals and overdue invoices sit buried beneath nested menus and noisy widgets.',
    objective:
      'Distill invoice tracking, runway visibility, and expense auditing into a calm single-screen workspace with predictable table ergonomics.',
    features: [
      'Tabular-numeral financial tables with zero-latency status filtering',
      'Contextual slide-over detail inspector preserving table scroll state',
      'Composable metric, filter, and badge primitives built in Vue 3',
      'Clean print stylesheet for crisp monthly stakeholder exports',
    ],
    visualDocs: [
      {
        title: 'Tabular Data Ergonomics',
        caption: 'Monospace aligned financial figures paired with quiet secondary metadata.',
        image: createArtwork({
          bg1: '#070a0f',
          bg2: '#12313b',
          glow: '#267176',
          accent: '#5cffc0',
          pattern: 'ledger',
          code: 'DOC 01 · TABLES',
          label: 'Financial Table Alignment',
        }),
      },
      {
        title: 'Contextual Detail Drawer',
        caption: 'Inspect invoice breakdowns without navigating away from filtered rows.',
        image: createArtwork({
          bg1: '#080b12',
          bg2: '#143b49',
          glow: '#0f445d',
          accent: '#95eabb',
          pattern: 'aurora',
          code: 'DOC 02 · DRAWER',
          label: 'Non-Destructive Inspector',
        }),
      },
      {
        title: 'Tokenized Component Specs',
        caption: 'Documented spacing, border opacity, and hover states for clean team handoff.',
        image: createArtwork({
          bg1: '#08090e',
          bg2: '#1b2c38',
          glow: '#3ea790',
          accent: '#5cffc0',
          pattern: 'stage',
          code: 'DOC 03 · SPECS',
          label: 'Design System Documentation',
        }),
      },
    ],
    contributions: [
      {
        memberId: 'shafira',
        memberName: 'Shafira',
        role: 'Product & IA Lead',
        contribution: 'Designed the information architecture, table ergonomics, and review workflow.',
      },
      {
        memberId: 'jordan',
        memberName: 'Jordan',
        role: 'Design Systems Lead',
        contribution: 'Built shared filter pills, status badges, and glass surface tokens.',
      },
      {
        memberId: 'marta',
        memberName: 'Marta',
        role: 'UX & Wayfinding Lead',
        contribution: 'Validated invoice reconciliation tasks through moderated usability tests.',
      },
    ],
  },
  {
    id: 'fin-iq',
    index: '07',
    title: 'Fin.IQ — AI Wealth Management',
    category: 'Fullstack & DevOps',
    year: '2026',
    featured: true,
    accent: '#5cffc0',
    summary:
      'Multi-account double-entry financial intelligence platform with AI advisor prompting, Redis caching, and Kubernetes (K3s) microservices deployment.',
    overview:
      'Architected a fullstack wealth management platform with Next.js 15, TypeScript, Drizzle ORM, PostgreSQL, Redis, and automated GitHub Actions CI/CD to K3s with Playwright E2E verification.',
    thumbnail: '/foto/jordan/fin-iq-dashboard.png',
    techStack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'Kubernetes (K3s)', 'Playwright'],
    liveUrl: 'https://github.com/jordyannn',
    repoUrl: 'https://github.com/jordyannn',
    outcomes: [
      'Multi-account double-entry transaction engine with milestone projections.',
      'Automated K3s microservices deployment with HPA and GitHub Actions CI/CD.',
    ],
    gallery: [
      {
        caption: 'Fin.IQ Overview Dashboard & Analytics',
        image: '/foto/jordan/fin-iq-dashboard.png',
      },
    ],
    contributions: [
      {
        memberId: 'jordan',
        memberName: 'Jordan',
        role: 'Lead Fullstack Engineer & DevOps Architect',
        contribution: 'Designed the microservices architecture, database schema, AI advisor integration, and K3s CI/CD pipeline.',
      },
    ],
  },
  {
    id: 'lps-workflow-management',
    index: '08',
    title: 'LPS Workflow Management',
    category: 'Enterprise Portal',
    year: '2026',
    featured: true,
    accent: '#5cffc0',
    summary:
      'Institutional application lifecycle monitoring dashboard built with .NET 10 Web API, Entity Framework Core, MySQL 8.0, and Next.js 16.',
    overview:
      'Implemented an institutional workflow dashboard adhering to the LPS Corporate Operations Design System with OpenAPI/Swagger contracts and keyboard-navigable popovers.',
    thumbnail: '/foto/jordan/lps-workflow.png',
    techStack: ['.NET 10 Web API', 'EF Core', 'MySQL 8.0', 'Next.js 16', 'Tailwind CSS'],
    liveUrl: 'https://github.com/jordyannn',
    repoUrl: 'https://github.com/jordyannn',
    outcomes: [
      'RESTful .NET 10 Web API with full OpenAPI/Swagger documentation.',
      'Custom keyboard-navigable UI popovers with auto-flip viewport detection.',
    ],
    gallery: [
      {
        caption: 'LPS Institutional Lifecycle Dashboard',
        image: '/foto/jordan/lps-workflow.png',
      },
    ],
    contributions: [
      {
        memberId: 'jordan',
        memberName: 'Jordan',
        role: 'Fullstack Engineer',
        contribution: 'Built both the .NET 10 Web API backend and Next.js 16 frontend dashboard.',
      },
    ],
  },
  {
    id: 'kwu-brread',
    index: '09',
    title: 'KWU-BRREAD — 3D Bakery Platform',
    category: 'Creative Web & 3D',
    year: '2025',
    featured: true,
    accent: '#5cffc0',
    summary:
      'Artisan bakery e-commerce platform featuring real-time Three.js 3D product rendering, interactive Bread Builder, and security hardening.',
    overview:
      'Combined Laravel 13, Three.js PBR shaders, Alpine.js, Tailwind CSS v4, and Supabase PostgreSQL with pentest security hardening (IP-rate limiting and parameter tampering prevention).',
    thumbnail: '/foto/jordan/kwu-brread-3d.png',
    techStack: ['Laravel 13', 'Three.js', 'Alpine.js', 'Tailwind CSS v4', 'Supabase'],
    liveUrl: 'https://github.com/jordyannn',
    repoUrl: 'https://github.com/jordyannn',
    outcomes: [
      'Real-time 3D bread showcase and interactive customizer.',
      'Full backoffice suite (Orders, MRP, Sales, HR) with pentest hardening.',
    ],
    gallery: [
      {
        caption: 'Interactive 3D Bakery Showcase',
        image: '/foto/jordan/kwu-brread-3d.png',
      },
    ],
    contributions: [
      {
        memberId: 'jordan',
        memberName: 'Jordan',
        role: 'Fullstack Creative Technologist & Security Engineer',
        contribution: 'Implemented Three.js 3D rendering, backoffice modules, and security hardening.',
      },
    ],
  },
  {
    id: 'sikaptuj',
    index: '10',
    title: 'SikapTUJ: Sistem Informasi Kerja Praktik',
    category: 'Web App',
    year: '2026',
    featured: true,
    accent: '#5cffc0',
    summary:
      'Platform web KPPM Telkom University Kampus Jakarta untuk mengelola pendaftaran kerja praktik, verifikasi dosen, penilaian pembimbing, hingga pengunggahan laporan akhir.',
    overview:
      'Dikembangkan menggunakan Next.js, Node.js, dan arsitektur microservices untuk mendigitalisasi alur administrasi kerja praktik mahasiswa, dosen pembimbing, serta panel administrator KPPM.',
    thumbnail: '/foto/denis/sikaptuj-dashboard.jpg',
    techStack: ['Next.js', 'Node.js', 'Microservices'],
    liveUrl: 'https://github.com/JU5T4F0X',
    repoUrl: 'https://github.com/JU5T4F0X',
    outcomes: [
      'Alur pendaftaran kerja praktik, verifikasi dosen, penilaian pembimbing, hingga unggah hasil KP dalam satu portal responsif.',
      'Panel Admin KPPM untuk kelola pengajuan, semester aktif, unduh nilai, dan injeksi data CSV/XLSX.',
    ],
    gallery: [
      {
        caption: 'Panel Admin SIKAP: Sistem Informasi Kerja Praktik Telkom University',
        image: '/foto/denis/sikaptuj-dashboard.jpg',
      },
    ],
    contributions: [
      {
        memberId: 'denis',
        memberName: 'Denis Hendri Wawo',
        role: 'Fullstack Web Developer (Intern)',
        contribution:
          'Terlibat dalam pengembangan aplikasi web SikapTUJ sebagai proyek magang menggunakan Next.js, Node.js, dan arsitektur microservices.',
      },
    ],
  },
]

export const testimonials = [
  {
    quote:
      'Studio 05 pairs razor-sharp visual restraint with real Vue 3 engineering depth. Every transition feels purposeful and effortless.',
    author: 'UI Lanjut Review Panel',
    role: 'Academic Critique · 2026',
  },
  {
    quote:
      'The seamless background choreography and crisp editorial scale make exploring their case studies feel like a flagship product launch.',
    author: 'Nadia Kusuma',
    role: 'Product Design Mentor',
  },
  {
    quote:
      'Clean Composition API structure, properly synchronized Lenis and GSAP ScrollTrigger, and thoughtful team contribution visibility.',
    author: 'Raka Pratama',
    role: 'Frontend Engineering Lead',
  },
]

export function getProjectById(id) {
  return projects.find((project) => project.id === id) || null
}
