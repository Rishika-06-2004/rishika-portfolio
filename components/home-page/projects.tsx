import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

const projects: Project[] = [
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
      "An end-to-end machine learning workflow to predict students' final mathematics grades (G3) from academic, demographic, family and lifestyle attributes in the UCI Student Performance Dataset.",
    highlights: [
      "Performed exploratory data analysis and preprocessing using Scikit-learn's ColumnTransformer, StandardScaler, and OneHotEncoder",
      "Trained and compared Linear Regression and Random Forest Regressor using an 80:20 train-test split, evaluating with MAE, RMSE, and R² Score; selected the model with the lowest MAE",
      "Saved the trained pipeline using Joblib and integrated it into an interactive Streamlit application for grade prediction on a 0–20 scale",
    ],
    tags: [
      "Python",
      "Scikit-learn",
      "Streamlit",
      "Linear Regression",
      "Random Forest",
    ],
    githubUrl:
      "https://github.com/Rishika-06-2004/student-grade-prediction-model",
  },
  {
    title: "TrafficSync — Distributed Traffic Management Network",
    category: "Distributed Systems",
    description:
      "The client-server socket communication layer for a Java distributed traffic-management simulation between a VPS server and multiple site nodes.",
    highlights: [
      "Implemented the client-server socket communication layer enabling reliable communication between the VPS server and multiple site nodes",
      "Designed the message-passing protocol and shared message schema, supporting node registration, traffic events, direct messaging, broadcast, and Chandy–Lamport snapshot messages",
      "Built reusable transport and common protocol components supporting multi-node execution and coordinated distributed-state reporting",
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
    tags: ["Responsive UI", "Dark Mode"],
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

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col transition-transform duration-300 hover:scale-[1.02]">
      <CardHeader>
        <p className="text-xs font-semibold tracking-wide text-pink-600 uppercase dark:text-pink-400">
          {project.category}
        </p>
        <CardTitle className="text-lg leading-snug text-pink-600 dark:text-pink-300">
          {project.title}
        </CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex grow flex-col gap-4">
        <ul className="list-disc space-y-1.5 pl-5 text-sm">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-pink-300/50 bg-pink-500/10 px-2.5 py-1 text-xs font-medium text-pink-800 dark:border-pink-400/25 dark:text-pink-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>

      {(project.githubUrl || project.liveUrl) && (
        <CardFooter className="flex flex-wrap gap-2 [.border-t]:pt-4">
          {project.githubUrl && (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github />
                GitHub
              </a>
            </Button>
          )}
          {project.liveUrl && (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <ExternalLink />
                Live Site
              </a>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 pb-16"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">Projects</h2>
        <span className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
        <p className="mt-4 text-slate-400">
          Projects from my CV — Generative AI, machine learning, distributed
          systems and full-stack web applications.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
