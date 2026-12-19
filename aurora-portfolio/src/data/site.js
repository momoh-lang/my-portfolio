/**
 * Single source of truth for personal information and contact links.
 * Update this file to change identity details anywhere on the site.
 */
export const profile = {
  name: 'Mohamed Hafez',
  role: 'Web Developer',
  ambition: 'Full-Stack Developer',
  email: 'm56038918@gmail.com',
  whatsappNumber: '01117768725',
  links: {
    email: 'mailto:m56038918@gmail.com',
    whatsapp: 'https://wa.me/201117768725',
    github: 'https://github.com/momoh-lang'
  }
}

/**
 * Skills, grouped by discipline.
 * level: 'working' (used in projects) | 'learning' (studying and practising) | 'exploring'
 * Only claim 'working' where there is real project evidence.
 */
export const skills = [
  {
    key: 'frontend',
    items: [
      { name: 'React', level: 'working' },
      { name: 'JavaScript (ES6+)', level: 'working' },
      { name: 'HTML5 & semantic markup', level: 'working' },
      { name: 'CSS3 & responsive layout', level: 'working' },
      { name: 'Vite', level: 'working' },
      { name: 'Three.js / React Three Fiber', level: 'working' }
    ]
  },
  {
    key: 'backend',
    items: [
      { name: 'Node.js', level: 'learning' },
      { name: 'Express', level: 'learning' },
      { name: 'REST APIs', level: 'learning' }
    ]
  },
  {
    key: 'languages',
    items: [
      { name: 'JavaScript', level: 'working' },
      { name: 'HTML / CSS', level: 'working' },
      { name: 'TypeScript', level: 'learning' }
    ]
  },
  {
    key: 'databases',
    items: [
      { name: 'MongoDB', level: 'learning' },
      { name: 'SQL', level: 'learning' }
    ]
  },
  {
    key: 'tools',
    items: [
      { name: 'Git', level: 'working' },
      { name: 'GitHub', level: 'working' },
      { name: 'VS Code', level: 'working' },
      { name: 'Figma', level: 'learning' }
    ]
  },
  {
    key: 'ai',
    items: [
      { name: 'AI-assisted development', level: 'working' },
      { name: 'LLM API integration', level: 'exploring' },
      { name: 'Prompt-driven interfaces', level: 'exploring' }
    ]
  }
]
