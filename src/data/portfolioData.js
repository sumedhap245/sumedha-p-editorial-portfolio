// ============================================================
// portfolioData.js — ALL content for the portfolio lives here.
// Components only read from this file.
// ============================================================

export const personalInfo = {
  name: "SUMEDHA P",
  brandName: "SUMEDHA P",
  role: "Python Full Stack Developer", // first word = bold, rest = light italic in the hero
  city: "Bangalore",
  phone: "+917204730245",
  email: "sumedhap245@gmail.com",
};

export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  instagram: "",
  youtube: "",
  linkedin: "https://www.linkedin.com/in/sumedha-p-a0b3a5268",
  github: "https://github.com/sumedhap245",
};

export const heroContent = {
  finalWord: "PORTFOLIO", // the word the big text scrambles into
  ctaLabel: "Contact",
};

export const aboutContent = {
  heading: "Intro",
  greeting: "Hey, I'm Sumedha.",
  paragraph:
    "I am a Biotechnology graduate who transitioned into software development while sharpening my skills through the placement training program at TAP Academy. I enjoy building clean, responsive web applications and solving problems with efficient code using Python, HTML, CSS, JavaScript, and MySQL. Enthusiastic about starting my journey as a developer.",
  highlights: ["Python", "HTML", "CSS", "MySQL", "JavaScript"],
};

export const skillRows = [
  { label: "Frontend", items: ["HTML", "CSS", "JavaScript", "Responsive Design", "DOM Manipulation", "Web Accessibility"] },
  { label: "Backend", items: ["Python", "Problem Solving", "Logic Building", "OOP Concepts", "Scripting", "Server-Side Basics"] },
  { label: "Database", items: ["MySQL", "SQL Queries", "Relational Modeling", "CRUD Operations", "Database Design", "Data Integrity"] },
  { label: "Tools", items: ["Git", "VS Code", "GitHub", "Debugging", "Version Control", "Command Line"] },
];

export const servicesContent = {
  headingLines: ["WHAT I", "CAN DO"],
  items: [
    {
      title: "FULL STACK DEVELOPMENT",
      description:
        "I build clean, responsive web applications that connect structured user interfaces with Python logic and MySQL databases.",
      capabilities: [
        "Build responsive web pages with HTML, CSS, and JavaScript",
        "Develop application logic using Python",
        "Connect and query relational databases with MySQL",
        "Keep code organized, readable, and easy to maintain",
      ],
      cta: { label: "VIEW PROJECTS", href: "#projects" },
    },
    {
      title: "FRONTEND DEVELOPMENT",
      description:
        "I craft structured, mobile-friendly interfaces focused on clarity, responsiveness, and smooth user interactions.",
      capabilities: [
        "Semantic HTML5 layouts",
        "Clean CSS styling and responsive grids",
        "Interactive features with JavaScript",
        "Cross-device layout consistency",
      ],
    },
    {
      title: "DATABASE MANAGEMENT",
      description:
        "I design and manage MySQL schemas that keep application data accurate, structured, and quick to query.",
      capabilities: [
        "Relational table design in MySQL",
        "SQL CRUD operations and joins",
        "Real-time inventory and billing updates",
        "Data consistency and validation",
      ],
    },
    {
      title: "PYTHON & PROBLEM SOLVING",
      description:
        "I use Python to write clear, efficient backend logic and automate everyday workflows like billing and stock tracking.",
      capabilities: [
        "Clean Python scripting and logic",
        "Object-oriented programming fundamentals",
        "Automated billing and data processing",
        "Structured debugging and testing",
      ],
    },
  ],
};

// Words wrapped in *asterisks* are shown as light italic serif in gray.
export const projectsContent = {
  headingMain: "Selected",
  headingAccent: "work",
  description:
    "Focused web and Python projects built with clean code, practical automation, and structured databases.",
  readMore: { label: "Read More", href: "#projects" },
  items: [
    {
      id: "project-1",
      number: "01",
      title: ["SCAN CART", "GROCERY *billing*"],
      description:
        "Automated barcode scanning grocery billing system built for real-time item billing and instant stock updates. Powered by Python, MySQL, HTML, CSS, and JavaScript to streamline checkout and inventory tracking.",
      liveUrl: "https://placeholder.live",
      githubUrl: "https://github.com/yourusername/scan-cart",
    },
    {
      id: "project-2",
      number: "02",
      title: ["ISOLATION OF", "CELLULOLYTIC *yeast*"],
      description:
        "Screened and isolated cellulolytic yeast strains from fruit waste, performing molecular characterization and in silico analysis for strain identification within a collaborative research team.",
      tech: ["Python", "Molecular Tools", "Biostatistics"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: "project-3",
      number: "03",
      title: ["ECO-FRIENDLY", "BIOPLASTIC *study*"],
      description:
        "Engineered sustainable bioplastics from Celosia argentea as an eco-friendly alternative to conventional polymers, studying extraction processes and biodegradability.",
      tech: ["Biomaterials", "Extraction Techniques", "Biodegradability Analysis"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: "project-4",
      number: "04",
      title: ["AI-DRIVEN", "MODELING *intern*"],
      description:
        "Applied machine learning and predictive models to evaluate and optimize antibiotic residue levels in soil and aquatic environments during my hands-on internship at Dextrose.",
      tech: ["Python", "Predictive Analytics", "Environmental Modeling"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ],
};

export const contactContent = {
  heading: "Get in touch",
  followLabel: "Follow me",
};

export const footerContent = {
  connectLabel: "Connect with me",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
  ],
  ctaHeading: "Let's build something",
  ctaText: "Open for developer opportunities and collaborations.",
  ctaLabel: "Get in touch",
};

// EmailJS — values come from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
