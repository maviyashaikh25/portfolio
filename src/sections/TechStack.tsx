import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Brain,
  BrainCircuit,
  Cloud,
  Coffee,
  Code2,
  Database,
  MessageSquareText,
} from 'lucide-react';
import {
  SiCrewai,
  SiDocker,
  SiFastapi,
  SiHuggingface,
  SiLangchain,
  SiLanggraph,
  SiMediapipe,
  SiMongodb,
  SiN8n,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiTypescript,
} from '@icons-pack/react-simple-icons';
import { TECH_STACK } from '../data/portfolioData';

const technologyLogos: Record<string, React.ElementType> = {
  Python: SiPython,
  Java: Coffee,
  'Machine Learning': BrainCircuit,
  'Deep Learning': Brain,
  NLP: MessageSquareText,
  PyTorch: SiPytorch,
  LangGraph: SiLanggraph,
  LangChain: SiLangchain,
  CrewAI: SiCrewai,
  n8n: SiN8n,
  Langfuse: Activity,
  FastAPI: SiFastapi,
  'React.js': SiReact,
  Pinecone: Database,
  Redis: SiRedis,
  Docker: SiDocker,
  'AWS EC2': Cloud,
  OpenCV: SiOpencv,
  MediaPipe: SiMediapipe,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Transformers: SiHuggingface,
  'Node.js': SiNodedotjs,
  TypeScript: SiTypescript,
};

const technologyLogoColors: Record<string, string> = {
  Python: '#3776AB',
  Java: '#ED8B00',
  'Machine Learning': '#6B7280',
  'Deep Learning': '#6B7280',
  NLP: '#6B7280',
  PyTorch: '#EE4C2C',
  LangGraph: '#1C3C3C',
  LangChain: '#1C3C3C',
  CrewAI: '#FF5A50',
  n8n: '#EA4B71',
  Langfuse: '#6B7280',
  FastAPI: '#009688',
  'React.js': '#149ECA',
  Pinecone: '#6B7280',
  Redis: '#D82C20',
  Docker: '#2496ED',
  'AWS EC2': '#232F3E',
  OpenCV: '#5C3EE8',
  MediaPipe: '#0097A7',
  PostgreSQL: '#4169E1',
  MongoDB: '#47A248',
  Transformers: '#FFD21E',
  'Node.js': '#5FA04E',
  TypeScript: '#3178C6',
};

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = ['All', 'Agentic AI', 'AI/ML', 'Languages', 'Backend', 'Frontend', 'Databases', 'DevOps', 'Vision'];

  const filteredStack = activeCategory && activeCategory !== 'All'
    ? TECH_STACK.filter((item) => item.category === activeCategory)
    : TECH_STACK;

  return (
    <section id="tech-stack" className="w-full py-32 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/15 pb-8">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
              [ TECHNICAL ARSENAL ]
            </span>
            <h2 className="text-4xl md:text-6xl font-editorial font-bold text-[#111111] uppercase mt-2">
              TOOLS I THINK WITH
            </h2>
          </div>
          <p className="text-xs md:text-sm text-neutral-500 font-mono-code mt-4 md:mt-0">
            180+ DSA SOLVED // PRODUCTION AI TECH STACK
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 justify-start">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category === 'All' ? null : category)}
              data-cursor="pointer"
              className={`text-xs font-mono-code px-4 py-2 rounded-full transition-all duration-300 ${
                (activeCategory === category || (category === 'All' && !activeCategory))
                  ? 'bg-[#111111] text-white shadow-xs'
                  : 'bg-white text-neutral-700 hover:bg-neutral-200 border border-black/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Interactive Floating / Grid Orbital Cloud */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              data-cursor="pointer"
              className="bg-white border border-black/12 rounded-2xl p-5 flex flex-col justify-between items-start space-y-4 hover:border-black hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-[10px] font-mono-code uppercase tracking-wider text-neutral-400 group-hover:text-black">
                  {tech.category}
                </span>
                {React.createElement(technologyLogos[tech.name] ?? Code2, {
                  'aria-hidden': true,
                  className: 'shrink-0',
                  size: 28,
                  style: { color: technologyLogoColors[tech.name] ?? '#111111' },
                })}
              </div>
              <div className="text-xl md:text-2xl font-editorial font-bold text-[#111111]">
                {tech.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
