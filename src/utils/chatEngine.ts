import { RESUME_KNOWLEDGE } from '../data/resumeKnowledgeBase';

export interface ChatResponse {
  text: string;
  badge?: string;
  suggestions: string[];
}

export const INITIAL_SUGGESTIONS = [
  "⚡ What are Maviya's top AI projects?",
  "🧠 Tell me about the LexMind RAG pipeline",
  "💼 What internships has Maviya completed?",
  "🛠️ What is Maviya's core tech stack?",
  "🎓 What is Maviya's CGPA and education?",
  "📬 How can I contact or hire Maviya?",
];

export function generateChatResponse(userQuery: string): ChatResponse {
  const query = userQuery.toLowerCase().trim();

  // Helper for checking keywords
  const containsAny = (...keywords: string[]) =>
    keywords.some((kw) => query.includes(kw));

  // 1. GREETINGS & INTRODUCTIONS
  if (
    containsAny("hello", "hi", "hey", "hola", "greetings", "good morning", "good evening", "who are you", "what can you do")
  ) {
    return {
      badge: "AI Resume Assistant",
      text: `Hello! 👋 I am **Maviya's AI Resume Assistant**.\n\nI can answer any question about Maviya's engineering background, projects, technical skills, production internships, research publications, and availability.\n\n**Quick Overview:**\n• 🎓 **Education:** 4th-Year Computer Science @ Rizvi College (CGPA: **9.5/10**)\n• 🧠 **Specialization:** Multi-Agent Orchestration (LangGraph), Agentic RAG, Full-Stack AI\n• 🚀 **Track Record:** 3 deployed production AI systems & 2 software engineering internships\n\nWhat would you like to explore?`,
      suggestions: [
        "What AI projects has Maviya built?",
        "Tell me about the LexMind RAG system",
        "What are his core technical skills?",
        "What internships has he completed?",
      ],
    };
  }

  // 2. CONTACT, HIRING & LOCATION
  if (
    containsAny("contact", "hire", "email", "phone", "reach", "call", "location", "address", "interview", "available", "linkedin", "github", "social")
  ) {
    return {
      badge: "Direct Contact & Availability",
      text: `### 📬 Get In Touch With Maviya\n\nMaviya is open to AI Engineering, Full-Stack, and Machine Learning opportunities!\n\n• **Email:** [${RESUME_KNOWLEDGE.email}](mailto:${RESUME_KNOWLEDGE.email})\n• **Phone:** [${RESUME_KNOWLEDGE.phone}](tel:${RESUME_KNOWLEDGE.phone.replace(/\s+/g, '')})\n• **Location:** ${RESUME_KNOWLEDGE.location}\n• **GitHub:** [github.com](${RESUME_KNOWLEDGE.socials.github})\n• **LinkedIn:** [linkedin.com](${RESUME_KNOWLEDGE.socials.linkedin})\n• **LeetCode:** [leetcode.com](${RESUME_KNOWLEDGE.socials.leetcode})\n\nFeel free to send an email or connect on LinkedIn to schedule an interview or discuss a project!`,
      suggestions: [
        "What are his key engineering strengths?",
        "Tell me about his AI projects",
        "What is his academic background?",
      ],
    };
  }

  // 3. LEXMIND PROJECT
  if (
    containsAny("lexmind", "legal", "court", "judgment", "inlegalbert", "bart", "xgboost", "legaltech", "precedent")
  ) {
    const p = RESUME_KNOWLEDGE.projects.find((item) => item.id === "lexmind")!;
    return {
      badge: "Project: LexMind RAG",
      text: `### ⚖️ **LexMind** — ${p.subtitle}\n\n${p.description}\n\n**Key Engineering Highlights:**\n• **2-Stage Retrieval:** InLegalBERT dense vector indexing in Pinecone paired with CrossEncoder reranking (**Hit@5 > 75%** over 50,000+ judgments).\n• **Abstractive Legal Summaries:** Fine-tuned \`BART-large\` on 7,000+ judgment-summary pairs (LegalSum).\n• **Explainable ML Classification:** XGBoost verdict classifier (Allowed / Dismissed / Partly Allowed) with SHAP attribution.\n• **Named Entity Extraction:** 8-class legal entity extractor via custom spaCy pipeline.\n\n**Tech Stack:** \`${p.technologies.join(" • ")}\``,
      suggestions: [
        "Tell me about AgentDev multi-agent system",
        "Tell me about REPZO gym coach",
        "What are Maviya's vector DB skills?",
      ],
    };
  }

  // 4. AGENTDEV PROJECT
  if (
    containsAny("agentdev", "agent", "langgraph", "autonomous", "developer simulator", "multi-agent", "coder", "reviewer")
  ) {
    const p = RESUME_KNOWLEDGE.projects.find((item) => item.id === "agentdev")!;
    return {
      badge: "Project: AgentDev LangGraph",
      text: `### 🤖 **AgentDev** — ${p.subtitle}\n\n${p.description}\n\n**Architectural Highlights:**\n• **5-Agent LangGraph Orchestration:** Coordinated stateful flow between **Planner** (task decomposition), **Coder** (code generation), **RAG Retriever** (codebase search), **Reviewer** (linter & security), and **File Generator** (atomic file output).\n• **Ultra-Fast Code RAG:** Hierarchical codebase embeddings stored in \`pgVector\` with **< 2.0s average latency** over FastAPI WebSockets.\n• **Interactive Visualizer:** Real-time multi-agent execution visualizer built in React.\n\n**Tech Stack:** \`${p.technologies.join(" • ")}\``,
      suggestions: [
        "Tell me about LexMind Legal AI",
        "Tell me about REPZO AI Gym Coach",
        "What are Maviya's agentic AI skills?",
      ],
    };
  }

  // 5. REPZO PROJECT
  if (
    containsAny("repzo", "gym", "coach", "fitness", "mediapipe", "opencv", "pose", "workout", "vision", "webrtc", "groq")
  ) {
    const p = RESUME_KNOWLEDGE.projects.find((item) => item.id === "repzo")!;
    return {
      badge: "Project: REPZO Real-Time Vision",
      text: `### 🏋️‍♂️ **REPZO** — ${p.subtitle}\n\n${p.description}\n\n**Key Engineering Highlights:**\n• **Real-Time Edge Computer Vision:** MediaPipe 33-landmark pose estimation + OpenCV joint angle math executing at **30+ FPS** over WebRTC webcam feeds.\n• **10+ Exercise Form Classifiers:** Biomechanical rep counters & posture validation rules for squats, push-ups, curls, and more.\n• **Sub-500ms Audio Coaching:** Event-driven Groq LLM voice coaching pipeline generating immediate gTTS audio cues.\n\n**Tech Stack:** \`${p.technologies.join(" • ")}\``,
      suggestions: [
        "Tell me about LexMind Legal AI",
        "Tell me about AgentDev Multi-Agent",
        "What are Maviya's computer vision skills?",
      ],
    };
  }

  // 6. ALL PROJECTS
  if (
    containsAny("project", "projects", "built", "portfolio", "application", "apps", "systems", "creations")
  ) {
    return {
      badge: "Production AI Projects",
      text: `### 🚀 Deployed AI Systems by Maviya\n\nMaviya has engineered and deployed **3 major production-grade AI systems**:\n\n1. **⚖️ LexMind (AI Legal Intelligence Platform)**\n   • 2-stage RAG across 50,000+ judgments (InLegalBERT + Pinecone + CrossEncoder, Hit@5 >75%).\n   • Fine-tuned BART-large summarizer & XGBoost verdict classifier with SHAP.\n\n2. **🤖 AgentDev (Autonomous Software Engineer Simulator)**\n   • 5-agent LangGraph orchestration with intent-based routing.\n   • Agentic RAG over codebase indexed in \`pgVector\` (<2s latency via WebSockets).\n\n3. **🏋️ REPZO (Real-Time AI Gym Coach)**\n   • 30 FPS MediaPipe pose tracking & biomechanical form correction.\n   • Proactive Groq LLM voice coaching (<500ms audio latency).\n\nWhich project would you like to explore deeper?`,
      suggestions: [
        "Tell me about LexMind Legal AI",
        "Tell me about AgentDev LangGraph",
        "Tell me about REPZO AI Gym Coach",
      ],
    };
  }

  // 7. BIRBALS INTERNSHIP
  if (
    containsAny("birbals", "document ai", "ocr", "garage", "vehicle", "first internship")
  ) {
    const exp = RESUME_KNOWLEDGE.experiences.find((e) => e.company.includes("Birbals"))!;
    return {
      badge: "Internship: Birbals Inc.",
      text: `### 🏢 **${exp.company}** — ${exp.role}\n**Period:** ${exp.period} | **Location:** ${exp.location}\n\n**Key Contributions & Impact:**\n• **Intelligent Document OCR Pipeline:** Built an end-to-end OCR processing pipeline using **Google Document AI + OpenAI API** to extract structured service records from unstructured vehicle PDFs, **reducing manual entry by ~70%**.\n• **LLM Analytics Engine:** Engineered aggregated analytics for 500+ garage records, computing per-vehicle cost trajectories, maintenance frequency, and failure flags in PostgreSQL.\n• **Full-Stack Integration:** Connected React interactive field-override interfaces with FastAPI microservices in an Agile environment.\n\n**Tech Used:** \`${exp.technologies.join(" • ")}\``,
      suggestions: [
        "Tell me about Psyber Inc internship",
        "What are Maviya's backend skills?",
        "What AI projects has he built?",
      ],
    };
  }

  // 8. PSYBER INTERNSHIP
  if (
    containsAny("psyber", "redux", "web developer intern", "frontend intern", "second internship")
  ) {
    const exp = RESUME_KNOWLEDGE.experiences.find((e) => e.company.includes("Psyber"))!;
    return {
      badge: "Internship: Psyber Inc.",
      text: `### 🏢 **${exp.company}** — ${exp.role}\n**Period:** ${exp.period} | **Location:** ${exp.location}\n\n**Key Contributions & Impact:**\n• **Performance Optimization:** Redesigned state management architecture with **Redux Toolkit** and optimized SQL queries, cutting data fetch latency by **~40%** across core user workflows.\n• **UI/UX & Bug Resolution:** Upgraded UI/UX across 3+ core application modules and integrated 2 external REST APIs for synchronized data flows.\n\n**Tech Used:** \`${exp.technologies.join(" • ")}\``,
      suggestions: [
        "Tell me about Birbals Inc internship",
        "What are his full-stack skills?",
        "How can I contact Maviya?",
      ],
    };
  }

  // 9. ALL INTERNSHIPS / EXPERIENCE
  if (
    containsAny("experience", "internship", "internships", "work", "job", "career", "companies")
  ) {
    return {
      badge: "Production Experience",
      text: `### 💼 Work Experience & Production Internships\n\nMaviya has completed **2 production engineering internships**:\n\n1. **🏢 Birbals Inc. — AI Full Stack Developer Intern** *(Feb 2026 – Apr 2026)*\n   • Automated OCR invoice ingestion with Google Document AI + OpenAI API (~70% manual reduction).\n   • Built PostgreSQL & FastAPI analytics engine across 500+ garage service histories.\n\n2. **🏢 Psyber Inc. — Web Developer Intern** *(Oct 2025 – Jan 2026)*\n   • Scaled state management with Redux Toolkit and optimized SQL queries (~40% latency drop).\n   • Enhanced UX across 3+ core modules and integrated 3rd-party REST APIs.\n\nWould you like more details on either of these roles?`,
      suggestions: [
        "Tell me about Birbals Inc internship",
        "Tell me about Psyber Inc internship",
        "What are his top AI projects?",
      ],
    };
  }

  // 10. EDUCATION, CGPA, COLLEGE
  if (
    containsAny("education", "college", "university", "cgpa", "degree", "gpa", "study", "rizvi", "academic", "school", "grade")
  ) {
    return {
      badge: "Academic Background",
      text: `### 🎓 Education & Academic Excellence\n\n• **Institution:** ${RESUME_KNOWLEDGE.college}\n• **Degree:** ${RESUME_KNOWLEDGE.degree}\n• **Duration:** ${RESUME_KNOWLEDGE.graduationYear}\n• **CGPA:** **${RESUME_KNOWLEDGE.cgpa}** *(Top Academic Standing)*\n• **Competitive Coding:** Solved **180+ DSA Problems** on LeetCode & competitive platforms.\n• **Research Publications:** 3 published research papers in international journals.\n\nMaviya blends academic rigor with hands-on system building and production deployments.`,
      suggestions: [
        "What research papers has Maviya published?",
        "What is Maviya's tech stack?",
        "What are his top AI projects?",
      ],
    };
  }

  // 11. RESEARCH PAPERS & PUBLICATIONS
  if (
    containsAny("research", "paper", "papers", "publication", "publications", "journal", "ijrar", "ijsrem", "uav", "smart lock", "skill-sculptor", "hackverse")
  ) {
    return {
      badge: "Published Research & Awards",
      text: `### 📑 Published Research Papers\n\nMaviya is the author of **3 published research papers**:\n\n1. **🔐 Smart Lock: IoT-Enabled Access Control System** *(IJRAR, 2025)*\n   • Multi-factor IoT authentication architecture evaluated across 3 modalities.\n\n2. **🛰️ IoT-Enabled UAV for Real-time Atmospheric Analysis** *(IJSREM, 2026)*\n   • Sensor fusion pipeline & predictive ML models for atmospheric telemetry across 5 sensors.\n\n3. **🏆 Skill-Sculptor: AI-Driven Adaptive EdTech Platform** *(IJRAR, 2025)*\n   • Reinforcement Learning for adaptive student paths + NLP quiz generation.\n   • **Awarded Special Mention @ HackVerse 1.0** (EdTech Track).`,
      suggestions: [
        "What are his awards and achievements?",
        "Tell me about his AI projects",
        "What is his CGPA?",
      ],
    };
  }

  // 12. SKILLS & TECH STACK
  if (
    containsAny("skill", "skills", "tech stack", "technologies", "languages", "stack", "tools", "python", "pytorch", "fastapi", "react", "pinecone", "docker", "aws", "langgraph", "langchain")
  ) {
    const s = RESUME_KNOWLEDGE.skills;
    return {
      badge: "Technical Skills Matrix",
      text: `### 🛠️ Technical Skills & Capabilities\n\n• **🤖 AI & Agentic Systems:** ${s.agentic.join(", ")}\n• **🧠 ML & Deep Learning:** ${s.aiMl.join(", ")}\n• **⚡ Backend & APIs:** ${s.backend.join(", ")}\n• **💻 Frontend:** ${s.frontend.join(", ")}\n• **🗄️ Vector DBs & Storage:** ${s.databases.join(", ")}\n• **☁️ DevOps & Cloud:** ${s.devopsCloud.join(", ")}\n• **👁️ Vision & Audio:** ${s.visionAudio.join(", ")}\n• **💻 Languages:** ${s.languages.join(", ")}`,
      suggestions: [
        "Tell me about his LangGraph experience",
        "Tell me about his RAG projects",
        "What AI projects has he built?",
      ],
    };
  }

  // 13. AWARDS & ACHIEVEMENTS
  if (
    containsAny("award", "awards", "achievement", "achievements", "hackathon", "leetcode", "dsa", "rank")
  ) {
    return {
      badge: "Key Achievements",
      text: `### 🏆 Key Achievements & Milestones\n\n${RESUME_KNOWLEDGE.awardsAndAchievements.map((a) => `• ${a}`).join("\n")}`,
      suggestions: [
        "What research papers has Maviya written?",
        "What AI projects has he built?",
        "How can I contact Maviya?",
      ],
    };
  }

  // 14. WHY HIRE MAVIYA / STRENGTHS
  if (
    containsAny("why hire", "hire him", "why choose", "strengths", "unique", "differentiator", "value", "special")
  ) {
    return {
      badge: "Why Hire Maviya",
      text: `### 🌟 Why Maviya Shaikh?\n\n1. **Production-First AI Architect:** Not just wrapping APIs—Maviya builds multi-agent workflows with **LangGraph**, fine-tunes custom **BART/BERT** transformers, and optimizes **pgVector/Pinecone** RAG pipelines.\n2. **High-Performance Full-Stack Capability:** Seamlessly bridges deep ML models with sub-second **FastAPI WebSockets**, **WebRTC 30 FPS computer vision**, and interactive **React/Three.js** frontends.\n3. **Proven Execution:** Delivered **3 deployed AI systems** and **2 production internships** while maintaining a top-tier **9.5 CGPA** and publishing **3 research papers**.\n4. **Quick Learner & Autonomous Problem Solver:** Strong algorithmic foundation (**180+ LeetCode DSA**) with demonstrated ability to ship scalable features quickly.`,
      suggestions: [
        "How can I contact or hire Maviya?",
        "Tell me about his AI projects",
        "What is his tech stack?",
      ],
    };
  }

  // 15. DEFAULT / SMART SEMANTIC FALLBACK
  return {
    badge: "AI Resume Copilot",
    text: `I'd love to tell you more about Maviya! Here are some key highlights:\n\n• **Name:** Maviya Shaikh\n• **Role:** AI Engineer × Full-Stack Developer\n• **Academics:** Rizvi College (CGPA: **9.5/10**)\n• **Core Projects:** **LexMind** (LegalTech RAG), **AgentDev** (5-Agent LangGraph), **REPZO** (30 FPS Gym Vision)\n• **Internships:** Birbals Inc. (Document AI/OCR) & Psyber Inc. (Full-Stack)\n• **Contact:** [${RESUME_KNOWLEDGE.email}](mailto:${RESUME_KNOWLEDGE.email}) | ${RESUME_KNOWLEDGE.phone}\n\nFeel free to ask a specific question below or click any suggested prompt:`,
    suggestions: [
      "Tell me about LexMind RAG project",
      "What are Maviya's technical skills?",
      "What internships has he done?",
      "How can I get in touch with Maviya?",
    ],
  };
}
