/**
 * Portfolio content sourced from Rishika Bhowmick's CV.
 * Keep this file as the single source of truth for profile,
 * education, skills, projects and contact details shown on the site.
 */

export const profile = {
  name: "Rishika Bhowmick",
  role: "M.Sc. Computer Science Student",
  location: "Balitukuri Kalitala Library Road, Howrah - 711113",
  phoneDisplay: "+91 7439960266",
  phoneHref: "tel:+917439960266",
  email: "rishikabhowmick06@gmail.com",
  emailHref: "mailto:rishikabhowmick06@gmail.com",
  githubUrl: "https://github.com/Rishika-06-2004",
  githubLabel: "github.com/Rishika-06-2004",
  linkedinUrl: "https://www.linkedin.com/in/rishika-bhowmick-2403b529a",
  linkedinLabel: "linkedin.com/in/rishika-bhowmick-2403b529a",
  portfolioUrl: "https://rishika-bhowmick-portfolio.vercel.app",
  portfolioLabel: "rishika-bhowmick-portfolio.vercel.app",
  academicProfile:
    "M.Sc. Computer Science student with strong analytical and problem-solving abilities, supported by solid foundations in programming, data structures, algorithms, and database systems. Quick learner with adaptability to new technologies and collaborative environments. Passionate about building efficient software solutions and continuously improving technical and communication skills.",
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Bengali", level: "Native" },
    { name: "Hindi", level: "Conversational" },
  ],
} as const;

export type EducationEntry = {
  degree: string;
  institution: string;
  detail?: string;
  score?: string;
};

export const education: EducationEntry[] = [
  {
    degree: "M.Sc. Computer Science (Pursuing)",
    institution: "University of Calcutta",
    detail: "Technology Campus (CU Main), Salt Lake, Kolkata",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Bijoy Krishna Girls' College, Howrah",
    detail: "University of Calcutta",
    score: "CGPA: 8.25",
  },
  {
    degree: "12th",
    institution: "Tarasundari Balika Vidyabhaban",
  },
  {
    degree: "10th",
    institution: "Bantra Bidhubhusan Pal Chowdhury Girls' High School",
  },
];

export const coreCompetencies: string[] = [
  "C, Python Programming and Problem Solving",
  "Data Structures and Algorithms (Basic to Advanced)",
  "Object-Oriented Programming (Java)",
  "Database Systems (PostgreSQL, MySQL)",
  "Machine Learning Fundamentals: Supervised and Unsupervised Learning",
  "Decision Trees, Entropy, Information Gain, and K-Means Clustering",
];

export type SkillCategory = {
  name: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["C", "Java", "Python", "JavaScript", "TypeScript", "PHP"],
  },
  {
    name: "Machine Learning",
    skills: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Regression",
      "Linear Regression",
      "Random Forest",
      "Decision Trees",
      "K-Means Clustering",
    ],
  },
  {
    name: "ML / Data Tools",
    skills: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Streamlit"],
  },
  {
    name: "AI",
    skills: ["Search Algorithms", "Heuristic Search", "A*"],
  },
  {
    name: "Core CS",
    skills: [
      "Data Structures",
      "Algorithms",
      "Computer Architecture",
      "Digital Logic",
    ],
  },
  {
    name: "Frontend",
    skills: ["HTML", "CSS", "React", "Next.js", "TanStack Query"],
  },
  {
    name: "Backend",
    skills: ["Next.js Server Actions", "REST APIs"],
  },
  {
    name: "Database",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Generative AI Agent for Automated Study Guide Creation",
    category: "Generative AI",
    description:
      "A Retrieval-Augmented Generation (RAG) study assistant that turns course materials into personalized summaries, answers and flashcards.",
    highlights: [
      "Developed a Retrieval-Augmented Generation (RAG) study assistant using Python, Gemini, ChromaDB, and Sentence Transformers",
      "Built a semantic retrieval pipeline for PDF, TXT, and CSV course materials using text embeddings and vector similarity search",
      "Generated personalized summaries, question-answering responses, and flashcards based on student difficulty levels",
      "Implemented task and difficulty-level detection with persistent conversation history for multi-session use",
    ],
    tags: ["Python", "Gemini", "ChromaDB", "Sentence Transformers", "RAG"],
    githubUrl: "https://github.com/Rishika-06-2004/study-AI-agent-v2",
  },
  {
    title: "Student Mathematics Performance Prediction using Machine Learning",
    category: "Machine Learning",
    description:
      "An end-to-end machine learning workflow to predict students' final mathematics grades (G3) from academic, demographic, family and lifestyle attributes.",
    highlights: [
      "Performed exploratory data analysis and implemented preprocessing using Scikit-learn's ColumnTransformer, StandardScaler, and OneHotEncoder for numerical and categorical features",
      "Trained and compared Linear Regression and Random Forest Regressor using an 80:20 train-test split, evaluating performance with MAE, RMSE, and R² Score; selected the model with the lowest MAE",
      "Saved the trained model pipeline using Joblib and integrated it into an interactive Streamlit application for student information collection and grade prediction on a 0–20 scale",
    ],
    tags: ["Python", "Scikit-learn", "Streamlit", "Linear Regression", "Random Forest"],
    githubUrl: "https://github.com/Rishika-06-2004/student-grade-prediction-model",
  },
  {
    title: "TrafficSync — Distributed Traffic Management Network",
    category: "Distributed Systems",
    description:
      "The client-server socket communication layer for a Java distributed traffic-management simulation between a VPS server and multiple site nodes.",
    highlights: [
      "Implemented the client-server socket communication layer for a Java distributed traffic-management simulation, enabling reliable communication between the VPS server and multiple site nodes",
      "Designed the message-passing protocol and shared message schema, supporting node registration, traffic events, direct messaging, broadcast communication, and Chandy–Lamport snapshot messages",
      "Built reusable transport and common protocol components that integrated with the node and server subsystems, supporting multi-node execution and coordinated distributed-state reporting",
    ],
    tags: ["Java", "Socket Programming", "Distributed Systems", "Chandy–Lamport"],
    githubUrl: "https://github.com/Rishika-06-2004/TrafficSync",
  },
  {
    title: "Resume Building Website",
    category: "Web Development",
    description:
      "A resume builder website with dynamic forms, template selection and PDF download, designed for easy and responsive resume creation.",
    highlights: [
      "Developed a resume builder website using HTML, CSS, JavaScript, PHP, and MySQL",
      "Implemented dynamic resume forms, template selection, and PDF resume download functionality",
      "Focused on responsive design and user-friendly interface for easy resume creation",
    ],
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    title: "Portfolio Website",
    category: "Web Development",
    description:
      "This portfolio website showcasing academic and personal details, with a dynamic UI for mobile and desktop devices and dark mode support.",
    highlights: [
      "Built and deployed a portfolio website showcasing academic and sharable personal details",
      "Focused on a dynamic UI for mobile and desktop devices, with dark mode support",
    ],
    tags: ["Responsive UI", "Dark Mode", "Next.js"],
    liveUrl: "https://rishika-bhowmick-portfolio.vercel.app",
  },
  {
    title: "Full Stack Employee Attendance System",
    category: "Full-Stack Web App",
    description:
      "An employee attendance system built with Next.js, PostgreSQL and Prisma, where I specifically developed the frontend and designed the UI with Tailwind CSS and ShadCN UI.",
    highlights: [
      "Built an employee attendance system using Next.js with PostgreSQL and Prisma",
      "Specifically developed the frontend and designed the UI using Tailwind CSS and ShadCN UI library",
    ],
    tags: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS", "ShadCN UI"],
  },
  {
    title: "CareerBridge Website",
    category: "Full-Stack Web App",
    description:
      "A full-stack career platform with separate authentication and role-based workflows for job seekers and employers.",
    highlights: [
      "Developed a full-stack career platform with separate authentication and role-based workflows for job seekers and employers",
      "Built responsive and interactive interfaces using Next.js, React, TypeScript, Tailwind CSS, and ShadCN UI",
      "Implemented employer functionality to create and manage job postings, and candidate functionality to explore and apply for relevant opportunities",
      "Integrated backend services and database functionality for managing users, job listings, applications, and platform content",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "ShadCN UI"],
    githubUrl: "https://github.com/Rishika-06-2004/careerbridge",
    liveUrl: "https://careerbridge-green.vercel.app",
  },
];
