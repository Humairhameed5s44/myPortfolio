export const personalInfo = {
  name: "Asad Hameed",
  title: "Full Stack Developer & AI Enthusiast",
  tagline: "Building modern web experiences and exploring the future of AI agents",
  email: "humairasadhameed@gmail.com",
  location: "Korangi 5 1/2, Karachi",
  bio: `I'm a passionate developer with mastery in frontend development using Next.js, React, and Tailwind CSS along with various UI libraries. I work with databases like Sanity and authentication solutions like BetterAuth.

On the backend, I'm proficient in Python, JavaScript, TypeScript, and Flask. Currently, I'm diving deep into Cloud Engineering and building Agentic AI agents using OpenAI SDK and CrewAI.

I'm also exploring cutting-edge tools like Claude CLI, Docker, and n8n for workflow automation. Always learning, always building.`,
  resumeUrl: "#",
};

export const socialLinks = {
  github: "https://github.com/Humairhameed5s44",
  twitter: "https://twitter.com/asadhameed",
  email: "mailto:humairasadhameed@gmail.com",
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export const projects = [
  {
    id: 1,
    title: "Django Todo App",
    description:
      "A full-featured todo application built with Django, featuring task management, user authentication, and a clean interface.",
    image: "/assets/djang-todo-app.png",
    technologies: ["Python", "Django", "HTML/CSS", "SQLite"],
  },
  {
    id: 2,
    title: "Voice Activated NLP Model",
    description:
      "An NLP model with voice activation capabilities, built using Python voice libraries for speech recognition and processing.",
    image: "/assets/nlp.jpeg",
    technologies: ["Python", "NLP", "Speech Recognition", "Voice Libraries"],
  },
  {
    id: 3,
    title: "OpenAI SDK Agent",
    description:
      "An intelligent AI agent built using the OpenAI SDK, capable of handling conversations and performing automated tasks.",
    image: "/assets/openai_agent.png",
    technologies: ["Python", "OpenAI SDK", "Agentic AI"],
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "A modern developer portfolio website built with Next.js, featuring dark/light theme toggle, responsive design, and smooth animations.",
    image: "/assets/port.png",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
  },
];

export const skills = {
  frontend: {
    title: "Frontend",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "JavaScript",
      "HTML5/CSS3",
      "shadcn/ui",
      "Material UI",
    ],
  },
  backend: {
    title: "Backend",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "FastAPI",
      "Flask",
      "Django",
      "Sanity",
      "BetterAuth",
      "Eleven Labs",
    ],
  },
  ai: {
    title: "AI & Agents",
    items: [
      "OpenAI SDK",
      "CrewAI",
      "Agentic AI",
      "Claude CLI",
      "n8n",
      "Agent Factory",
    ],
  },
  tools: {
    title: "Tools & Learning",
    items: [
      "Git",
      "Docker",
      "Vercel",
    ],
  },
};

export const experiences = [
  {
    title: "Backend & AI Development",
    company: "Panaversity",
    period: "2025 - Present",
    description: "Currently learning backend development, cloud engineering, and building Agentic AI agents using modern technologies.",
  },
  {
    title: "Frontend Development",
    company: "Governor House",
    period: "2024 - 2025",
    description: "Learned and mastered frontend development with Next.js, React, Tailwind CSS, and modern web technologies.",
  },
  {
    title: "Frontend Development Intern",
    company: "Alpha Code",
    period: "Internship",
    description: "Gained hands-on experience in frontend development, working with modern web technologies and collaborating with the development team.",
  },
];
