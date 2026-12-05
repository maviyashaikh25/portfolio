import React from 'react';
import { motion } from 'framer-motion';
import { Award, FileText, CheckCircle } from 'lucide-react';
import { RESEARCH_PAPERS } from '../data/portfolioData';

export const Research: React.FC = () => {
  return (
    <section id="research" className="w-full py-32 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/15 pb-8">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
              [ PUBLICATIONS & HACKATHONS ]
            </span>
            <h2 className="text-4xl md:text-6xl font-editorial font-bold text-[#111111] uppercase mt-2">
              RESEARCH & AWARDS
            </h2>
          </div>
          <p className="text-xs md:text-sm text-neutral-500 font-mono-code mt-4 md:mt-0">
            03 PEER-REVIEWED PAPERS // AWS CERTIFIED
          </p>
        </div>

        {/* Research Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RESEARCH_PAPERS.map((paper, idx) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-black/12 rounded-2xl p-6 flex flex-col justify-between space-y-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono-code text-neutral-500">
                  <span className="flex items-center space-x-1.5 text-black font-semibold">
                    <FileText className="w-4 h-4 text-black" />
                    <span>{paper.journal}</span>
                  </span>
                  <span>{paper.year}</span>
                </div>

                <h3 className="text-xl font-editorial font-bold text-[#111111] group-hover:text-neutral-700 transition-colors">
                  {paper.title}
                </h3>

                <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-sans">
                  {paper.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/10">
                {paper.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono-code bg-black/5 text-neutral-800 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Hackathons Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#111111] text-white rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        >
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-amber-400 font-mono-code text-xs">
              <Award className="w-4 h-4" />
              <span>AWS ACADEMY GRADUATE & HACKATHON FINALIST</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-editorial font-bold">
              HackVerse 1.0 Special Mention (EdTech Domain)
            </h3>
            <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
              AWS Academy Graduate — Cloud Foundations (Amazon Web Services, Apr 2026). Active hackathon competitor across Mumbai engineering campuses.
            </p>
          </div>

          <div className="space-y-3 font-mono-code text-xs text-neutral-300 border-t md:border-t-0 md:border-l border-neutral-800 pt-6 md:pt-0 md:pl-8">
            <div className="text-neutral-400 font-semibold mb-2">RECOGNITION & HACKATHON TRAJECTORY:</div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Devhacks (Atharva College) & Hackstomp (Universal)</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Recursion 7.0 (Rajiv Gandhi College)</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Nirvana Ideathon (DJ Sanghvi College)</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Analytrix 2026 Datathon (Thakur College)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
