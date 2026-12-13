export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: 'Data Analytics & Data Science Intern',
    org: 'Technosignia Software Training Institute Pvt. Ltd. — Pune',
    period: 'Oct 2026 – Present',
    bullets: [
      'Working on data analytics tasks including data cleaning, exploratory data analysis and SQL querying to generate business insights.',
      'Building dashboards and visual reports using Power BI and Python, while applying machine learning techniques to support data-driven decisions.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Pinnacle Labs Pvt. Ltd.',
    period: 'August 2026',
    bullets: [
      'Worked on Python-based data science projects involving fake news detection and sentiment analysis.',
      'Applied NLP techniques for text classification, sentiment identification and information analysis on real-world datasets.',
    ],
  },
  {
    role: 'Machine Learning Intern',
    org: 'Suven Consultants & Technology Pvt. Ltd. — Mumbai',
    period: 'July 2025',
    bullets: [
      'Performed data preprocessing, feature engineering and model training on real-world datasets using scikit-learn.',
      'Built and optimized end-to-end ML pipelines with GridSearchCV and evaluated models using accuracy, F1-score and confusion matrices.',
    ],
  },
  {
    role: 'Cloud Computing Intern',
    org: 'Codec Technologies Pvt. Ltd.',
    period: 'Cloud Computing',
    bullets: [
      'Worked through practical cloud-computing exercises covering core services, deployment concepts and application hosting.',
      'Applied cloud fundamentals while completing a hands-on web service project.',
    ],
  },
];
