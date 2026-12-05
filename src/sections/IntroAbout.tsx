import React from 'react';
import { motion } from 'framer-motion';
import { TextReveal } from '../components/ui/TextReveal';
import { ScrambleText } from '../components/ui/ScrambleText';

export const IntroAbout: React.FC = () => {
  return (
    <section id="intro" className="w-full py-28 md:py-36 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Large Editorial Heading with Kinetic Text Reveal Animation */}
        <div className="lg:col-span-7 min-w-0">
          <TextReveal
            as="h2"
            text="I BUILD PRODUCTS WHERE INTELLIGENCE MEETS ENGINEERING."
            className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] xl:text-[3.8rem] text-[#111111] uppercase font-extrabold leading-[0.96] tracking-tight"
            delay={0.1}
          />
        </div>

        {/* Right Column: Detailed Editorial Bio */}
        <div className="lg:col-span-5 space-y-6 lg:pt-2 min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-neutral-700 leading-relaxed font-sans"
          >
            I am a Computer Science engineer at Rizvi College <span className="font-semibold text-black">(CGPA: 9.5/10)</span> with 2 production internships and 3 deployed AI systems spanning LegalTech, fitness, and developer tooling.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base text-neutral-600 leading-relaxed font-sans"
          >
            My engineering philosophy centers on moving beyond basic wrappers—architecting production 2-stage RAG pipelines, fine-tuning Domain BERT models, deploying LangGraph multi-agent simulators, and building sub-second WebGL / WebSockets applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-2 pt-4"
          >
            {['LangGraph', 'InLegalBERT', 'Pinecone', 'FastAPI', 'PyTorch', 'Docker', 'AWS EC2'].map((skill) => (
              <span
                key={skill}
                className="text-xs font-mono-code bg-[#111111] text-white px-3 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center"
              >
                <ScrambleText text={skill} scrambleSpeed={40} trigger={true} />
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
