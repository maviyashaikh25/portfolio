export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  mockupType: 'lexmind' | 'agentdev' | 'repzo';
  color: string;
}

export interface Service {
  number: string;
  title: string;
  tags: string[];
  description: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  technologies: string[];
  bullets: string[];
}

export interface ResearchPaper {
  title: string;
  journal: string;
  year: string;
  description: string;
  tags: string[];
}

export const PERSONAL_INFO = {
  name: "MAVIYA SHAIKH",
  title: "AI Engineer × Full-Stack Developer",
  tagline: "I DON'T JUST BUILD APPLICATIONS. I ENGINEER INTELLIGENT DIGITAL SYSTEMS.",
  shortBio: "4th-year Computer Science student at Rizvi College (CGPA: 9.5/10) with 2 production internships and 3 deployed AI systems spanning LegalTech, fitness, and developer tooling.",
  fullBio: "Specialized in LLM systems, agentic RAG pipelines, multi-agent orchestration (LangGraph), deep learning, fine-tuning BERT/BART models, vector indexing (Pinecone, FAISS, pgVector), and scalable full-stack web applications.",
  email: "maviyaskh25@gmail.com",
  phone: "+91 9137426652",
  location: "Mumbai, India",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    leetcode: "https://leetcode.com",
  },
  cgpa: "9.5",
  college: "Rizvi College of Engineering | B.E. Computer Science (2023 – 2027)"
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "LLM & AGENTIC RAG PIPELINES",
    tags: ["LangChain", "LangGraph", "RAG Systems", "Pinecone", "pgVector"],
    description: "Architecting multi-agent orchestrations, hybrid vector search pipelines, and intent-based routing for production AI applications."
  },
  {
    number: "02",
    title: "FULL-STACK AI ENGINEERING",
    tags: ["React.js", "FastAPI", "Node.js", "WebSockets", "PostgreSQL"],
    description: "Building ultra-fast, real-time web applications with microservices, asynchronous WebSockets, and stateful database engines."
  },
  {
    number: "03",
    title: "COMPUTER VISION & REAL-TIME ML",
    tags: ["MediaPipe", "OpenCV", "PyTorch", "Transformers", "WebRTC"],
    description: "Engineering sub-second computer vision and low-latency audio/video pipelines operating at 30+ FPS."
  },
  {
    number: "04",
    title: "SYSTEM ARCHITECTURE & DEVOPS",
    tags: ["Docker", "AWS EC2", "GitHub Actions", "MLOps", "LLMOps"],
    description: "Deploying scalable containerized AI systems with CI/CD automation, model monitoring, and cloud infrastructure."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "lexmind",
    number: "01",
    title: "LexMind",
    subtitle: "AI Legal Intelligence Platform",
    description: "Production 2-stage RAG pipeline over 50,000+ Indian court judgments using InLegalBERT embeddings + Pinecone vector DB + CrossEncoder reranking, achieving Hit@5 >75% precedent retrieval across Supreme, High & District court corpora.",
    highlights: [
      "Fine-tuned BART-large on 7,000+ judgment-summary pairs (LegalSum) for abstractive legal summarization.",
      "Trained XGBoost outcome classifier (Allowed / Dismissed / Partly Allowed) with SHAP explainability.",
      "spaCy NER pipeline extracting 8 legal entity types (Judge, Statute, Section, Verdict, Petitioner, Respondent)."
    ],
    stack: ["Python", "LangChain", "InLegalBERT", "Pinecone", "BART", "XGBoost", "SHAP", "spaCy", "FastAPI", "Docker", "AWS EC2", "React"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    mockupType: "lexmind",
    color: "#2563EB"
  },
  {
    id: "agentdev",
    number: "02",
    title: "AgentDev",
    subtitle: "AI Software Engineer Simulator",
    description: "Architected a 5-agent LangGraph orchestration system with intent-based routing across specialized autonomous agents (Planner, Coder, RAG Retriever, Reviewer, File Generator) handling automated developer workflows.",
    highlights: [
      "Agentic RAG pipeline over codebase chunks indexed in pgVector store with <2s average response latency via FastAPI WebSockets.",
      "Deployed full-stack AI system automating 5+ repetitive engineering workflows.",
      "Real-time multi-agent communication visualizer and interactive code workspace."
    ],
    stack: ["LangChain", "LangGraph", "React", "FastAPI", "OpenAI API", "FAISS", "pgVector", "WebSockets", "PostgreSQL", "AWS"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    mockupType: "agentdev",
    color: "#7C3AED"
  },
  {
    id: "repzo",
    number: "03",
    title: "REPZO",
    subtitle: "Real-Time AI Gym Coach",
    description: "Real-time AI gym coaching app with pose estimation (MediaPipe + OpenCV) processing live webcam feed via WebRTC, tracking 10+ exercise types with rep counting and form correction at 30 FPS.",
    highlights: [
      "Proactive LLM voice coaching pipeline (Groq API + gTTS) delivering event-driven audio feedback with <500ms audio latency.",
      "Deployed full-stack system on Vercel + FastAPI + PostgreSQL.",
      "Eliminates live trainer requirement for standard strength exercise routines."
    ],
    stack: ["Python", "MediaPipe", "OpenCV", "Groq LLM", "gTTS", "WebRTC", "FastAPI", "React", "PostgreSQL", "Vercel"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    mockupType: "repzo",
    color: "#059669"
  }
];

export const ARCHITECTURE_NODES = [
  { id: "client", label: "CLIENT INTERFACE", type: "React / WebRTC / WebSockets", icon: "Monitor" },
  { id: "gateway", label: "API GATEWAY & ROUTER", type: "FastAPI / Nginx Reverse Proxy", icon: "Network" },
  { id: "agent", label: "LANGGRAPH AGENT ORCHESTRATOR", type: "5 Autonomous Agents / Router", icon: "Cpu" },
  { id: "rag", label: "2-STAGE RAG & RETRIEVAL", type: "InLegalBERT + CrossEncoder Rerank", icon: "Layers" },
  { id: "vector", label: "VECTOR INDEX & STORAGE", type: "Pinecone / FAISS / pgVector / Postgres", icon: "Database" },
  { id: "llm", label: "FINE-TUNED LLM & GROQ", type: "BART-large / OpenAI / Groq Llama 3", icon: "Zap" }
];

export const TECH_STACK = [
  { name: "Python", category: "Languages", icon: "python" },
  { name: "Java", category: "Languages", icon: "coffee" },
  { name: "Machine Learning", category: "AI/ML", icon: "brain" },
  { name: "Deep Learning", category: "AI/ML", icon: "brain" },
  { name: "NLP", category: "AI/ML", icon: "message-square" },
  { name: "PyTorch", category: "AI/ML", icon: "flame" },
  { name: "LangGraph", category: "Agentic AI", icon: "git-fork" },
  { name: "LangChain", category: "Agentic AI", icon: "link" },
  { name: "CrewAI", category: "Agentic AI", icon: "users" },
  { name: "n8n", category: "DevOps", icon: "workflow" },
  { name: "Langfuse", category: "AI/ML", icon: "activity" },
  { name: "FastAPI", category: "Backend", icon: "zap" },
  { name: "React.js", category: "Frontend", icon: "atom" },
  { name: "Pinecone", category: "Databases", icon: "database" },
  { name: "Redis", category: "Databases", icon: "database" },
  { name: "Docker", category: "DevOps", icon: "box" },
  { name: "AWS EC2", category: "Cloud", icon: "cloud" },
  { name: "OpenCV", category: "Vision", icon: "eye" },
  { name: "MediaPipe", category: "Vision", icon: "activity" },
  { name: "PostgreSQL", category: "Databases", icon: "server" },
  { name: "MongoDB", category: "Databases", icon: "hard-drive" },
  { name: "Transformers", category: "AI/ML", icon: "cpu" },
  { name: "Node.js", category: "Backend", icon: "terminal" },
  { name: "TypeScript", category: "Languages", icon: "code" }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Birbals Inc.",
    role: "AI Full Stack Developer Intern",
    period: "Feb 2026 – Apr 2026",
    location: "Mumbai, India",
    technologies: ["AI/ML", "FastAPI", "Google Document AI", "PostgreSQL", "React", "OpenAI API"],
    bullets: [
      "Built an AI-powered OCR document processing pipeline using Google Document AI + OpenAI API to extract structured vehicle service data from unstructured PDFs (~70% manual data entry reduction).",
      "Engineered an LLM-generated analytics layer aggregating per-vehicle cost, maintenance frequency, and service history from PostgreSQL for 500+ garage records.",
      "Integrated React field-override UI with FastAPI microservices and PostgreSQL storage in an Agile sprint environment."
    ]
  },
  {
    company: "Psyber Inc.",
    role: "Web Developer Intern",
    period: "Oct 2025 – Jan 2026",
    location: "Mumbai, India",
    technologies: ["React", "Redux Toolkit", "REST APIs", "SQL", "UI/UX"],
    bullets: [
      "Improved UI/UX across 3+ core application modules, debugged critical issues, and integrated 2 third-party APIs.",
      "Built scalable state management using Redux Toolkit and optimized SQL queries, reducing data fetch latency by ~40% across key workflows."
    ]
  }
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    title: "Smart Lock: IoT-Enabled Access Control System",
    journal: "IJRAR",
    year: "2025",
    description: "Designed multi-factor IoT authentication system; contributed to system architecture and experimental evaluation across 3 authentication modalities.",
    tags: ["IoT", "Authentication", "Security", "Hardware"]
  },
  {
    title: "IoT-Enabled UAV for Real-time Atmospheric Analysis",
    journal: "IJSREM",
    year: "2026",
    description: "Developed real-time sensor fusion pipeline and predictive ML models for atmospheric data analysis using UAV platforms across 5 sensor types.",
    tags: ["UAV", "Sensor Fusion", "Predictive ML", "IoT"]
  },
  {
    title: "Skill-Sculptor: AI-Driven Adaptive EdTech Platform",
    journal: "IJRAR (Special Mention @ HackVerse 1.0)",
    year: "2025",
    description: "Prototyped RL-based adaptive learning paths and NLP-powered assessment generation; won Special Mention at HackVerse 1.0 (EdTech domain).",
    tags: ["Reinforcement Learning", "NLP", "EdTech", "Award Winner"]
  }
];

export const STATS = [
  { value: 9.5, suffix: "", label: "CGPA (RIZVI COLLEGE)" },
  { value: 5, suffix: "+", label: "DEPLOYED AI SYSTEMS" },
  { value: 250, suffix: "+", label: "DSA PROBLEMS SOLVED" },
  { value: 2, suffix: "", label: "PRODUCTION INTERNSHIPS" }
];
