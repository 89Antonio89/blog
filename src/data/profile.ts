export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  index: string;
}

export interface FeaturedRole {
  id: string;
  company: string;
  role: string;
  duration: string;
  badge?: string;
  summary: string;
  tags: string[];
  logo: string;
  isCurrent?: boolean;
}

export interface WorkItem {
  title: string;
  company: string;
  duration: string;
  description: string;
  logo: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  duration: string;
}

export interface QAItem {
  id: string;
  category: "personal" | "work";
  question: string;
  answer: string;
}

export const profile = {
  name: "António Gonçalo",
  shortName: "António",
  location: "Porto, Portugal",
  currentCompany: "Porto Editora",
  timezone: "Europe/Lisbon",
  headlinePrefix: "Front-end & full-stack engineer building",
  headlineItalic: "mobile and web products",
  bio: "I'm António, a software engineer based in Porto. Right now I'm at Porto Editora, responsible for the WookReader and Bertrand Biblio mobile apps. Previously, I built smart retail and embedded-connected systems at Reckon.ai and worked on a global EV charging platform at i-charging.",
  portrait: "./photos/portrait.jpg",
  cvPath: "./cv/Antonio-Goncalo-CV.pdf",
  cvDownloadName: "Antonio_Goncalo_CV.pdf",
  githubUrl: "https://github.com/89Antonio89",
  linkedinUrl: "https://www.linkedin.com/in/ant%C3%B3nio-gon%C3%A7alo-0016141a1/",
  email: "bertelont@gmail.com",
};

export const featuredRoles: FeaturedRole[] = [
  {
    id: "porto-editora",
    company: "Porto Editora",
    role: "Front-End Engineer",
    duration: "Feb 2026 — Present",
    badge: "Current",
    summary:
      "Responsible for the WookReader and Bertrand Biblio mobile applications, delivering fast, reliable digital reading experiences across iOS and Android.",
    tags: ["React Native", "React.js", "WookReader", "Bertrand Biblio"],
    logo: "./logos/porto-editora.svg",
    isCurrent: true,
  },
  {
    id: "reckon",
    company: "Reckon.ai",
    role: "Full Stack Developer",
    duration: "Mar 2025 — Feb 2026",
    summary:
      "Developed software powering smart retail and automation systems, bridging cloud web applications with embedded hardware devices.",
    tags: ["React.js", "Node.js", "Smart Retail", "Cloud & Embedded"],
    logo: "./logos/reckon.svg",
  },
  {
    id: "i-charging",
    company: "i-charging",
    role: "Full Stack Developer",
    duration: "Mar 2023 — Mar 2025",
    summary:
      "Contributed to a global EV charging management platform—building full-stack web applications, resolving production issues, and working with Dockerized infrastructure.",
    tags: ["React", "TypeScript", "Node.js", "MariaDB", "Docker"],
    logo: "./logos/i-charging.jpg",
  },
];

export const workHistory: WorkItem[] = [
  {
    title: "Front-End Engineer",
    company: "Porto Editora",
    duration: "Feb 2026 — Present",
    description:
      "Responsible for the WookReader and Bertrand Biblio mobile apps using React Native and React.js.",
    logo: "./logos/porto-editora.svg",
  },
  {
    title: "Full Stack Developer",
    company: "Reckon.ai",
    duration: "Mar 2025 — Feb 2026 · 1 yr",
    description:
      "Developed software powering smart retail and automation systems, bridging cloud applications with embedded hardware devices (React.js, Node.js).",
    logo: "./logos/reckon.svg",
  },
  {
    title: "Full Stack Developer",
    company: "i-charging",
    duration: "Mar 2023 — Mar 2025 · 2 yrs 1 mo",
    description:
      "Contributed to a global EV charging management platform using React, TypeScript, Node.js, MariaDB/MySQL, and Docker.",
    logo: "./logos/i-charging.jpg",
  },
  {
    title: "Front-End Engineer",
    company: "Neoception GmbH",
    duration: "Jun 2022 — Nov 2022 · 6 mos",
    description:
      "Built responsive web and mobile interfaces with Vue.js, Ionic, JavaScript/TypeScript, and C#.",
    logo: "./logos/neoception.webp",
  },
  {
    title: "Software Engineer",
    company: "Neoception GmbH",
    duration: "Sep 2021 — May 2022 · 9 mos",
    description: "Developed and tested software solutions using C# and TestStand.",
    logo: "./logos/neoception.webp",
  },
  {
    title: "Software Developer (Internship)",
    company: "HealthySystems",
    duration: "2020 · 6 mos",
    description:
      "Built a React-based UI consolidating data from Elasticsearch and Kibana queries.",
    logo: "./logos/healthysystems.jpg",
  },
];

export const educationHistory: EducationItem[] = [
  {
    title: "Master's in Computer Science",
    institution: "Faculdade de Ciências, Universidade do Porto",
    duration: "2020 — 2023",
  },
  {
    title: "Bachelor's in Computer Science",
    institution: "Faculdade de Ciências, Universidade do Porto",
    duration: "2017 — 2020",
  },
];

export const skills: string[] = [
  "React Native",
  "React / Vite",
  "TypeScript & JavaScript",
  "Node.js",
  "Vue.js / Ionic",
  "SQL / MariaDB / MySQL",
  "Docker / DevOps",
  "C# / Python",
];

export const galleryPhotos: PhotoItem[] = [
  {
    id: "frame-01",
    src: "./photos/gallery-1.jpg",
    alt: "António Gonçalo — personal frame 01",
    caption: "Frame 01",
    index: "01",
  },
  {
    id: "frame-02",
    src: "./photos/gallery-2.jpg",
    alt: "António Gonçalo — personal frame 02",
    caption: "Frame 02",
    index: "02",
  },
  {
    id: "frame-03",
    src: "./photos/gallery-3.jpg",
    alt: "António Gonçalo — personal frame 03",
    caption: "Frame 03",
    index: "03",
  },
  {
    id: "frame-04",
    src: "./photos/gallery-4.jpg",
    alt: "António Gonçalo — personal frame 04",
    caption: "Frame 04",
    index: "04",
  },
  {
    id: "frame-05",
    src: "./photos/gallery-5.jpg",
    alt: "António Gonçalo — personal frame 05",
    caption: "Frame 05",
    index: "05",
  },
];

export const qaItems: QAItem[] = [
  {
    id: "developer-motivation",
    category: "work",
    question: "What motivates you as an engineer each day?",
    answer:
      "Solving real problems and shipping software that people actually rely on—from EV chargers and smart-retail hardware to everyday reading apps like WookReader and Bertrand Biblio.",
  },
  {
    id: "proudest-project",
    category: "work",
    question: "What hands-on technical project are you proud of?",
    answer:
      "Developing an RFID inventory management system with a physical tag reader and custom software interface to track items in real time—bridging hardware signal processing with a clean, responsive UI.",
  },
  {
    id: "hands-on-curiosities",
    category: "personal",
    question: "What shaped how you approach problem-solving outside software?",
    answer:
      "Growing up helping my dad in his mechanical shop taught me practical, hands-on troubleshooting with tools and machinery. Away from the desk, I also unwind with tennis, fitness, astrophotography with my telescope, and small creative design experiments.",
  },
  {
    id: "unwind-after-work",
    category: "personal",
    question: "How do you recharge outside the editor?",
    answer:
      "Sport and visual craft—mainly tennis, staying active, and capturing and editing photography or night-sky shots with Photoshop.",
  },
];
