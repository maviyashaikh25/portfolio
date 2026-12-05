import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Network, Cpu, Layers, Database, Zap, ArrowRight } from 'lucide-react';
import { ARCHITECTURE_NODES } from '../data/portfolioData';

export const Architecture: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Monitor': return <Monitor className="w-5 h-5" />;
      case 'Network': return <Network className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section id="architecture" className="w-full py-32 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
            [ SYSTEM DESIGN & PIPELINES ]
          </span>
          <h2 className="text-4xl md:text-7xl font-editorial font-extrabold text-[#111111] uppercase tracking-tight">
            HIGH-SCALE ARCHITECTURE
          </h2>
          <p className="text-sm md:text-base text-neutral-600 font-sans">
            Production multi-agent RAG pipeline with asynchronous WebSockets, InLegalBERT embeddings, Pinecone vector indexing, and sub-500ms LLM inference.
          </p>
        </div>

        {/* Technical Flow Diagram */}
        <div className="bg-white/80 border border-black/15 rounded-3xl p-8 md:p-12 space-y-8 shadow-xs">
          {/* Animated Node Pipeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARCHITECTURE_NODES.map((node, index) => {
              const isActive = activeNode === node.id;

              return (
                <motion.div
                  key={node.id}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-cursor="pointer"
                  className={`p-6 rounded-2xl border transition-all duration-300 relative ${
                    isActive
                      ? 'bg-[#111111] text-white border-black shadow-lg translate-y-[-4px]'
                      : 'bg-[#F5F5F3] text-[#111111] border-black/10 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono-code ${isActive ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      0{index + 1} // PIPELINE NODE
                    </span>
                    <div className={isActive ? 'text-emerald-400' : 'text-black'}>
                      {getIcon(node.icon)}
                    </div>
                  </div>

                  <h3 className="font-editorial font-bold text-lg mb-2">{node.label}</h3>
                  <p className={`text-xs font-mono-code ${isActive ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {node.type}
                  </p>

                  {/* Flow Arrow Connection */}
                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-10 text-neutral-400">
                      <ArrowRight className="w-5 h-5 stroke-1" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Live Metrics Bar */}
          <div className="pt-6 border-t border-black/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono-code text-xs">
            <div className="p-3 bg-black/5 rounded-xl">
              <span className="block text-neutral-500 text-[10px] uppercase">RAG Latency</span>
              <span className="font-bold text-black text-sm">&lt;2s WebSockets</span>
            </div>
            <div className="p-3 bg-black/5 rounded-xl">
              <span className="block text-neutral-500 text-[10px] uppercase">Retrieval Precision</span>
              <span className="font-bold text-black text-sm">Hit@5 &gt;75%</span>
            </div>
            <div className="p-3 bg-black/5 rounded-xl">
              <span className="block text-neutral-500 text-[10px] uppercase">Vision Pose Tracking</span>
              <span className="font-bold text-black text-sm">30 FPS WebRTC</span>
            </div>
            <div className="p-3 bg-black/5 rounded-xl">
              <span className="block text-neutral-500 text-[10px] uppercase">Voice Latency</span>
              <span className="font-bold text-black text-sm">&lt;500ms Audio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
