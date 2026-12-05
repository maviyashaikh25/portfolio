import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { MockupPreview } from '../components/ui/MockupPreview';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="w-full py-32 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/15 pb-8">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
              [ FEATURED ENGINEERING PROJECTS ]
            </span>
            <h2 className="text-4xl md:text-6xl font-editorial font-bold text-[#111111] uppercase mt-2">
              SELECTED WORK
            </h2>
          </div>
          <p className="text-xs md:text-sm text-neutral-500 font-mono-code mt-4 md:mt-0">
            03 DEPLOYED PRODUCTION AI SYSTEMS
          </p>
        </div>

        {/* Sticky Split Showcase Layout */}
        <div className="space-y-24">
          {PROJECTS.map((project: Project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: '-20%', amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white/60 p-8 md:p-12 rounded-3xl border border-black/10 shadow-xs"
            >
              {/* Left Side: Info & Specs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-4xl font-editorial font-extrabold text-neutral-300">
                    {project.number}
                  </span>
                  <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500 bg-neutral-200/80 px-3 py-1 rounded-full">
                    {project.subtitle}
                  </span>
                </div>

                <h3 className="text-3xl md:text-5xl font-editorial font-bold text-[#111111]">
                  {project.title}
                </h3>

                <p className="text-base text-neutral-700 leading-relaxed font-sans">
                  {project.description}
                </p>

                {/* Key Technical Highlights */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono-code uppercase tracking-wider text-neutral-500">
                    Key Innovations:
                  </span>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs md:text-sm text-neutral-700">
                        <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-4 space-y-2">
                  <span className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 block">
                    Technologies Used:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono-code bg-[#111111] text-white px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex items-center space-x-4 pt-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="inline-flex items-center space-x-2 bg-[#111111] text-white text-xs font-mono-code tracking-wider uppercase px-5 py-3 rounded-full hover:bg-neutral-800 transition-all duration-300 transform hover:scale-105"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="inline-flex items-center space-x-2 border border-black/20 text-[#111111] text-xs font-mono-code tracking-wider uppercase px-5 py-3 rounded-full hover:bg-black/5 transition-all duration-300"
                    >
                      <Code className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Side: Interactive Mockup Preview */}
              <div
                data-cursor="view"
                data-cursor-text="PREVIEW"
                className="lg:col-span-6 w-full h-full flex items-center justify-center transform transition-transform duration-500 hover:scale-[1.02]"
              >
                <MockupPreview type={project.mockupType} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
