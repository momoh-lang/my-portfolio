/**
 * Single source of truth for every word and link on the site.
 * Only claim what is real. Projects are concepts until a live build exists.
 */

export const profile = {
  name: 'Mohamed Hafez',
  first: 'Mohamed',
  last: 'Hafez',
  role: 'Web Developer',
  email: 'm56038918@gmail.com',
  whatsappDisplay: '0111 776 8725',
  links: {
    email: 'mailto:m56038918@gmail.com',
    whatsapp: 'https://wa.me/201117768725',
    github: 'https://github.com/momoh-lang'
  }
}

export const hero = {
  availability: ['Available for', 'work & freelance'],
  meta: 'Web developer — 2026',
  intro:
    'I design and build fast, cinematic websites and web applications. Clean code, sharp interfaces, and motion that means something.',
  primaryCta: 'Explore my work',
  secondaryCta: 'Contact me',
  signature: 'Mohamed Hafez'
}

export const marquee = [
  'Web development',
  'Front-end engineering',
  '3D experiences',
  'Responsive design',
  'AI interfaces'
]

export const work = {
  label: '( Selected projects )',
  titleTop: 'SELECTED',
  titleBottom: 'PROJECTS',
  intro:
    'Real builds, live websites and clearly labelled concept work. Each entry states exactly what it is: a live site, a demo, a fictional brand concept, or work still in development. No invented clients.',
  note: 'Screenshots come from the live websites. Entries 05–08 are fictional brand studies built in this portfolio: they show range, and they are not client work. DEV MASTER has no public build yet, so it carries no screenshot.'
}

export const projects = [
  {
    id: 'nova',
    number: '01',
    kind: 'nova',
    title: 'NOVA',
    titleLines: ['NOVA'],
    category: 'Desktop AI companion — concept site',
    year: '2026',
    status: 'Live concept · in development',
    accent: '#a98bff',
    accentInk: '#120b26',
    summary:
      'An Arabic-first announcement site for a desktop AI companion. The page says what the build already does and what is still only a plan. The launch date is not set.',
    live: 'https://momoh-lang.github.io/Nova-official-website-/',
    repo: 'https://github.com/momoh-lang/Nova-official-website-',
    liveLabel: 'Open the NOVA site',
    tall: 'projects/nova-tall.jpg',
    mobile: 'projects/nova-mobile.jpg',
    alt: 'The live NOVA website: dark violet hero with a white bear character and Arabic headline.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Arabic RTL']
  },
  {
    id: 'sayyed-kebda',
    number: '02',
    kind: 'kebda',
    title: 'Sayyed Kebda',
    titleLines: ['SAYYED', 'KEBDA'],
    category: 'Restaurant menu site — Arabic',
    year: '2026',
    status: 'Live demo · unofficial prototype',
    accent: '#f04b2f',
    accentInk: '#160603',
    summary:
      'A menu and story page for a kebab shop in Shubra El Kheima. The page states that it is an unofficial demo: dishes, prices and the address stay illustrative until the owner confirms them.',
    live: 'https://sayyed-kebda-demo.m56038918.workers.dev/',
    liveLabel: 'Open the live demo',
    tall: 'projects/kebda-tall.jpg',
    mobile: 'projects/kebda-mobile.jpg',
    alt: 'The live Sayyed Kebda demo: full-bleed grilled food photo with a red Arabic headline.',
    tech: ['HTML', 'CSS', 'JavaScript', 'WhatsApp order']
  },
  {
    id: 'gym-bro',
    number: '03',
    kind: 'gymbro',
    title: 'GYM-BRO',
    titleLines: ['GYM', 'BRO'],
    category: 'Workout PWA — Arabic & English',
    year: '2026',
    status: 'Live app · installable',
    accent: '#c9f24e',
    accentInk: '#101505',
    summary:
      'A workout guide for beginners: 147 exercises with photos and steps, seven training plans, a training log and offline use after the first visit. Arabic and English.',
    live: 'https://momoh-lang.github.io/GYM-BRO-/',
    repo: 'https://github.com/momoh-lang/GYM-BRO-',
    liveLabel: 'Open GYM-BRO',
    tall: 'projects/gymbro-tall.jpg',
    mobile: 'projects/gymbro-mobile.jpg',
    alt: 'The live GYM-BRO app: dark green hero with a lime call to action and Arabic headline.',
    tech: ['JavaScript', 'PWA', 'Service worker', 'Offline']
  },
  {
    id: 'dev-master',
    number: '04',
    kind: 'devmaster',
    title: 'DEV MASTER',
    titleLines: ['DEV', 'MASTER'],
    category: 'Programming education platform',
    year: '2026',
    status: 'Fictional concept · in-house demo',
    accent: '#67b8ff',
    accentInk: '#04121f',
    summary:
      'A fictional programming education platform: 12 project-based courses, level filters, a pricing section and a contact form that validates in the browser and sends nothing. A design study, not a real platform.',
    live: '/my-portfolio/labs/devmaster/',
    repo: null,
    liveLabel: 'Open the concept site',
    tall: 'projects/devmaster-tall.jpg',
    mobile: 'projects/devmaster-mobile.jpg',
    alt: 'The DEV MASTER concept site: dark page with a blue accent, a code window and a course list.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Form validation']
  },
  {
    id: 'vanta-estates',
    number: '05',
    kind: 'concept',
    title: 'VANTA ESTATES',
    titleLines: ['VANTA', 'ESTATES'],
    category: 'Estate agency concept — editorial',
    year: '2026',
    status: 'Fictional concept · in-house demo',
    accent: '#b9a37b',
    accentInk: '#0d0e0c',
    summary:
      'A fictional estate agency for architecture-led listings: six residences, type and bedroom filters, an image gallery in a native dialog and a viewing request flow. No real property is represented.',
    live: '/my-portfolio/labs/vanta/',
    repo: null,
    liveLabel: 'Open the concept site',
    tall: 'projects/vanta-tall.jpg',
    mobile: 'projects/vanta-mobile.jpg',
    alt: 'The VANTA ESTATES concept site: dark page with a serif headline and a lit modern house.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Dialog API']
  },
  {
    id: 'origin-roast',
    number: '06',
    kind: 'concept',
    title: 'ORIGIN ROAST',
    titleLines: ['ORIGIN', 'ROAST'],
    category: 'Specialty coffee concept — shop',
    year: '2026',
    status: 'Fictional concept · in-house demo',
    accent: '#b0522c',
    accentInk: '#f1e7d6',
    summary:
      'A fictional roastery storefront: six lots with roast filters and sorting, a product sheet with weight and grind, a working cart and a demo checkout that takes no payment.',
    live: '/my-portfolio/labs/origin/',
    repo: null,
    liveLabel: 'Open the concept site',
    tall: 'projects/origin-tall.jpg',
    mobile: 'projects/origin-mobile.jpg',
    alt: 'The ORIGIN ROAST concept site: cream page, large serif headline, dark coffee bag over a bean photo.',
    tech: ['HTML', 'CSS', 'JavaScript', 'localStorage']
  },
  {
    id: 'ivory-clinic',
    number: '07',
    kind: 'concept',
    title: 'IVORY CLINIC',
    titleLines: ['IVORY', 'CLINIC'],
    category: 'Dental practice concept — service site',
    year: '2026',
    status: 'Fictional concept · in-house demo',
    accent: '#4d5c4b',
    accentInk: '#f8f5ef',
    summary:
      'A fictional dental practice built around nervous patients: four collapsible services, an FAQ, and an appointment form that validates in the browser and sends nothing. Not a real clinic.',
    live: '/my-portfolio/labs/ivory/',
    repo: null,
    liveLabel: 'Open the concept site',
    tall: 'projects/ivory-tall.jpg',
    mobile: 'projects/ivory-mobile.jpg',
    alt: 'The IVORY CLINIC concept site: soft white page with a serif headline and a bright treatment room.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Form validation']
  },
  {
    id: 'form-studio',
    number: '08',
    kind: 'concept',
    title: 'FORM STUDIO',
    titleLines: ['FORM', 'STUDIO'],
    category: 'Architecture practice concept — portfolio',
    year: '2026',
    status: 'Fictional concept · in-house demo',
    accent: '#8a4a2f',
    accentInk: '#e9e6df',
    summary:
      'A fictional architecture and interiors practice: four projects that open one at a time with brief, move and result, plus services and a contact section. A design study, not a real studio.',
    live: '/my-portfolio/labs/form/',
    repo: null,
    liveLabel: 'Open the concept site',
    tall: 'projects/form-tall.jpg',
    mobile: 'projects/form-mobile.jpg',
    alt: 'The FORM STUDIO concept site: warm grey page, heavy sans headline and a timber house at dusk.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive']
  }
]

export const about = {
  label: '( About me )',
  titleTop: 'Web',
  titleBottom: 'Developer',
  lede:
    'I am Mohamed, a web developer. I turn an idea into a working product: structure first, then type, then motion.',
  paragraphs: [
    'I started with HTML and CSS, then moved into React and the browser’s 3D layer. Today I build sites and applications that stay fast on a cheap laptop and a mid-range phone, because that is the hardware most people actually use.',
    'I work in small steps: understand the problem, sketch the layout, build the real thing, then remove everything that does not earn its place. I read the code I write twice — once for the browser, once for the next person.'
  ],
  facts: [
    { label: 'Based in', value: 'Egypt — working remotely' },
    { label: 'Building since', value: '2023' },
    { label: 'Currently learning', value: 'Node.js, MongoDB, TypeScript' },
    { label: 'Tools', value: 'VS Code, Git, Figma' }
  ],
  principles: [
    {
      title: 'Clarity before style',
      body: 'A visitor should understand the offer in five seconds. Decoration comes after that.'
    },
    {
      title: 'Speed is design',
      body: 'A light page, a readable font and a fast first paint are part of the visual identity.'
    },
    {
      title: 'Honest work',
      body: 'No invented clients, no fake numbers, no buttons that lead nowhere.'
    }
  ]
}

export const services = {
  label: '( Services )',
  titleTop: 'WHAT I',
  titleBottom: 'DO',
  intro: 'Focused engagements, one developer, no hand-off gaps.',
  items: [
    {
      number: '01',
      title: 'Web Development',
      body: 'A complete marketing site: structure, design, build and launch. Fast, responsive and easy to update.',
      sub: ['Modern websites', 'Motion & animation', 'Performance and accessibility']
    },
    {
      number: '02',
      title: 'Landing Pages',
      body: 'One page built around one action. Strong hierarchy, clear proof, and a form that works.',
      sub: ['Campaign pages', 'Product launches', 'Conversion structure']
    },
    {
      number: '03',
      title: 'Responsive Web Applications',
      body: 'Interactive interfaces with real state: dashboards, catalogues, booking flows and account screens.',
      sub: ['Dashboards', 'Catalogues & carts', 'Forms and booking flows']
    },
    {
      number: '04',
      title: 'AI Integration',
      body: 'Connect a language model to your product: clean prompts, streaming answers and clear loading and error states.',
      sub: ['LLM API integration', 'Streaming interfaces', 'Prompt-driven tools']
    },
    {
      number: '05',
      title: 'Custom Web Experiences',
      body: 'Scroll-driven storytelling, Three.js scenes and motion that supports the message instead of hiding it.',
      sub: ['3D scenes', 'Scroll storytelling', 'Interactive details']
    }
  ]
}

export const tech = {
  label: '( Technologies )',
  title: 'Tools in use',
  intro: 'Only what I use in real builds or study right now. Levels are stated plainly.',
  levels: {
    working: 'In use',
    learning: 'Learning'
  },
  groups: [
    { name: 'Front-end', items: [
      { name: 'React', level: 'working' },
      { name: 'JavaScript', level: 'working' },
      { name: 'HTML & CSS', level: 'working' },
      { name: 'Vite', level: 'working' }
    ] },
    { name: 'Creative', items: [
      { name: 'Three.js', level: 'working' },
      { name: 'React Three Fiber', level: 'working' },
      { name: 'GSAP', level: 'working' },
      { name: 'Spacekit.js', level: 'learning' }
    ] },
    { name: 'Back-end', items: [
      { name: 'Node.js', level: 'learning' },
      { name: 'Express', level: 'learning' },
      { name: 'REST APIs', level: 'learning' },
      { name: 'MongoDB', level: 'learning' }
    ] },
    { name: 'Craft', items: [
      { name: 'Git & GitHub', level: 'working' },
      { name: 'Figma', level: 'learning' },
      { name: 'TypeScript', level: 'learning' },
      { name: 'SQL', level: 'learning' }
    ] }
  ]
}

export const contact = {
  label: '( Contact )',
  titleTop: 'LET’S',
  titleBottom: 'TALK',
  text:
    'Tell me what you are building and what it must do. I answer with a short plan, a timeline and a price.',
  channels: [
    { key: 'email', label: 'Email', value: 'm56038918@gmail.com', href: 'mailto:m56038918@gmail.com' },
    { key: 'whatsapp', label: 'WhatsApp', value: '0111 776 8725', href: 'https://wa.me/201117768725' },
    { key: 'github', label: 'GitHub', value: 'github.com/momoh-lang', href: 'https://github.com/momoh-lang' }
  ]
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' }
]
