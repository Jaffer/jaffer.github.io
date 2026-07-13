import { ExperienceItem, ProjectItem, SkillGroup, Profile } from "./types";

export const profileData: Profile = {
  name: "Mohammad Jaffer Vasim Baig",
  titles: ["Data Science & AI Developer", "Python", "FastAPI", "Full Stack", "LangGraph"],
  tagline: "AI & Data Science Visionary | Full Stack Engineer",
  summary: "Computer Science graduate (B.Tech, 2025) with proven experience at the intersection of Data Science and AI-powered full-stack development. Built and deployed production-grade intelligent tools — from fraud-detection dashboards at ProSkillMaster to AI-integrated CRM tools at EngageBay. Independently designed and shipped CrickAIt, a fully deployed AI cricket assistant (FastAPI · LangGraph · Redis · Google OAuth · Vercel + Render). 80+ GitHub commits, PR-based workflows, active open-source contributor.",
  email: "mohammadvasimbaig118@gmail.com",
  location: "Hyderabad, India",
  githubUrl: "https://github.com/Jaffer",
  linkedinUrl: "https://linkedin.com/in/mohammad-vasim-baig-798456246",
  featuredProjectUrl: "https://crickait.vercel.app"
};

export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "AI-Powered Full Stack Developer Intern",
    company: "EngageBay CRM",
    duration: "April 2026 – Present",
    location: "Hyderabad, Telangana",
    bulletPoints: [
      "Developed a CRM ROI Calculator — AI analyses investment data and generates ROI insights and recommendations.",
      "Built a Lead Response Time Calculator with AI-powered follow-up strategy suggestions to boost conversion rates.",
      "Created a Cold Email Analyzer delivering AI-driven improvements to increase outreach reply rates.",
      "Full-stack development (frontend + backend) across both GitHub repos with 80+ commits and PR-based code reviews.",
      "Shipped production-ready tools using Cursor, VS Code, and Google AI tools on Windows and Ubuntu Linux."
    ],
    techStack: ["Python", "FastAPI", "Google AI Tools", "React", "Ubuntu Linux", "Git & GitHub"],
    featured: true
  },
  {
    id: "exp-2",
    role: "Data Science Intern",
    company: "ProSkillMaster Pvt. Ltd.",
    duration: "June 2025 – March 2026",
    location: "Hyderabad, Telangana",
    bulletPoints: [
      "Performed Exploratory Data Analysis (EDA) using Python, Pandas, NumPy on large-scale financial datasets.",
      "Built rule-based datasets for banking compliance including fraud detection, transaction monitoring, and audit trails.",
      "Developed interactive dashboards using Streamlit and Plotly for real-time risk monitoring and executive reporting.",
      "Applied data cleaning, feature engineering, and preprocessing for production-ready analytics."
    ],
    techStack: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly", "EDA", "Machine Learning"]
  },
  {
    id: "exp-3",
    role: "Java Backend Developer Intern",
    company: "Coincent.ai",
    duration: "June 2024 – July 2024",
    location: "India",
    bulletPoints: [
      "Built a CRUD-based Employee Management System web app with full record management.",
      "Implemented MVC architecture using Spring MVC + Thymeleaf for server-side rendering.",
      "Used Spring Data JPA for efficient, scalable database operations."
    ],
    techStack: ["Java", "Spring MVC", "Thymeleaf", "Spring Data JPA", "SQL"]
  }
];

export const projects: ProjectItem[] = [
  {
    id: "proj-1",
    title: "CrickAIt",
    tagline: "Featured Project · Full Stack · Live",
    description: "Production-grade AI cricket assistant with live scores, real-time news, and conversational AI. Decoupled split-hosting architecture: static frontend on Vercel, Python FastAPI + LangGraph backend on Render.",
    longDescription: "Features Google OAuth (JWT), Redis-based 3-tier rate limiting (Guest / Free / Pro), XSS protection via DOMPurify, real-time data from CricAPI, and Groq Llama 3 for LLM inference. Migrated from fragile BeautifulSoup scraper to official CricAPI after Cloudflare anti-bot blocking in production.",
    roleType: "Personal Project · Full Stack · Live Deployment",
    liveUrl: "https://crickait.vercel.app",
    githubUrl: "https://github.com/Jaffer",
    techStack: ["Python", "FastAPI", "LangGraph", "Groq Llama 3", "Redis", "SQLite", "Google OAuth", "DOMPurify", "CricAPI", "DuckDuckGo API", "Vercel", "Render"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuYUfDre2pVjUqed4gL-lY1lOLxxDM-FyqvpAnR35WwAVroSvzVS0I3jzaJRp842BuXPrEjh0Hq1sXc4DTBAFQ94ZOmfdxq-lRkgM8kJb5DoJJyA7J2TULz1RJOytL7KkBoVYzV_bwIGC58Tn-RnqYbHF9zs0MGI2rYmz_IuHyqNL_tiusQiwo6aoBDt7HhVUj9H8fTpVzv6DpgkkdddEMiIgohr65tow6IEn74s4NG9MgZL7DstckEXtnX-dKsqAXwFRr6v3dAK0",
    isFeatured: true
  },
  {
    id: "proj-2",
    title: "CRM ROI Calculator",
    tagline: "EngageBay CRM · AI-Integrated",
    description: "AI analyses CRM investment data and generates real-time ROI insights and optimisation recommendations. Full-stack, built with AI-first development tools.",
    roleType: "Professional Feature",
    techStack: ["Python", "FastAPI", "Google AI Tools", "React", "Data Visualization"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuALG-QHCAOr_kuWcJZFsrkauF6ekblKPV6gjoj0YSM0DzuWFverz9QvqcdyNx9q5BWuBtiG6ev_A2PEsfhtGiZgE_3mTo3_7BXeuFNS3o4FGHq0SST_zTkMIZwSyXCTXbuxWKuzb1A7Zz-oQo-dB1_llxoMv4LgTiTcqUAA1sh6YD39P1LQz987DWejN4dUIJaxdJe_G0jWyYcvYSI98CJjTHKfz-4_HiX5VkDtyUsq6mkJ3yfpTc97dU4Sk0yw77R7QKNEY8vbKxA"
  },
  {
    id: "proj-3",
    title: "Lead Response Time Calculator",
    tagline: "EngageBay CRM · AI-Integrated",
    description: "Calculates lead response metrics and uses AI to suggest optimal follow-up strategies to improve conversion rates.",
    roleType: "Professional Feature",
    techStack: ["Python", "FastAPI", "Google AI Tools", "CRM Strategy"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtx9wG_QVJTmkzlsOGVTpI14VCuvlBMI7lNIFUaFznQNmR_C8pbf9zXo-SpGnHGG_bPdmVcwm9FmdYQMcFmPtGbv5IyybDIMp0QgQCRp7fsmvjtpxOfMORYRhV32Xe3C3v8i8BhSzY7vArocMRY-wQOwU-m6yKU0x-Z0_5TB3wul4Yz3GeWhdS_8ukPcmumbY1-Qyzc-VWBjjscCrHiib829zlb-zcwgrcq-fm93MCVvdfotSYX3un1RakPqfjcdxwkR8ER5cagHM"
  },
  {
    id: "proj-4",
    title: "Cold Email Analyzer",
    tagline: "EngageBay CRM · AI-Integrated",
    description: "Evaluates cold email content and delivers AI-driven suggestions to boost outreach reply rates.",
    roleType: "Professional Feature",
    techStack: ["Python", "FastAPI", "Google AI Tools", "Natural Language Processing"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuALG-QHCAOr_kuWcJZFsrkauF6ekblKPV6gjoj0YSM0DzuWFverz9QvqcdyNx9q5BWuBtiG6ev_A2PEsfhtGiZgE_3mTo3_7BXeuFNS3o4FGHq0SST_zTkMIZwSyXCTXbuxWKuzb1A7Zz-oQo-dB1_llxoMv4LgTiTcqUAA1sh6YD39P1LQz987DWejN4dUIJaxdJe_G0jWyYcvYSI98CJjTHKfz-4_HiX5VkDtyUsq6mkJ3yfpTc97dU4Sk0yw77R7QKNEY8vbKxA"
  },
  {
    id: "proj-5",
    title: "Mail-writer",
    tagline: "Personal Project · AI Generator",
    description: "AI-powered email generation tool that takes a user description and produces professional, context-aware email drafts.",
    roleType: "Personal Project · Python",
    techStack: ["Python", "Groq Llama 3", "CLI", "NLP"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtx9wG_QVJTmkzlsOGVTpI14VCuvlBMI7lNIFUaFznQNmR_C8pbf9zXo-SpGnHGG_bPdmVcwm9FmdYQMcFmPtGbv5IyybDIMp0QgQCRp7fsmvjtpxOfMORYRhV32Xe3C3v8i8BhSzY7vArocMRY-wQOwU-m6yKU0x-Z0_5TB3wul4Yz3GeWhdS_8ukPcmumbY1-Qyzc-VWBjjscCrHiib829zlb-zcwgrcq-fm93MCVvdfotSYX3un1RakPqfjcdxwkR8ER5cagHM"
  }
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "Java", "SQL", "HTML / CSS", "JavaScript"]
  },
  {
    category: "Data Science",
    skills: ["Pandas", "NumPy", "EDA", "Data Analysis", "Machine Learning", "Feature Engineering"]
  },
  {
    category: "Visualisation",
    skills: ["Streamlit", "Plotly", "Power BI", "Tableau", "Microsoft Excel"]
  },
  {
    category: "Backend",
    skills: ["FastAPI", "LangGraph", "Redis", "SQLite", "REST APIs", "Spring MVC", "Spring Data JPA"]
  },
  {
    category: "Frontend",
    skills: ["HTML5", "CSS3", "Vanilla JS", "Thymeleaf", "DOMPurify"]
  },
  {
    category: "AI & Dev Tools",
    skills: ["Cursor", "VS Code", "Google AI Tools", "Groq Llama 3", "LangGraph Agents", "Git & GitHub"]
  },
  {
    category: "Deployment & Security",
    skills: ["Vercel", "Render", "Ubuntu Linux", "Windows", "CI/CD Pipelines", "Google OAuth (JWT)", "XSS Mitigation", "Redis Rate Limiting", "DOMPurify"]
  }
];

export const education = {
  degree: "Bachelor of Technology — Computer Science & Engineering",
  institution: "Priyadarshini Institute of Technology & Science",
  duration: "2021 – 2025",
  location: "Hyderabad, Telangana"
};
