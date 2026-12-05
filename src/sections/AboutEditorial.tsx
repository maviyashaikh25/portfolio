import React from 'react';
import { motion } from 'framer-motion';

export const AboutEditorial: React.FC = () => {
  return (
    <section id="about" className="w-full py-36 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-5xl">
          <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500 block mb-4">
            [ PHILOSOPHY & ENGINEERING MINDSET ]
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-section-title font-editorial text-[#111111] uppercase"
          >
            CURIOUS BY DEFAULT. OBSESSED WITH BUILDING BETTER SYSTEMS.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-black/15">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-neutral-700 leading-relaxed font-sans"
          >
            Software engineering is evolving from deterministic code to autonomous cognitive pipelines. My work focuses on building the infrastructure that bridges state-of-the-art machine learning models with robust, real-time web engines.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base text-neutral-600 leading-relaxed font-sans"
          >
            Whether fine-tuning domain-specific transformers (InLegalBERT / BART) for complex legal text processing, orchestrating 5-agent LangGraph workflows, or tuning WebRTC video frames for sub-second pose estimation, I strive for speed, clarity, and precision in every codebase.
          </motion.p>
        </div>
      </div>
    </section>
  );
};
