export type SkillGroup = {
  title: string;
  icon: 'brain' | 'chart' | 'code' | 'sparkles' | 'database' | 'layout' | 'server' | 'tool';
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Machine Learning & AI',
    icon: 'brain',
    skills: [
      'Scikit-learn',
      'TensorFlow / Keras',
      'NLP',
      'Computer Vision',
      'Explainable AI',
    ],
  },
  {
    title: 'Generative AI & LLMs',
    icon: 'sparkles',
    skills: ['Generative AI', 'Large Language Models (LLMs)', 'Retrieval-Augmented Generation (RAG)', 'Prompt Engineering', 'GPT-4', 'Claude AI'],
  },
  {
    title: 'Data Analytics',
    icon: 'chart',
    skills: ['Power BI', 'Tableau', 'Excel', 'Google Sheets', 'Python (Pandas, NumPy, Matplotlib, Seaborn)', 'EDA', 'DAX', 'Statistics'],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    skills: ['React', 'HTML/CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'Flask', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'Programming Languages & Databases',
    icon: 'database',
    skills: ['Python', 'C', 'C++', 'MongoDB', 'SQL (MySQL)'],
  },
  {
    title: 'Tools & Others',
    icon: 'tool',
    skills: ['Git', 'GitHub', 'Microsoft Word', 'PowerPoint'],
  },
];
