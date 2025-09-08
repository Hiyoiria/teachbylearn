// Centralized marketing copy strings for LearnbyTeach
// 修改文案只需编辑此文件，然后页面组件引用这里的常量

export const HERO = {
  headingLine1: 'Master Any Thing',
  headingLine2: 'by Teaching to AI',
  subtitle: 'Teaching is the most effective and enjoyable way to truly master a subject.',
  ctaPrimary: 'Start Your First Teaching',
  ctaSecondary: 'Learn More',
  trustBullets: {
    noSignup: 'No signup required to start',
    free: 'Limited-Time Free'
  }
};

export interface FeatureCopy {
  title: string;
  description: string;
  objectionQ: string;
  objectionA: string;
  imageAlt: string;
}

export const FEATURES: FeatureCopy[] = [
  {
    title: 'True Learning is Proactive, Not Passive.',
    description: 'LearnbyTeach challenges you to organize, explain, and structure your thoughts for a curious AI student. This proactive process of teaching builds a far deeper and more lasting understanding than just memorizing.',
    imageAlt: 'AI student engaging with user in conversational learning interface'
  },
  {
    title: 'Guidance Without Pressure.',
    description: 'Feel free to explore and even make mistakes. Our AI Tutor acts as your friendly safety net, providing gentle suggestions only when needed. It ensures you stay on track, without the fear of being judged.',
    imageAlt: 'AI teacher providing guidance and corrections interface'
  },
  {
    title: 'Your Thoughts, Perfectly Captured.',
    description: 'Focus on teaching, we\'ll handle the notes. Your conversation is automatically transformed into an organized summary. It’s a perfect reflection of your thinking—the most intuitive study guide you’ll ever own.',
    imageAlt: 'Process of transforming conversation into structured document'
  }
];

export const FEATURES_META = {
  sectionTitle: 'A Deeper, Smarter Way to Learn',
  // sectionSubtitle removed
};


export const SOCIAL_PROOF = {
  badge: 'Expert Built',
  heading: 'Built by the Best Learners, for Learners',
  statementLead: 'Our team unites experience from the forefront of tech and academia (Microsoft, USC). We are obsessed with one thing:',
  statementEmphasis: "In a world drowning in AI answers, we help you build true understanding."};

export const FOOTER = {
  nav: ['About Us', 'Contact', 'Help Center'],
  legal: {
  copyright: '© 2025 LearnbyTeach',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy'
  },
  tagline: 'Made with love for learners everywhere'
};

// Navbar copy
export const NAVBAR = {
  logo: 'LearnbyTeach',
  links: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Blog', href: '#blog' }
  ],
  cta: 'Start for Free'
};

// How it works section copy
export const HOW_IT_WORKS = {
  title: 'How It Works',
  steps: [
  {
    title: '1. Choose your topic',
    desc: 'Choose any topic you want to master and select an AI personality to teach. Your journey begins here.'
  },
  {
    title: '2. Teach the Beginner AI',
    desc: 'With your blank-slate student ready, it\'s time to think like a teacher. Structure your explanation, begin the interaction, and guide it through the topic step-by-step.'
  },
  {
    title: '3. Guide, Correct, and Master',
    desc: 'Your AI student may ask questions and even feign confusion. Every time you guide it or correct an error, you find and fix the gaps in your own knowledge.'
  }
  ]
};

// Final CTA section copy
export const FINAL_CTA = {
  title: 'Try Learn by Teach Now',
  subtitle: 'AI offers a stream of information. We help you turn it into a flood of knowledge that stays.',
  primaryCta: 'Start Your First Try Free',
};

// Scientific evidence (research quotes) section copy
export const SCIENTIFIC_EVIDENCE = {
  title: 'Scientific Evidence',
  subtitle: 'Learning by teaching is backed by decades of cognitive science research.',
  cards: [
    {
      quote: 'Subjects who learned in order to teach were more intrinsically motivated and had higher conceptual learning scores.',
      citation: '— Benware, C. A., & Deci, E. L. (1984)',
      url: 'https://scholar.google.com/scholar?q=Benware+Deci+1984+Quality+of+Learning+with+an+Active+Versus+Passive+Motivational+Set'
    },
    {
      quote: 'Those who prepared to teach outperformed those who prepared for a test on an immediate comprehension test.',
      citation: '— Fiorella, L., & Mayer, R. E. (2014)',
      url: 'https://scholar.google.com/scholar?q=Fiorella+Mayer+2014+Role+of+Expectations+and+Explanations+in+Learning+by+Teaching'
    },
    {
      quote: 'Preparing to teach and teaching are conditionally effective in enhancing one’s own learning.',
      citation: '— Kobayashi, K. (2019)',
      url: 'https://scholar.google.com/scholar?q=Kobayashi+2019+Interactivity+A+Potential+Determinant+of+Learning+by+Preparing+to+Teach+and+Teaching'
    }
  ]
};
