import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export const Services: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="w-full py-32 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/15 pb-8">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
              [ SERVICES & CAPABILITIES ]
            </span>
            <h2 className="text-4xl md:text-6xl font-editorial font-bold text-[#111111] uppercase mt-2">
              WHAT I BUILD
            </h2>
          </div>
          <p className="text-xs md:text-sm text-neutral-500 font-mono-code mt-4 md:mt-0">
            ENGINEERING END-TO-END INTELLIGENT SYSTEMS
          </p>
        </div>

        {/* 4 Large Minimal Editorial Rows */}
        <div className="divide-y divide-black/15">
          {SERVICES.map((service, idx) => {
            const isHovered = hoveredIndex === idx;

            return (
              <motion.div
                key={service.number}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor="pointer"
                className={`group py-10 transition-all duration-500 ease-out cursor-pointer ${
                  isHovered ? 'px-4 md:px-8 bg-black/5 rounded-2xl' : 'px-0'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Number & Title */}
                  <div className="lg:col-span-6 flex items-baseline space-x-6">
                    <span className="text-2xl md:text-3xl font-mono-code font-bold text-neutral-400 group-hover:text-black transition-colors">
                      {service.number}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-editorial font-bold text-[#111111] group-hover:translate-x-2 transition-transform duration-300">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description & Tags */}
                  <div className="lg:col-span-5 space-y-3">
                    <p className="text-sm text-neutral-600 group-hover:text-black leading-relaxed transition-colors">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono-code bg-white text-neutral-800 px-2.5 py-0.5 rounded border border-black/10 group-hover:border-black/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <div className="lg:col-span-1 flex justify-end">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isHovered
                          ? 'bg-[#111111] text-white border-black rotate-45 scale-110'
                          : 'border-black/20 text-black'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
