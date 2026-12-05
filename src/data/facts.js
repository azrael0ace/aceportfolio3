// Source of truth: PORTFOLIO_FACTS.md. Do not add claims that are not listed there.
export const person = {
  name: 'Ezekiel “Ace” Jhon Napalit',
  firstLine: 'Ezekiel “Ace”',
  secondLine: 'Jhon Napalit',
  role: 'Junior Developer',
  school: 'Holy Cross of Davao College',
  program: 'Second-year BSIT',
  ign: 'SurvivorFEAR',
  intro:
    'Hi, I’m Ezekiel, also known as Ace. I’m a second-year BSIT student and junior developer who enjoys learning how systems work and building projects as I continue improving my programming skills.',
  github: 'https://github.com/azrael0ace',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'esports', label: 'Esports' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
]

export const skills = {
  languages: ['Java', 'HTML', 'CSS'],
  tools: ['Visual Studio Code', 'Firebase', 'Android Studio'],
}

export const projects = [
  {
    id: 'eternal-rose-satin',
    title: 'Eternal Rose Satin',
    kind: 'Java inventory management system',
    summary:
      'A desktop inventory system connected to my satin-rose business. It keeps track of products, stock and prices, records sales and revenue, and helps plan financial goals.',
    points: [
      'Add and manage products and items',
      'Add stock and sell products, with stock and price tracking',
      'Track revenue and available funds',
      'Set financial goals and distribute funds to them',
    ],
    tags: ['Java', 'Data stored locally'],
    images: [
      {
        src: '/assets/projects/ers-dashboard.jpg',
        w: 1384,
        h: 886,
        alt: 'Eternal Rose Satin inventory dashboard with product entry form, inventory table, totals and financial goal cards',
        caption: 'Inventory dashboard — product entry, stock list and totals',
      },
      {
        src: '/assets/projects/ers-goals.jpg',
        w: 1380,
        h: 432,
        alt: 'Eternal Rose Satin financial goals area with GPU, Tuition and Monitor goals and a Distribute Funds button',
        caption: 'Financial goals and fund distribution',
      },
    ],
  },
  {
    id: 'crossiancare',
    title: 'CrossianCare',
    kind: 'School Clinic Management System · team project',
    summary:
      'A collaborative clinic management system for Holy Cross of Davao College. I contributed to the frontend as part of the team.',
    points: [
      'Team-level features: institutional email login, a centralized dashboard, clinic schedules, announcements and health information',
      'My part: frontend only. The features above describe the whole team’s system, not my individual work',
    ],
    tags: ['Frontend contribution', 'Team project', 'HCDC'],
    images: [
      {
        src: '/assets/projects/crossiancare-login.jpg',
        w: 997,
        h: 615,
        alt: 'CrossianCare login page with the Holy Cross of Davao College seal and an HCDC email sign-in form',
        caption: 'CrossianCare login page',
      },
    ],
  },
]

export const esports = {
  role: 'Controller',
  team: 'CET Growling Tigers',
  ign: 'SurvivorFEAR',
  agent: 'Clove',
}

// Main hobbies are technology related; the rest are kept small on purpose.
export const techInterests = {
  pc: {
    title: 'PC building',
    text: 'I like building and tuning my own PC and setup, and learning how the hardware fits together.',
    img: { src: '/assets/interests/pc-building.jpg', w: 900, h: 1200, alt: 'A dark desk setup with a PC case, a camera and a gaming mouse on a red mousepad', pos: '50% 62%' },
  },
  gaming: {
    title: 'Gaming',
    text: 'Valorant is the one I take seriously (see Esports). I also play a mix of other games.',
    games: ['Valorant', 'Minecraft', 'God of War', 'Raft', 'Scrap Mechanic'],
  },
}

export const alsoInterests = [
  { id: 'fitness', title: 'Fitness', sub: 'Science-based lifting' },
  { id: 'boxing', title: 'Boxing', thumb: '/assets/interests/thumb-boxing.jpg', alt: 'Boxing gloves' },
  { id: 'hiking', title: 'Hiking', thumb: '/assets/interests/thumb-hiking.jpg', alt: 'Ace at a hilltop viewpoint' },
  { id: 'photography', title: 'Photography', thumb: '/assets/interests/thumb-photography.jpg', alt: 'A hand holding a camera' },
]

export const bouquetNote = {
  thumb: '/assets/bouquets/bouquet-thumb.jpg',
  alt: 'A pink satin rose bouquet',
}

export const contact = [
  { id: 'email', label: 'Email', value: 'ezekiel.napalit@hcdc.edu.ph', href: 'mailto:ezekiel.napalit@hcdc.edu.ph', external: false },
  { id: 'github', label: 'GitHub', value: 'azrael0ace', href: 'https://github.com/azrael0ace', external: true },
  { id: 'facebook', label: 'Facebook', value: 'ezenatsu', href: 'https://www.facebook.com/ezenatsu', external: true },
  { id: 'instagram', label: 'Instagram', value: 'fate.acecardinal', href: 'https://www.instagram.com/fate.acecardinal/', external: true },
  { id: 'discord', label: 'Discord', value: 'Open my Discord profile', href: 'https://discord.com/users/709755605237235763', external: true },
]
