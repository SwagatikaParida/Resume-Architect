import { ResumeData } from "@workspace/api-client-react";
import { v4 as uuidv4 } from "uuid";

export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    jobTitle: "Senior Software Engineer",
    summary: "Passionate and detail-oriented software engineer with 5+ years of experience building scalable web applications. Strong expertise in React, Node.js, and cloud architectures.",
    linkedin: "linkedin.com/in/janedoe",
    github: "github.com/janedoe",
  },
  workExperience: [
    {
      id: uuidv4(),
      company: "Tech Solutions Inc",
      position: "Senior Frontend Developer",
      startDate: "2020-03",
      endDate: "",
      current: true,
      location: "San Francisco, CA",
      description: "Led the frontend team in rebuilding the core SaaS product.",
      highlights: [
        "Migrated legacy codebase to React 18 and TypeScript, reducing technical debt by 40%.",
        "Improved application performance score from 65 to 98 on Lighthouse.",
        "Mentored 3 junior developers and established code review guidelines."
      ]
    }
  ],
  education: [
    {
      id: uuidv4(),
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015-08",
      endDate: "2019-05",
      gpa: "3.8",
    }
  ],
  skills: [
    { id: uuidv4(), name: "React / Next.js", level: 5, category: "Frontend" },
    { id: uuidv4(), name: "TypeScript", level: 5, category: "Languages" },
    { id: uuidv4(), name: "Node.js", level: 4, category: "Backend" },
    { id: uuidv4(), name: "AWS", level: 3, category: "Cloud" },
  ],
  projects: [
    {
      id: uuidv4(),
      name: "E-commerce Platform",
      description: "A full-stack e-commerce solution with real-time inventory management.",
      technologies: ["React", "Node.js", "PostgreSQL", "Redis"],
      url: "https://example.com",
      github: "https://github.com/janedoe/ecommerce",
    }
  ],
  certifications: [
    {
      id: uuidv4(),
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2022-05",
    }
  ],
  languages: [
    { id: uuidv4(), name: "English", proficiency: "native" },
    { id: uuidv4(), name: "Spanish", proficiency: "fluent" },
  ],
  sectionOrder: [
    "workExperience",
    "education",
    "skills",
    "projects",
    "certifications",
    "languages"
  ]
};

export const TEMPLATES = [
  { id: "modern", name: "Modern", description: "Clean, professional layout with subtle accent colors." },
  { id: "classic", name: "Classic", description: "Traditional two-column layout ideal for corporate roles." },
  { id: "minimal", name: "Minimal", description: "Ultra-clean black and white design focusing purely on content." },
  { id: "executive", name: "Executive", description: "Sophisticated layout for senior leadership roles with elegant typography." },
  { id: "creative", name: "Creative", description: "Bold, colorful design that makes your resume stand out from the crowd." },
  { id: "tech", name: "Tech", description: "Developer-focused layout with skills matrix and GitHub-style activity." }
];
