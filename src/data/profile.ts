// All site content lives here. Edit this file to update the website.

export const person = {
  name: 'Kirubel Biruk Shiferaw',
  shortName: 'Kirubel Shiferaw',
  title: 'PhD',
  role: 'Medical Informatics Researcher & Data Scientist',
  location: 'Greifswald, Germany',
  affiliation: 'University Medicine Greifswald',
  email: 'birukkirubel@gmail.com',
  workEmail: 'kirubel.shiferaw@uni-greifswald.de',
  photo: '/images/profile.jpg',
  cv: '/Kirubel_Shiferaw_CV.pdf',
  tagline:
    'I apply computer science, data science and statistics to public health problems, with a focus on trustworthy, reproducible AI in medicine.',
  summary: [
    'I am a medical informatics researcher and data scientist at University Medicine Greifswald, where I completed my PhD in Medical Informatics (Magna Cum Laude). My work bridges formal public health training, with a BSc and MPH in Health Informatics, and advanced computational methods such as machine learning, natural language processing and survival modelling.',
    'My research centres on making AI in medicine reproducible and FAIR (Findable, Accessible, Interoperable, Reusable). I have proposed methods for calibrating reporting guidelines such as CONSORT-AI with FAIR principles, assessed the FAIRness of deep learning models, and applied machine learning to child and cardiovascular health.',
    'Over the past decade I have built a record of peer-reviewed research, international grants and cross-institutional collaboration spanning Ethiopia, Norway and Germany. Today I build NLP pipelines and retrieval-augmented (RAG) chatbots for medical data integration centres, and I provide statistical consultation to clinical researchers.',
  ],
  interests: [
    'FAIR and reproducible AI in medicine',
    'Natural language processing for clinical text',
    'Machine learning for public health',
    'Survival and prediction modelling',
    'Digital health in low-resource settings',
    'Research data management and metadata',
  ],
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/kirubel-shiferaw-319642109',
  scholar: 'https://scholar.google.com/citations?user=t9f9-zkAAAAJ&hl=en',
  github: 'https://github.com/kirubel-Biruk-Shiferaw',
};

export const highlights = [
  { value: 'PhD', label: 'Medical Informatics, Magna Cum Laude' },
  { value: '10+', label: 'Peer-reviewed publications' },
  { value: '3', label: 'Countries of research collaboration' },
  { value: 'DAAD', label: 'Doctoral research grant holder' },
];

export const experience = [
  {
    role: 'Data Scientist',
    org: 'University Medicine Greifswald',
    place: 'Germany',
    period: 'Oct 2025 – Present',
    points: [
      'Develop NLP pipelines for text extraction and analysis of medical data',
      'Build a retrieval-augmented generation (RAG) chatbot for data integration centres',
      'Medical data analysis, statistical consultation and scientific writing',
    ],
  },
  {
    role: 'Research Assistant',
    org: 'University Medicine Greifswald',
    place: 'Germany',
    period: 'Mar 2024 – Sep 2025',
    points: [
      'FAIR assessment and FAIRification of medical metadata',
      'Medical data analysis and statistical consultation',
    ],
  },
  {
    role: 'Associate Researcher II',
    org: 'Ethiopian Public Health Institute',
    place: 'Ethiopia',
    period: 'Feb 2021 – Aug 2021',
    points: ['Public health data analysis, surveys and data collection', 'Scientific writing'],
  },
  {
    role: 'Lecturer',
    org: 'Debre Markos University, Department of Health Informatics',
    place: 'Ethiopia',
    period: 'Oct 2016 – Jan 2021',
    points: [
      'Taught undergraduate courses in health informatics',
      'Co-coordinated the international NURTURE project (Oct 2019 – 2020)',
    ],
  },
];

export const education = [
  {
    degree: 'M.Sc. in Data Science',
    org: 'University of Greifswald',
    period: '2024 – 2026',
    note: 'Expected completion: December 2026',
  },
  {
    degree: 'Ph.D. in Medical Informatics, Magna Cum Laude',
    org: 'University Medicine Greifswald',
    period: '2021 – 2026',
  },
  { degree: 'M.P.H. in Health Informatics', org: 'University of Gondar', period: '2017 – 2019' },
  { degree: 'B.Sc. in Health Informatics', org: 'University of Gondar', period: '2012 – 2016' },
];

export const training = [
  {
    name: 'DZD Health Data Science & AI Certificate Program',
    org: 'German Center for Diabetes Research (DZD)',
    period: '2024 – 2028',
  },
  {
    name: 'yLEAD Certification, Young Medical Informatics Leadership Program',
    org: 'European Federation for Medical Informatics (EFMI), first cohort',
    period: '2024 – 2027',
  },
  {
    name: 'Biometrical aspects of machine learning based prediction modelling',
    org: 'International Biometric Society Summer School',
    period: 'Sep 2025',
  },
  {
    name: 'Use of AI and ML in statistics',
    org: 'GMDS Summer Academy',
    period: 'Sep 2024',
  },
  {
    name: 'Research software engineering with Julia',
    org: 'SimTech Summer School, Stuttgart',
    period: 'Oct 2023',
  },
  {
    name: 'Introduction to Machine Learning and Causal Inference',
    org: 'IMIBE, University Hospital Essen',
    period: 'Jun 2022',
  },
];

export const publications = [
  {
    title:
      'Calibrating CONSORT-AI with FAIR Principles to enhance reproducibility in AI-driven clinical trials',
    topic: 'FAIR & reproducible AI',
  },
  {
    title: 'Guidelines and Standard Frameworks for AI in Medicine: A Systematic Literature Review',
    topic: 'FAIR & reproducible AI',
  },
  {
    title:
      'CALIFRAME: a proposed method of calibrating reporting guidelines with FAIR principles to foster reproducibility of AI research in medicine',
    topic: 'FAIR & reproducible AI',
  },
  {
    title:
      'Assessing the FAIRness of Deep Learning Models in Cardiovascular Disease Using Computed Tomography Images: Data and Code Perspective',
    topic: 'FAIR & reproducible AI',
  },
  {
    title:
      'Empowering Child Health: Harnessing Machine Learning to predict Acute Respiratory Infections in Ethiopian Under-Fives using Demographic and Health Survey Insights',
    topic: 'Machine learning for health',
  },
  {
    title:
      'Navigating the AI Frontiers in Cardiovascular Research: A Bibliometric Exploration and Topic Modeling',
    topic: 'Machine learning for health',
  },
  {
    title:
      "Healthcare Providers' Acceptance and Preference of Telemedicine Modalities During COVID-19 Pandemics in a Sub-Saharan Country: An Extended UTAUT Model",
    topic: 'Digital health adoption',
  },
  {
    title:
      'Modelling predictors of acceptance and use of EMR system in resource limited setting: using modified UTAUT model',
    topic: 'Digital health adoption',
  },
  {
    title:
      "Healthcare Provider's Digital Competency: A Cross-sectional Survey in a Low-income Country Setting",
    topic: 'Digital health adoption',
  },
  {
    title:
      'E-Health literacy and associated factors among chronic patients in a low-income country: a cross-sectional study',
    topic: 'Digital health adoption',
  },
];

export const projects = [
  {
    name: 'RAG chatbot for data integration centres',
    period: '2025 – present',
    description:
      'A retrieval-augmented generation assistant that helps researchers find and understand data held by medical data integration centres.',
    tags: ['LLMs', 'RAG', 'Python'],
  },
  {
    name: 'Clinical text NLP pipelines',
    period: '2025 – present',
    description:
      'Pipelines that extract and analyse structured information from unstructured medical text at University Medicine Greifswald.',
    tags: ['NLP', 'Python', 'Docker'],
  },
  {
    name: 'CALIFRAME',
    period: 'PhD research',
    description:
      'A method for calibrating AI reporting guidelines such as CONSORT-AI with the FAIR principles, to make AI research in medicine reproducible.',
    tags: ['FAIR', 'Reproducibility', 'Guidelines'],
  },
  {
    name: 'Metadata FAIRification',
    period: '2024 – 2025',
    description:
      'FAIR assessment and FAIRification of medical metadata to make research data easier to find and reuse.',
    tags: ['FAIR', 'Metadata', 'Research data'],
  },
  {
    name: 'Predicting acute respiratory infections in children',
    period: 'Research',
    description:
      'Machine learning models that predict acute respiratory infections in Ethiopian under-fives using Demographic and Health Survey data.',
    tags: ['Machine learning', 'Public health', 'DHS'],
  },
  {
    name: 'NURTURE',
    period: '2019 – 2020',
    description:
      'An international capacity-building project in health informatics that I co-coordinated at Debre Markos University.',
    tags: ['Project coordination', 'Capacity building'],
  },
];

export const skills = [
  { group: 'Programming', items: ['Python (data science)', 'R / RStudio', 'Julia (basics)', 'SPSS'] },
  {
    group: 'Methods',
    items: ['Machine learning', 'Natural language processing', 'Deep learning', 'Survival modelling', 'Statistical consultation'],
  },
  { group: 'Tools', items: ['Git', 'Docker', 'RAG / LLM pipelines'] },
  { group: 'Research', items: ['FAIR principles', 'Scientific writing', 'Peer review', 'Survey design'] },
];

export const languages = [
  { name: 'English', level: 'Proficient' },
  { name: 'Amharic', level: 'Mother tongue' },
  { name: 'German', level: 'Basic (A2–B1)' },
];

export const awards = [
  { name: 'Falling Walls Science Summit 2026', detail: 'Participation grant', year: '2026' },
  { name: 'Research Data Alliance (RDA) German Scholarship', detail: 'Participation grant, RDA 27th Plenary', year: '2026' },
  { name: '72nd Lindau Nobel Laureate Meeting', detail: 'Selected young scientist, Physiology or Medicine', year: '2023' },
  { name: 'DAAD Doctoral Research Grant', detail: 'German Academic Exchange Service, 2021 – 2025', year: '2021' },
  { name: 'Researcher of the Year Award', detail: 'Debre Markos University, Health Informatics Department', year: '2019' },
  { name: "Master's Thesis Research Grant", detail: 'University of Gondar CBMP Project', year: '2019' },
  { name: 'USN Exchange Scholarship', detail: 'University of South-Eastern Norway', year: '2018' },
];

export const talks = [
  {
    event: 'FAIR in ML, AI Readiness & Reproducibility Research Coordination Network',
    place: 'Washington DC, USA',
    type: 'Oral presentation',
    year: '2024',
  },
  { event: 'Medical Informatics Europe (MIE)', place: 'Gothenburg, Sweden', type: 'Oral presentation', year: '2023' },
  { event: 'Medical Informatics Europe (MIE)', place: 'Nice, France', type: 'Oral presentation', year: '2022' },
];

export const service = {
  review:
    'Ad hoc manuscript reviewer for PLOS ONE, BMC Medical Informatics and Decision Making, Scientific Reports, Scientific Data (Springer Nature), Elsevier journals and EFMI conference submissions.',
  memberships: [
    'International Biometric Society (IBS)',
    'Research Data Alliance (RDA), German Chapter',
    'Research Data Alliance (RDA), FAIR4ML Interest Group',
  ],
  volunteer: [
    'Diaspora Expert Mission, "Shaping Development-Oriented Migration" programme (Mar – Apr 2024), certificate of recognition',
    'President, Ethiopian Health Informatics Student Association (2014 – 2016), certificate of recognition',
  ],
};
