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
  currently: [
    'Exploring how machine learning can be applied to quantitative finance.',
    'Building and deploying end-to-end ML systems and developer tools.',
  ],
  // Placeholders: fill these when ready
  photoUrl: null as string | null, // e.g. './images/avatar.jpg'
  photoPlaceholderNote: 'Photo placeholder — add your headshot at public/images/avatar.jpg and set photoUrl in src/data/site.ts',
  resumeUrl: null as string | null, // e.g. './Aadit_Jain_Resume.pdf'
  resumePlaceholderNote: 'Resume PDF placeholder — add your PDF to public/ and set resumeUrl in src/data/site.ts',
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
        'Recommender Systems',
      ],
    },
    {
      category: 'Data Science',
      items: ['Pandas', 'NumPy', 'EDA', 'Feature Engineering', 'Explainable AI (SHAP)', 'Power BI', 'Excel'],
    },
    {
      category: 'Deployment & Tools',
      items: [
        'FastAPI',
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
  ] satisfies SkillGroup[],
} as const;
