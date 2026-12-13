export type CaseStudySection = {
  label: string;
  content: string;
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  category: 'ai-ml' | 'data-analytics';
  image: string;
  imageLabel: string;
  demoUrl?: string;
  githubUrl?: string;
  caseStudy: CaseStudySection[];
};

export const projects: Project[] = [
  {
    title: 'FairLend AI — Cold-Start, Explainable and Voice-Enabled Loan Decision Support',
    tagline: 'Explainable, fairness-aware credit approval',
    description:
      'A loan decision-support system that assess credit applications even for applicants with no borrowing history, and explains every decision in plain language — with voice input support.',
    tags: ['Python', 'Explainable AI', 'Fairness Metrics', 'Machine Learning', 'Voice Input'],
    category: 'ai-ml',
    image: '/projects/fairlend.svg',
    imageLabel: 'Fair Credit AI',
    demoUrl: 'https://fairlend-ai-h6v5.onrender.com/',
    githubUrl: 'https://github.com/tasneemmomin/Fairlend-AI-Smarter-Credit-Assessment.-Clearer-Decisions',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'Traditional credit-scoring models reject applicants with little or no borrowing history (the "cold-start" problem), and even when they approve someone, they rarely explain why. Applicants and loan officers are left with a score and no reasoning, which makes the process opaque and hard to trust.',
      },
      {
        label: 'The Solution',
        content:
          'FairLend AI combines fairness-aware machine learning with an explainability layer: it evaluates cold-start applicants using alternative signals, then generates simple-English explanations for every approval or rejection. Voice input lowers the barrier for applicants who find forms difficult.',
      },
      {
        label: 'How I Built It',
        content:
          'I trained and evaluated the credit model in Python, measuring both predictive performance and fairness metrics across applicant groups. The explainability layer converts model output into readable decision reasons, and the web interface exposes the whole flow — apply, get a decision, and read or hear why.',
      },
      {
        label: 'What I Learned',
        content:
          'This was a research-heavy project: I studied fairness in lending and explainable-AI techniques before writing code. The biggest lesson was that a model is only useful when its decisions can be justified to a non-technical person — accuracy alone is not enough.',
      },
    ],
  },
  {
    title: 'DairyOS Pro — Real-Time AI-Powered Dairy Order Management System',
    tagline: 'Full-stack + ML app for Vasant Dairy Agency',
    description:
      'A real-time order-management system built for Vasant Dairy Agency, with an AI layer for demand handling — digitizing daily dairy operations end to end.',
    tags: ['Full-Stack', 'React', 'Node.js', 'Machine Learning', 'Real-Time'],
    category: 'ai-ml',
    image: '/projects/dairyos.svg',
    imageLabel: 'Dairy Operations AI',
    demoUrl: 'https://dairy-wisepro-6nzr.vercel.app',
    githubUrl: 'https://github.com/tasneemmomin/dairy-wisepro-AI-Powered-Dairy-Management-System',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'Vasant Dairy Agency handled daily orders, deliveries and customer records manually. Tracking quantities, payment status and demand patterns across many customers on paper made errors and delays a daily reality.',
      },
      {
        label: 'The Solution',
        content:
          'DairyOS Pro digitizes the agency\'s operations into a single system: orders, customers and daily records live in one place, updated in real time. An AI layer assists with demand insights so the agency can plan stock instead of guessing.',
      },
      {
        label: 'How I Built It',
        content:
          'I built the full stack myself — a React front end, a Node backend and database layer, plus a machine-learning component trained on the agency\'s order data. The system was designed around the agency\'s actual daily workflow, not a generic template.',
      },
      {
        label: 'What I Learned',
        content:
          'Working with a real business taught me that requirements change on the ground: the hardest part was not the ML, it was making the software fit how people actually work. Shipping something in daily use is a different bar than a demo.',
      },
    ],
  },
  {
    title: 'ChefMind AI — AI-Powered Cooking Assistant',
    tagline: 'AI-powered cooking assistant',
    description:
      'A React + Node web app that uses the Groq/Gemini APIs to generate recipes, adapt them to available ingredients and answer cooking questions conversationally.',
    tags: ['React', 'Node.js', 'Groq API', 'Gemini API'],
    category: 'ai-ml',
    image: '/projects/chefmind.svg',
    imageLabel: 'Culinary AI',
    demoUrl: 'https://chef-mind-ai.vercel.app',
    githubUrl: 'https://github.com/tasneemmomin/ChefMindAI-The-Art-of-Culinary-Intelligence',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'Home cooks often have partial ingredients and no idea what to make. Existing recipe sites assume you already know the dish you want, and they can\'t adapt to what is actually in your kitchen or answer follow-up questions.',
      },
      {
        label: 'The Solution',
        content:
          'ChefMind AI turns cooking into a conversation: tell it what ingredients you have, ask for a cuisine or diet preference, and it generates a recipe. You can keep asking — substitutions, timing, technique — and it adapts.',
      },
      {
        label: 'How I Built It',
        content:
          'I built the front end in React with a Node.js backend that orchestrates calls to the Groq and Gemini APIs, handling prompt design, response streaming and error cases so the assistant feels fast and reliable.',
      },
      {
        label: 'What I Learned',
        content:
          'This project taught me practical LLM engineering: prompt structure, token costs, latency trade-offs between providers, and how to design an interface around a generative model rather than bolting AI onto a form.',
      },
    ],
  },
  {
    title: 'Enterprise-Grade Explainable Artificial Intelligence (XAI) Misinformation & Fake News Detection Platform',
    tagline: 'Fake news detection with explainable AI',
    description:
      'A platform that classifies news articles as real or fake using an NLP model, and shows the evidence behind every verdict instead of just a label.',
    tags: ['FastAPI', 'NLP', 'Explainable AI', 'Python'],
    category: 'ai-ml',
    image: '/projects/truthlens.svg',
    imageLabel: 'Fake News Detection',
    demoUrl: 'https://factual-lens-ai.lovable.app/',
    githubUrl: 'https://github.com/tasneemmomin/TruthlensAI-Detect-misinformation-with-XAI',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'Misinformation spreads faster than fact-checking. Existing detection tools give a "real" or "fake" score with no reasoning, which makes people distrust the verdict — and an explanation-less verdict is easy to dismiss.',
      },
      {
        label: 'The Solution',
        content:
          'TruthLens AI (deployed as Factual Lens AI) is an explainable detection platform: the NLP model classifies an article, and the XAI layer highlights which words and patterns drove the decision, so users can verify the reasoning themselves.',
      },
      {
        label: 'How I Built It',
        content:
          'I trained the text-classification model in Python on labelled news datasets, served it through a FastAPI backend, and built a front end that presents both the verdict and the explanation side by side.',
      },
      {
        label: 'What I Learned',
        content:
          'Reading the explanations changed how I think about model quality: the model was right for the wrong reasons on several examples, which only became visible once I added explainability. XAI is not a nice-to-have, it catches real failures.',
      },
    ],
  },

  // Data Analytics
  {
    title: 'Business Insights 360',
    tagline: 'Power BI executive dashboard',
    description:
      'An interactive Power BI dashboard consolidating finance, sales, marketing and supply-chain measures into a single story for decision makers.',
    tags: ['Power BI', 'DAX', 'Data Modeling'],
    category: 'data-analytics',
    image: '/projects/insights360.svg',
    imageLabel: 'BI Dashboard',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'The dataset (a common industry-style finance scenario) had data spread across finance, sales, marketing and supply-chain tables. Answering a simple question like "which product segment is profitable but declining?" required manual cross-referencing in Excel every time.',
      },
      {
        label: 'The Solution',
        content:
          'A single Power BI report with dedicated views for Finance, Sales, Marketing and Supply Chain, all connected through one data model — so leadership can filter across departments and see profit, growth and forecast numbers update live.',
      },
      {
        label: 'How I Built It',
        content:
          'I modelled the data with a proper star schema, wrote DAX measures for P&L, profitability and forecast accuracy, and used bookmarks and drill-through so the report guides the viewer from a summary number to the row-level detail behind it.',
      },
      {
        label: 'What I Learned',
        content:
          'The dashboard taught me that data modelling is 80% of the work: once the star schema and measures were right, every visual fell into place. Getting the model wrong means fighting DAX for the rest of the project.',
      },
    ],
  },
  {
    title: 'Finance & Supply Chain Analytics',
    tagline: 'MySQL analytics for finance & supply chain',
    description:
      'SQL-driven analysis of finance and supply-chain data — revenue trends, profitability and inventory movement — translated into clear reports.',
    tags: ['MySQL', 'SQL Joins', 'Window Functions'],
    category: 'data-analytics',
    image: '/projects/finance.svg',
    imageLabel: 'SQL Analytics',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'Finance and supply-chain data lived in separate tables with no easy way to connect them. Questions like "which markets are growing revenue but losing margin?" needed repeated manual exports and spreadsheet work.',
      },
      {
        label: 'The Solution',
        content:
          'A set of reusable MySQL queries and views that answer the key business questions directly: revenue and margin trends by market and product, top customers, year-over-year changes, and inventory movement patterns.',
      },
      {
        label: 'How I Built It',
        content:
          'I wrote SQL spanning joins across fact and dimension tables, window functions for running totals and year-over-year comparison, and CTEs to keep complex logic readable — then formatted the outputs into clear report tables.',
      },
      {
        label: 'What I Learned',
        content:
          'This project sharpened my SQL well beyond SELECT basics: window functions, query performance and thinking about queries as reusable products rather than one-off answers.',
      },
    ],
  },
  {
    title: 'Sales & Finance Analysis Using Excel',
    tagline: 'Excel-based sales & finance reporting',
    description:
      'A structured Excel workbook analyzing sales and finance data with pivot tables, charts and dynamic dashboards.',
    tags: ['Excel', 'Pivot Tables', 'Dashboards'],
    category: 'data-analytics',
    image: '/projects/excel.svg',
    imageLabel: 'Excel Reporting',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'Raw sales and finance data in spreadsheets is unusable for decision-making: hundreds of rows, no summary, and every question means manual filtering all over again.',
      },
      {
        label: 'The Solution',
        content:
          'A single organized workbook: cleaned data, pivot tables for each business question, and a dashboard sheet with slicers so anyone can filter by region, product or time period without touching the raw data.',
      },
      {
        label: 'How I Built It',
        content:
          'I cleaned and standardized the data, built pivot tables for revenue, cost and profit breakdowns, connected them to a chart dashboard with slicers, and used formulas for calculated fields like profit margin percentages.',
      },
      {
        label: 'What I Learned',
        content:
          'Excel remains the most universal analytics tool — this project made me fluent in pivot mechanics, dashboard layout and designing reports for people who will never open a formula bar.',
      },
    ],
  },
  {
    title: 'Diwali Sales EDA',
    tagline: 'Exploratory analysis of festival sales',
    description:
      'Exploratory data analysis of Diwali sales data in Python, profiling buyer demographics and top-selling categories.',
    tags: ['Python', 'Pandas', 'EDA', 'Seaborn'],
    category: 'data-analytics',
    image: '/projects/diwali.svg',
    imageLabel: 'Festival Sales EDA',
    caseStudy: [
      {
        label: 'The Problem',
        content:
          'A Diwali sales dataset with buyer demographics and purchase amounts — but no answers. Which buyer groups spend the most? Which categories and states drive the revenue? The data held the answers but nothing had been asked of it yet.',
      },
      {
        label: 'The Solution',
        content:
          'A structured exploratory analysis profiling buyers by gender, age group, occupation and state, and purchases by product category — surfacing the segments that actually drive festival revenue.',
      },
      {
        label: 'How I Built It',
        content:
          'Using Pandas for cleaning and grouping, and Matplotlib/Seaborn for visualization, I worked through univariate and bivariate analysis: cleaning inconsistent labels, handling missing values, and visualizing each demographic slice against purchase behaviour.',
      },
      {
        label: 'What I Learned',
        content:
          'EDA is where analysis earns its value: the interesting findings (which groups out-spend and why) came from systematic questioning of the data, not from a fancy chart. Clean questions first, pretty visuals second.',
      },
    ],
  },
];
