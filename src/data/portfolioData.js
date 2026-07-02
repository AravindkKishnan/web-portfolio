export const portfolioData = {
  personalInfo: {
    name: "Aravind krishnan",
    role: "Full-Stack Developer",
    typedRoles: [
      "Full-Stack Software Engineer",
      "JAVA DEVELOPER",
    ],
    location: "Chennai",
    bio: "Passionate software engineer with 6+ years of experience crafting high-performance web applications, scalable cloud microservices, and elegant user interfaces. Dedicated to clean code, performance optimization, and intuitive user experiences.",
    email: "aravind04krishnan@gmail.com",
    phone: "8754315361",
    github: "https://github.com/AravindkKishnan",
    linkedin: "https://www.linkedin.com/in/r-aravind-krishnan-19317a225/",
    twitter: "https://twitter.com",
    resumeUrl: "#",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600"
  },
  stats: [
    { label: "Years Experience", value: "6+" },
    { label: "Projects Completed", value: "40+" },
    { label: "Open Source Contributions", value: "150+" },
    { label: "Client Satisfaction", value: "99%" }
  ],
  skills: {
    frontend: [
       { name: "JAVA+ SPRINGBOOT  DEVELOPER ", level: 88, icon: "bi-box" },
      { name: "React", level: 95, icon: "bi-react" },
      { name: "JavaScript", level: 92, icon: "bi-filetype-js" },
      { name: "HTML5 / CSS3", level: 95, icon: "bi-filetype-html" },
      { name: "Bootstrap 5 / Tailwind", level: 90, icon: "bi-bootstrap" }
     
    ],
    // backend: [
    //   { name: "Node.js / Express", level: 90, icon: "bi-server" },
    //   { name: "Python / Django / FastApi", level: 82, icon: "bi-filetype-py" },
    //   { name: "RESTful APIs & GraphQL", level: 92, icon: "bi-diagram-3" },
    //   { name: "PostgreSQL / MongoDB", level: 85, icon: "bi-database" },
    //   { name: "Redis Caching", level: 80, icon: "bi-lightning-charge" }
    // ],
    // devops: [
    //   { name: "Docker & Kubernetes", level: 80, icon: "bi-box-seam" },
    //   { name: "AWS / Google Cloud", level: 85, icon: "bi-cloud-check" },
    //   { name: "CI/CD (GitHub Actions)", level: 88, icon: "bi-git" },
    //   { name: "Git / Version Control", level: 95, icon: "bi-code-branch" },
    //   { name: "Jest / Cypress / Testing", level: 84, icon: "bi-check2-square" }
    // ]
  },
  projects: [
    {
      id: "cloud-pulse",
      title: "LOG TRACKER",
      category: "Full Stack",
      shortDesc: "Real-time server health and cloud infrastructure monitoring platform with customizable telemetry widgets.",
      fullDesc: "CloudPulse provides DevOps teams with real-time insights into cloud microservice architectures. Built with React and Node.js WebSocket pipelines, it handles over 50,000 live metrics per second with sub-100ms updates.",
      tags: ["React", "Bootstrap", "Node.js", "WebSockets", "Chart.js"],
      image: "C:\Users\aravi\Documents\projects\portfolio-new\src\assets\Copilot_20260630_134338.png",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true
    }
    // },
    // {
    //   id: "nexus-commerce",
    //   title: "Nexus E-Commerce Platform",
    //   category: "Full Stack",
    //   shortDesc: "Next-gen e-commerce storefront with seamless checkout, multi-currency support, and instant dynamic search.",
    //   fullDesc: "A high-conversion digital marketplace designed for modern direct-to-consumer brands. Features fluid page transitions, Stripe payment integration, real-time inventory synchronization, and custom glassmorphism UI.",
    //   tags: ["React", "JavaScript", "Bootstrap", "Stripe API", "MongoDB"],
    //   image: "https://images.unsplash.com/photo-1556742049-0a670fc8077a?auto=format&fit=crop&q=80&w=800",
    //   liveUrl: "https://example.com",
    //   githubUrl: "https://github.com",
    //   featured: true
    // },
    // {
    //   id: "task-flow",
    //   title: "TaskFlow AI Productivity Suite",
    //   category: "Web Apps",
    //   shortDesc: "Kanban task manager integrated with AI summary assistant to streamline sprint planning and backlog management.",
    //   fullDesc: "TaskFlow simplifies project management for distributed teams. Includes Drag-and-Drop Kanban boards, automated AI task summarization, integrated timer logs, and dark/light mode customization.",
    //   tags: ["React", "Bootstrap 5", "OpenAI API", "Localforage"],
    //   image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800",
    //   liveUrl: "https://example.com",
    //   githubUrl: "https://github.com",
    //   featured: true
    // },
    // {
    //   id: "crypto-vault",
    //   title: "CryptoVault Tracker & Portfolio",
    //   category: "Web Apps",
    //   shortDesc: "Live cryptocurrency pricing tracker with portfolio performance analytics and automated alerts.",
    //   fullDesc: "CryptoVault aggregates live data from major crypto exchanges. Users can build simulated portfolios, analyze historical price charts, set custom price alerts, and compute profit/loss dynamics.",
    //   tags: ["React", "JavaScript", "CoinGecko API", "Bootstrap"],
    //   image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=800",
    //   liveUrl: "https://example.com",
    //   githubUrl: "https://github.com",
    //   featured: false
    // },
    // {
    //   id: "dev-hub",
    //   title: "DevHub Community Forum",
    //   category: "Full Stack",
    //   shortDesc: "Developer discussion platform with markdown code snippet sharing and reputation badges.",
    //   fullDesc: "A community platform built specifically for software developers to collaborate, share code snippets, solve technical bugs, and gain community reputation through voted answers.",
    //   tags: ["React", "Express", "PostgreSQL", "Bootstrap Icons"],
    //   image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    //   liveUrl: "https://example.com",
    //   githubUrl: "https://github.com",
    //   featured: false
    // }
  ],
  experience: [
    {
      role: "Lead Full-Stack Software Engineer",
      company: "Apex Innovations Inc.",
      period: "2023 - Present",
      location: "San Francisco, CA",
      description: "Architecting enterprise SaaS solutions, mentoring junior engineers, and leading frontend architecture migration to React 18 & modern design systems.",
      highlights: [
        "Boosted application load speeds by 42% through code-splitting and asset optimization.",
        "Engineered micro-frontend modules served to 200k+ active daily users."
      ]
    },
    {
      role: "Senior Frontend Engineer",
      company: "Vanguard Tech Solutions",
      period: "2021 - 2023",
      location: "San Jose, CA",
      description: "Built interactive web dashboards and component libraries utilizing React, Bootstrap, and Redux Toolkit.",
      highlights: [
        "Developed custom design system components standardizing UI across 5 core company products.",
        "Integrated comprehensive unit and e2e testing, increasing code coverage to 90%."
      ]
    },
    {
      role: "Web Developer",
      company: "PixelCraft Digital Agency",
      period: "2019 - 2021",
      location: "Oakland, CA",
      description: "Delivered custom client websites, web portals, and e-commerce web applications with responsive mobile-first UI.",
      highlights: [
        "Created over 25 client websites on tight deadlines with 100% satisfaction rates.",
        "Implemented accessibility (WCAG 2.1 AA) compliance across all client deliverables."
      ]
    }
  ],
  education: [
    {
      degree: "B.E. in Mechanical Engineer",
      institution: "Government College of Engineering ,Bodi",
      period: "2020 - 2024",
      details: "Graduated with Honors. Specialization in Software Engineering and Data Structures."
    }
  ]
};
