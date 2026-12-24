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
  eyebrow: 'Portfolio — 2026',
  headlineTop: 'MOHAMED',
  headlineBottom: 'Hafez',
  intro:
    'I design and build fast, cinematic websites and web applications. Clean code, sharp interfaces, and motion that means something.',
  primaryCta: 'Explore my work',
  secondaryCta: 'Contact me',
  facts: [
    { label: 'Focus', value: 'Interfaces & 3D web' },
    { label: 'Stack', value: 'React · Three.js' },
    { label: 'Status', value: 'Open for projects' }
  ]
}

export const marquee = [
  'Web development',
  'Front-end engineering',
  '3D experiences',
  'Responsive design',
  'AI interfaces'
]

export const work = {
  label: 'Selected work',
  title: 'Builds in orbit',
  intro:
    'Each entry is a self-directed concept: a real interface design and front-end build used to explore a problem end to end. None of these are client projects.',
  note: 'Concept — designed and built by me. No client work is claimed.'
}

export const projects = [
  {
    id: 'technology-company',
    number: '01',
    kind: 'corporate',
    title: 'Technology Company',
    category: 'Business website',
    year: '2026',
    status: 'Concept',
    summary:
      'A corporate site that explains what a technology company builds, proves it, and opens one path to a conversation.',
    objective:
      'Make a growing company look as capable online as it is in the room.',
    tech: ['React', 'Vite', 'CSS', 'Responsive']
  },
  {
    id: 'ecommerce-store',
    number: '02',
    kind: 'commerce',
    title: 'Atelier Store',
    category: 'Online store',
    year: '2026',
    status: 'Concept',
    summary:
      'A calm storefront: a catalogue that filters fast, a cart that remembers, and a checkout that removes doubt.',
    objective: 'Make buying on a phone quick and clear.',
    tech: ['React', 'Vite', 'Node.js', 'MongoDB']
  },
  {
    id: 'education-platform',
    number: '03',
    kind: 'education',
    title: 'Course Platform',
    category: 'Learning platform',
    year: '2026',
    status: 'Concept',
    summary:
      'A learning platform where the next lesson is always obvious and progress is always visible.',
    objective: 'Keep learners oriented from lesson one to lesson forty.',
    tech: ['React', 'Vite', 'REST APIs', 'CSS']
  },
  {
    id: 'restaurant-cafe',
    number: '04',
    kind: 'restaurant',
    title: 'Kin & Table',
    category: 'Hospitality website',
    year: '2026',
    status: 'Concept',
    summary:
      'A warm, image-led site for a restaurant: menu, atmosphere, location and a reservation in two taps.',
    objective: 'Answer three questions fast: what, when, how to book.',
    tech: ['React', 'Vite', 'CSS', 'GSAP']
  },
  {
    id: 'interactive-dashboard',
    number: '05',
    kind: 'dashboard',
    title: 'Signal Dashboard',
    category: 'Web application',
    year: '2026',
    status: 'Concept',
    summary:
      'A data dashboard that turns rows of numbers into a view a team can act on in one glance.',
    objective: 'Replace the weekly rebuilt report with a live view.',
    tech: ['React', 'Vite', 'REST APIs', 'CSS']
  },
  {
    id: 'ai-platform',
    number: '06',
    kind: 'ai',
    title: 'Prompt Workspace',
    category: 'AI-powered app',
    year: '2026',
    status: 'Concept',
    summary:
      'An AI workspace where streaming answers, visible sources and one task per screen keep the model useful.',
    objective: 'Make an AI answer readable, checkable and editable.',
    tech: ['React', 'Vite', 'Node.js', 'LLM APIs']
  }
]

export const about = {
  label: 'About',
  title: 'I build interfaces that feel inevitable.',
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
  label: 'Services',
  title: 'What I can build for you',
  intro: 'Focused engagements, one developer, no hand-off gaps.',
  items: [
    {
      number: '01',
      title: 'Website Development',
      body: 'A complete marketing site: structure, design, build and launch. Fast, responsive and easy to update.'
    },
    {
      number: '02',
      title: 'Landing Pages',
      body: 'One page built around one action. Strong hierarchy, clear proof, and a form that works.'
    },
    {
      number: '03',
      title: 'Responsive Web Applications',
      body: 'Interactive interfaces with real state: dashboards, catalogues, booking flows and account screens.'
    },
    {
      number: '04',
      title: 'AI Integration',
      body: 'Connect a language model to your product: clean prompts, streaming answers and clear loading and error states.'
    },
    {
      number: '05',
      title: 'Custom Web Experiences',
      body: 'Scroll-driven storytelling, Three.js scenes and motion that supports the message instead of hiding it.'
    }
  ]
}

export const tech = {
  label: 'Technologies',
  title: 'The tools in orbit',
  intro:
    'Only what I use in real builds or study right now. Levels are stated plainly.',
  levels: {
    working: 'In use',
    learning: 'Learning'
  },
  groups: [
    {
      name: 'Front-end',
      items: [
        { name: 'React', level: 'working', note: 'Component architecture and state for every build on this site.' },
        { name: 'JavaScript', level: 'working', note: 'ES6+, DOM, async work and the browser APIs behind each interaction.' },
        { name: 'HTML & CSS', level: 'working', note: 'Semantic markup, Grid, Flexbox, container queries and responsive layout.' },
        { name: 'Vite', level: 'working', note: 'Dev server, production build and code splitting.' }
      ]
    },
    {
      name: 'Creative',
      items: [
        { name: 'Three.js', level: 'working', note: 'Real-time scenes, instancing and camera rigs in the browser.' },
        { name: 'React Three Fiber', level: 'working', note: 'React renderer for Three.js, used in the earlier build of this scene.' },
        { name: 'GSAP', level: 'working', note: 'Scroll timelines and choreographed transitions.' },
        { name: 'Spacekit.js', level: 'learning', note: 'Space simulation and skybox engine driving the hero environment.' }
      ]
    },
    {
      name: 'Back-end',
      items: [
        { name: 'Node.js', level: 'learning', note: 'Server-side JavaScript, modules and basic HTTP services.' },
        { name: 'Express', level: 'learning', note: 'Routing and small REST services.' },
        { name: 'REST APIs', level: 'learning', note: 'Consuming and shaping endpoints between client and server.' },
        { name: 'MongoDB', level: 'learning', note: 'Documents, collections and queries for small applications.' }
      ]
    },
    {
      name: 'Craft',
      items: [
        { name: 'Git & GitHub', level: 'working', note: 'Branching, review flow and GitHub Pages deployment.' },
        { name: 'Figma', level: 'learning', note: 'Layout, type scales and design tokens before code.' },
        { name: 'TypeScript', level: 'learning', note: 'Types for props, data shapes and safer refactors.' },
        { name: 'SQL', level: 'learning', note: 'Relational basics: tables, joins and queries.' }
      ]
    }
  ]
}

export const contact = {
  label: 'Contact',
  title: 'Let’s put your project in orbit.',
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
  { id: 'tech', label: 'Tech' },
  { id: 'contact', label: 'Contact' }
]
