export interface ResumeKnowledge {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  college: string;
  degree: string;
  graduationYear: string;
  cgpa: string;
  dsaSolved: number;
  deployedSystems: number;
  internshipsCount: number;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
  };
  summary: string;
  skills: {
    languages: string[];
    aiMl: string[];
    agentic: string[];
    backend: string[];
    frontend: string[];
    databases: string[];
    devopsCloud: string[];
    visionAudio: string[];
  };
  projects: Array<{
    id: string;
    name: string;
    subtitle: string;
    category: string;
    description: string;
    architecture: string;
    keyMetrics: string[];
    technologies: string[];
    githubUrl: string;
    liveUrl?: string;
  }>;
  experiences: Array<{
    company: string;
    role: string;
    period: string;
    location: string;
    type: string;
    technologies: string[];
    bullets: string[];
  }>;
  researchPapers: Array<{
    title: string;
    journal: string;
    year: string;
    description: string;
    tags: string[];
  }>;
  awardsAndAchievements: string[];
}

export const RESUME_KNOWLEDGE: ResumeKnowledge = {
  name: "Maviya Shaikh",
  title: "AI Engineer × Full-Stack Developer",
  tagline: "I don't just build applications. I engineer intelligent digital systems.",
  email: "maviyaskh25@gmail.com",
  phone: "+91 9137426652",
  location: "Mumbai, Maharashtra, India",
  college: "Rizvi College of Engineering, Mumbai",
  degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
  graduationYear: "2023 – 2027 (4th Year)",
  cgpa: "9.5 / 10.0",
  dsaSolved: 180,
  deployedSystems: 3,
  internshipsCount: 2,
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    leetcode: "https://leetcode.com",
  },
  summary:
    "AI Engineer and Full-Stack Developer with an outstanding academic record (9.5 CGPA) and proven track record across 2 production internships and 3 deployed AI systems. Specialized in multi-agent orchestration (LangGraph), Agentic RAG pipelines, fine-tuned transformer models (BART, BERT), vector databases (Pinecone, pgVector, FAISS), and high-performance full-stack architectures (FastAPI, React, WebSockets, WebRTC).",
  skills: {
    languages: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "HTML5/CSS3"],
    aiMl: [
      "PyTorch",
      "Transformers (Hugging Face)",
      "BART-large Fine-Tuning",
      "InLegalBERT",
      "XGBoost",
      "SHAP Explainability",
      "spaCy NER",
      "Scikit-Learn",
      "Deep Learning",
    ],
    agentic: [
      "LangGraph (Multi-Agent Orchestration)",
      "LangChain",
      "Agentic RAG",
      "Autonomous Intent Routing",
      "Tool Calling / Function Calling",
      "LlamaIndex",
    ],
    backend: [
      "FastAPI (Python)",
      "Node.js",
      "Express.js",
      "WebSockets (Real-Time)",
      "RESTful APIs",
      "Microservices Architecture",
      "Google Document AI",
    ],
    frontend: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js / React Three Fiber",
      "Redux Toolkit",
      "HTML5 Canvas",
      "WebRTC",
    ],
    databases: [
      "Pinecone (Vector DB)",
      "pgVector (PostgreSQL Vector Store)",
      "FAISS (Vector Indexing)",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQL",
    ],
    devopsCloud: [
      "Docker & Containerization",
      "AWS EC2",
      "GitHub Actions (CI/CD)",
      "Vercel",
      "Nginx Reverse Proxy",
      "Linux / Bash",
      "MLOps / LLMOps",
    ],
    visionAudio: [
      "OpenCV",
      "MediaPipe (Pose Estimation & Tracking)",
      "WebRTC Live Video Streams",
      "gTTS / Voice Synthesis",
      "Groq Ultra-Low Latency Inference",
    ],
  },
  projects: [
    {
      id: "lexmind",
      name: "LexMind",
      subtitle: "AI Legal Intelligence Platform",
      category: "LegalTech AI / Agentic RAG",
      description:
        "Production 2-stage RAG pipeline over 50,000+ Indian court judgments using InLegalBERT embeddings + Pinecone vector DB + CrossEncoder reranking, achieving Hit@5 >75% precedent retrieval across Supreme, High & District court corpora.",
      architecture:
        "2-Stage Retrieval (InLegalBERT vector search + CrossEncoder reranker) -> Fine-tuned BART-large abstractive summarizer on LegalSum dataset -> XGBoost judgment outcome classifier with SHAP explainability -> spaCy 8-class legal entity extractor (Judge, Statute, Section, Verdict, Petitioner, Respondent) -> FastAPI backend containerized on AWS EC2.",
      keyMetrics: [
        "Hit@5 Precedent Retrieval > 75% across 50,000+ Indian judgments",
        "Fine-tuned BART-large on 7,000+ judgment-summary pairs (LegalSum)",
        "8-class legal entity NER extraction pipeline",
        "Explainable ML predictions powered by SHAP values",
      ],
      technologies: [
        "Python",
        "LangChain",
        "InLegalBERT",
        "Pinecone",
        "BART-large",
        "XGBoost",
        "SHAP",
        "spaCy",
        "FastAPI",
        "Docker",
        "AWS EC2",
        "React.js",
      ],
      githubUrl: "https://github.com",
    },
    {
      id: "agentdev",
      name: "AgentDev",
      subtitle: "AI Software Engineer Simulator",
      category: "Autonomous Multi-Agent AI",
      description:
        "Architected a 5-agent LangGraph orchestration system with intent-based routing across specialized autonomous agents (Planner, Coder, RAG Retriever, Reviewer, File Generator) handling automated developer workflows.",
      architecture:
        "LangGraph StateGraph router -> 5 specialized agents (Planner for task decomposition, Coder for AST-aware code writing, RAG Retriever querying pgVector codebase index, Reviewer for syntax/lint validation, File Generator for atomic commits) -> Real-time bidirectional WebSockets via FastAPI -> Interactive visual workspace in React.",
      keyMetrics: [
        "< 2.0s average response latency across multi-agent turns via WebSockets",
        "pgVector codebase semantic search and hierarchical indexing",
        "Automated 5+ complex end-to-end software development workflows",
        "Real-time visual agent thought stream & execution graphs",
      ],
      technologies: [
        "LangGraph",
        "LangChain",
        "pgVector",
        "FAISS",
        "OpenAI API",
        "FastAPI",
        "WebSockets",
        "PostgreSQL",
        "React.js",
        "AWS",
      ],
      githubUrl: "https://github.com",
    },
    {
      id: "repzo",
      name: "REPZO",
      subtitle: "Real-Time AI Gym Coach",
      category: "Computer Vision & Edge AI",
      description:
        "Real-time AI gym coaching application with pose estimation (MediaPipe + OpenCV) processing live webcam feed via WebRTC, tracking 10+ exercise types with rep counting and biomechanical form correction at 30 FPS.",
      architecture:
        "Client WebRTC webcam stream -> MediaPipe 33-landmark pose estimation -> Biomechanical joint angle calculation & rule engine at 30 FPS -> Event-driven Groq LLM voice coaching trigger -> gTTS audio feedback pipeline with <500ms latency -> PostgreSQL user session & PR tracking.",
      keyMetrics: [
        "Consistent 30+ FPS real-time pose tracking & joint angle calculations",
        "10+ gym exercise classifications with precision rep counters",
        "< 500ms audio latency for proactive voice form coaching",
        "Eliminates the requirement for in-person personal trainer observation",
      ],
      technologies: [
        "MediaPipe",
        "OpenCV",
        "WebRTC",
        "Groq LLM",
        "gTTS",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "React.js",
        "Vercel",
      ],
      githubUrl: "https://github.com",
    },
  ],
  experiences: [
    {
      company: "Birbals Inc.",
      role: "AI Full Stack Developer Intern",
      period: "Feb 2026 – Apr 2026",
      location: "Mumbai, India",
      type: "Production Internship",
      technologies: [
        "AI/ML",
        "FastAPI",
        "Google Document AI",
        "PostgreSQL",
        "React",
        "OpenAI API",
      ],
      bullets: [
        "Built an AI-powered OCR document processing pipeline using Google Document AI + OpenAI API to extract structured vehicle service data from unstructured PDFs (~70% manual data entry reduction).",
        "Engineered an LLM-generated analytics layer aggregating per-vehicle cost, maintenance frequency, and service history from PostgreSQL for 500+ garage records.",
        "Integrated React field-override UI with FastAPI microservices and PostgreSQL storage in an Agile sprint environment.",
      ],
    },
    {
      company: "Psyber Inc.",
      role: "Web Developer Intern",
      period: "Oct 2025 – Jan 2026",
      location: "Mumbai, India",
      type: "Internship",
      technologies: ["React", "Redux Toolkit", "REST APIs", "SQL", "UI/UX Optimization"],
      bullets: [
        "Improved UI/UX across 3+ core application modules, debugged critical production issues, and integrated 2 third-party APIs.",
        "Built scalable state management using Redux Toolkit and optimized SQL queries, reducing data fetch latency by ~40% across key workflows.",
      ],
    },
  ],
  researchPapers: [
    {
      title: "Smart Lock: IoT-Enabled Access Control System",
      journal: "IJRAR (International Journal of Research and Analytical Reviews)",
      year: "2025",
      description:
        "Designed multi-factor IoT authentication system; contributed to system architecture and experimental evaluation across 3 authentication modalities.",
      tags: ["IoT", "Authentication", "Security", "Hardware"],
    },
    {
      title: "IoT-Enabled UAV for Real-time Atmospheric Analysis",
      journal: "IJSREM (International Journal of Scientific Research in Engineering and Management)",
      year: "2026",
      description:
        "Developed real-time sensor fusion pipeline and predictive ML models for atmospheric data analysis using UAV platforms across 5 sensor types.",
      tags: ["UAV", "Sensor Fusion", "Predictive ML", "IoT"],
    },
    {
      title: "Skill-Sculptor: AI-Driven Adaptive EdTech Platform",
      journal: "IJRAR (Special Mention Award @ HackVerse 1.0)",
      year: "2025",
      description:
        "Prototyped RL-based adaptive learning paths and NLP-powered assessment generation; won Special Mention at HackVerse 1.0 (EdTech domain).",
      tags: ["Reinforcement Learning", "NLP", "EdTech", "Hackathon Award Winner"],
    },
  ],
  awardsAndAchievements: [
    "Special Mention Award @ HackVerse 1.0 (EdTech Track for Skill-Sculptor platform)",
    "Top Academic Ranker with 9.5 / 10 CGPA at Rizvi College of Engineering (B.E. Computer Science)",
    "180+ Data Structures & Algorithms (DSA) problems solved on LeetCode / competitive platforms",
    "Author of 3 published research papers in international journals (IJRAR, IJSREM)",
    "Architected and deployed 3 complete production-grade AI systems (LegalTech RAG, LangGraph Simulator, Real-Time Vision Coach)",
  ],
};
