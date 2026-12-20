export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Article {
  title: string;
  summary: string;
  url: string;
  platform: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
}

export const SITE_CONFIG = {
  name: 'Aadit Jain',
  monogram: 'AJ',
  location: 'Mumbai, India',
  education: 'B.Tech in Computer Engineering at DJSCE, Mumbai (2025–2029)',
  positioning:
    'Building end-to-end ML systems, from fraud detection to NLP, and shipping them as working, deployed applications.',
  interests: 'Artificial Intelligence, Machine Learning, and Quantitative Finance.',
  bioParagraphs: [
    'I am a Computer Engineering undergraduate at Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai (2025–2029), focused on Artificial Intelligence, Machine Learning, and Quantitative Finance.',
    'Most of my work bridges modeling and shipping: designing reproducible training and evaluation pipelines in Python and PyTorch, and turning them into deployed web services, GitHub-native automations, or interactive browser tools.',
  ],
  educationHistory: [
    {
      institution: 'D. J. Sanghvi College of Engineering (DJSCE)',
      degree: 'B.Tech in Computer Engineering',
      period: 'Sep 2025 – 2029 (Expected)',
      location: 'Mumbai',
      details: 'CGPA: 9.55 (up to Semester II)',
    },
    {
      institution: 'Vidyalankar Institutes',
      degree: '12th Grade (HSC)',
      period: '2025',
      location: 'Mumbai',
      details: '89.5% · MHT-CET: 98.999 percentile',
    },
  ] satisfies EducationItem[],
  experience: [
    {
      organization: 'The Money Mart',
      role: 'Intern',
      period: 'Jun 2026 – Jul 2026',
      location: 'Mumbai, India',
      summary:
        'Researched mutual funds, investment products, hotel-sector trends and listed companies to support client investment discussions; assisted with client outreach.',
    },
  ] satisfies ExperienceItem[],
  extracurriculars: [
    {
      organization: 'DJS Synapse',
      role: 'AI/ML Mentee & Events Co-Committee Member',
      period: 'Aug 2026',
      summary: 'Active member across AI/ML mentorship and technical events organization.',
    },
    {
      organization: 'DJS ACM',
      role: 'Research Mentee – Financial Markets and Industry Trends',
      period: 'Aug 2026',
      summary: 'Research track focused on financial markets and industry trends.',
    },
  ] satisfies ExperienceItem[],
  currently: [
    'Exploring how machine learning can be applied to quantitative finance.',
    'Building and deploying end-to-end ML systems and developer tools.',
  ],
  photoUrl: './images/avatar.jpg' as string | null,
  photoPlaceholderNote: '',
  resumeUrl: './Aadit_Jain_Resume.pdf' as string | null,
  resumePlaceholderNote: '',
  links: {
    github: 'https://github.com/AaditJain11',
    linkedin: 'https://linkedin.com/in/aadit-jain11',
    email: 'aaditjain1107@gmail.com',
    medium: 'https://medium.com/@aaditjain1107',
  },
  articles: [
    {
      title: 'The Detective Who Never Forgets',
      summary: 'A closer look into LSTMs: how they beat plain RNNs, and how they work.',
      url: 'https://medium.com/@aaditjain1107/the-detective-who-never-forgets-a-closer-look-into-lstms-7618663bdb76',
      platform: 'Medium',
    },
    {
      title: 'The String Between Two Kites',
      summary: 'Understanding pairs trading, explained intuitively.',
      url: 'https://medium.com/@aaditjain1107/the-string-between-two-kites-understanding-pairs-trading-0b95156416e6',
      platform: 'Medium',
    },
  ] satisfies Article[],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'C', 'C++', 'Java', 'SQL', 'TypeScript', 'JavaScript', 'HTML / CSS'],
    },
    {
      category: 'Deep Learning',
      items: ['PyTorch', 'LSTMs', 'RNNs', 'CNNs', 'ANNs', 'GANs'],
    },
    {
      category: 'Machine Learning',
      items: [
        'XGBoost',
        'scikit-learn',
        'Classification',
        'Regression',
        'Clustering',
        'Anomaly Detection',
        'Ensemble Learning',
        'Transfer Learning',
        'Model Evaluation',
        'Recommender Systems',
        'Explainable AI (SHAP)',
      ],
    },
    {
      category: 'Data & Tools',
      items: [
        'Pandas',
        'NumPy',
        'BM25',
        'EDA',
        'Feature Engineering',
        'Power BI',
        'Excel',
      ],
    },
    {
      category: 'Deployment & Web',
      items: [
        'FastAPI',
        'Flask',
        'Docker',
        'Google Cloud Run',
        'Render',
        'React',
        'HTML5 Canvas',
        'Git / GitHub',
        'GitHub Actions',
        'MySQL',
        'Figma',
      ],
    },
    {
      category: 'Finance',
      items: ['Pairs Trading', 'Mutual Funds', 'Investment Products', 'Equity Research'],
    },
  ] satisfies SkillGroup[],
} as const;
