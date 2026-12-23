export interface Member {
  name: string;
  handle: string;
  role: string;
  line: string;
  github: string;
  portfolio: string;
  avatar: string;
  colorPortrait?: boolean;
}

export interface Fact {
  label: string;
  value: string;
}

export const site = {
  name: 'Thrytes',
  email: 'thrytes@gmail.com',
  github: 'https://github.com/Thrytes',
  instagram: 'https://www.instagram.com/thrytes/',
  location: 'India',
  founded: '2026',
  product: {
    name: 'FinGrow',
    url: 'https://github.com/Thrytes/FinGrow',
  },
  hero: {
    line1: 'Software that stays yours.',
    line2: 'A local-first Dev team from India.',
    workLabel: 'Currently building',
    work: [
      { name: 'FinGrow', note: 'Private finance workspace', url: 'https://github.com/Thrytes/FinGrow' },
      { name: 'Rust Studio', note: 'Android Studio port in Rust', url: 'https://github.com/Thrytes/Android-Studio-Rust-Port' },
    ],
  },
  about: {
    statement: ['Your data belongs', 'on your device.'],
    principles: ['Works offline', 'No accounts', 'Stays yours'],
    lines: [
      'Thrytes is an independent software Dev team from India.',
      'We build local-first tools — software that works offline, asks for no account, and keeps you in control.',
      'Our first product, FinGrow, brings your accounts, investments and documents into one private workspace on desktop and Android.',
      'We are also building Rust Studio — an Android Studio port written in Rust.',
    ],
    facts: [
      { label: 'Based', value: 'India' },
      { label: 'Founded', value: '2026' },
      { label: 'Members', value: 'Three' },
      { label: 'Building', value: 'FinGrow / Rust Studio' },
    ] satisfies Fact[],
  },
  work: [
    {
      name: 'Rust Studio',
      note: 'Native Android IDE in Rust',
      stack: 'Native IDE · Rust',
      status: 'Open source',
      url: 'https://github.com/Thrytes/Android-Studio-Rust-Port',
    },
    {
      name: 'FinGrow',
      note: 'Private finance workspace',
      stack: 'Desktop & Android · Local-first',
      status: 'Product',
      url: 'https://github.com/Thrytes/FinGrow',
    },
  ],
  members: [
    {
      name: 'Subadeepan Y',
      handle: 'Subadeepan-Y',
      role: 'Design Engineering',
      line: 'AI vision, animation engines and dev tools. Builds what’s missing.',
      github: 'https://github.com/Subadeepan-Y',
      portfolio: 'https://subadeepan.vercel.app',
      avatar: '/members/subadeepan.jpg',
      colorPortrait: true,
    },
    {
      name: 'Guhanavish',
      handle: 'Guhanavish',
      role: 'Systems & AI',
      line: 'Distributed storage, local-first sync, and AI tools that show their work.',
      github: 'https://github.com/Guhanavish',
      portfolio: 'https://guhanavish.vercel.app',
      avatar: '/members/guhanavish.jpg',
    },
    {
      name: 'Harish C',
      handle: 'harishc-dev',
      role: 'Product Engineering',
      line: 'Web Apps, Finance and Kernel workflows - fast, dependable and built to be used daily',
      github: 'https://github.com/harishc-dev',
      portfolio: 'https://harishc-dev.netlify.app',
      avatar: '/members/harishc.jpg',
    },
  ] satisfies Member[],
  contact: {
    kicker: 'Have a project, a question, or just want to say hi?',
    title: ['Let’s make', 'something quiet.'],
    note: 'We usually reply within a couple of days.',
  },
} as const;
