import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { TextReveal } from '../components/ui/TextReveal';
import { ScrambleText } from '../components/ui/ScrambleText';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      delay: i * 0.35, // One by one sequential entrance delay
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const bulletContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: i * 0.35 + 0.2, // Staggers bullets one by one after card appears
    },
  }),
};

const bulletItemVariants: Variants = {
  hidden: { opacity: 0, x: -16, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const techBadgeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
    },
  },
};

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="w-full py-28 md:py-36 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/15 pb-8">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
              [ INDUSTRY & EDUCATION TIMELINE ]
            </span>
            <TextReveal
              as="h2"
              text="EXPERIENCE"
              className="text-4xl md:text-6xl font-editorial font-bold text-[#111111] uppercase mt-2"
              delay={0.1}
            />
          </div>
          <p className="text-xs md:text-sm text-neutral-500 font-mono-code mt-4 md:mt-0 flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span>02 PRODUCTION INTERNSHIPS // 9.5 CGPA</span>
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="space-y-16 relative">
          {/* Animated Timeline central vertical trace line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute left-[32%] top-2 bottom-2 w-[2px] bg-gradient-to-b from-black/20 via-[#FF3B1D]/40 to-black/20 origin-top pointer-events-none"
          />

          {/* Internships List - Animated One By One */}
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative group"
            >
              {/* Left Column: Timeline Indicator & Company Info */}
              <div className="lg:col-span-4 space-y-3 relative pr-0 lg:pr-6">
                <div className="flex items-center space-x-2 text-xs font-mono-code text-neutral-500 uppercase">
                  <span className="text-[#FF3B1D] font-bold">[ 0{idx + 1} / TIMELINE ]</span>
                  <span>•</span>
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    <ScrambleText text={exp.period} scrambleSpeed={30} trigger={true} />
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl md:text-3xl font-editorial font-bold text-[#111111] flex items-center space-x-2">
                    <Building2 className="w-5 h-5 text-neutral-400 inline lg:hidden" />
                    <span>{exp.company}</span>
                  </h3>
                  <p className="text-sm md:text-base font-semibold text-neutral-800 font-sans">
                    {exp.role}
                  </p>
                </div>

                <div className="flex items-center space-x-1.5 text-xs text-neutral-500 font-mono-code pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FF3B1D]" />
                  <span>{exp.location}</span>
                </div>

                {/* Timeline Pulsing Node Dot for Desktop */}
                <div className="hidden lg:flex absolute -right-[13px] top-3 z-10 items-center justify-center">
                  <span className="h-6 w-6 rounded-full bg-[#F5F5F3] border-2 border-[#111111] flex items-center justify-center group-hover:border-[#FF3B1D] transition-colors">
                    <span className="h-2 w-2 rounded-full bg-[#111111] group-hover:bg-[#FF3B1D] transition-colors" />
                  </span>
                </div>
              </div>

              {/* Right Column: Key Achievements Loaded Line-By-Line */}
              <div className="lg:col-span-8 bg-white/80 backdrop-blur-xs border border-black/10 rounded-2xl p-6 md:p-8 space-y-5 shadow-xs hover:border-black/25 transition-all duration-300">
                <motion.ul
                  custom={idx}
                  variants={bulletContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-3.5"
                >
                  {exp.bullets.map((bullet, i) => (
                    <motion.li
                      key={i}
                      variants={bulletItemVariants}
                      className="text-sm md:text-[0.93rem] text-neutral-700 leading-relaxed font-sans flex items-start space-x-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FF3B1D] mt-1 shrink-0 opacity-80" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Tech Pills Loaded One By One */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.35 + 0.45 }}
                  className="flex flex-wrap gap-1.5 pt-4 border-t border-black/10"
                >
                  {exp.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      variants={techBadgeVariants}
                      className="text-[10px] md:text-xs font-mono-code bg-black/5 text-neutral-800 px-2.5 py-1 rounded-md border border-black/10 uppercase tracking-wider font-medium"
                    >
                      <ScrambleText text={tech} scrambleSpeed={40} trigger={true} />
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}

          {/* Education Card — Appears Last in Sequence */}
          <motion.div
            custom={EXPERIENCES.length}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={cardVariants}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-8 border-t border-black/15 relative group"
          >
            <div className="lg:col-span-4 space-y-3 relative pr-0 lg:pr-6">
              <div className="flex items-center space-x-2 text-xs font-mono-code text-neutral-500 uppercase">
                <span className="text-[#FF3B1D] font-bold">[ 03 / EDUCATION ]</span>
                <span>•</span>
                <GraduationCap className="w-4 h-4 text-black" />
                <span>2023 – 2027</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-editorial font-bold text-[#111111]">
                Rizvi College of Engineering
              </h3>
              <p className="text-sm md:text-base font-semibold text-neutral-800">
                B.E. Computer Science
              </p>
              <div className="text-xs font-mono-code text-emerald-600 font-bold flex items-center space-x-1.5 pt-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                <span>CGPA: 9.5 / 10 (High Distinction)</span>
              </div>

              {/* Timeline Node Icon for Education */}
              <div className="hidden lg:flex absolute -right-[13px] top-3 z-10 items-center justify-center">
                <span className="h-6 w-6 rounded-full bg-[#F5F5F3] border-2 border-black flex items-center justify-center group-hover:border-emerald-500 transition-colors">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 bg-white/80 backdrop-blur-xs border border-black/10 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
              <h4 className="font-editorial font-bold text-base md:text-lg text-[#111111] uppercase tracking-tight">
                Academic Background & Standardized Performance
              </h4>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: EXPERIENCES.length * 0.35 + 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-mono-code text-xs"
              >
                <div className="p-4 bg-black/5 rounded-xl border border-black/5 hover:border-black/15 transition-colors">
                  <span className="block text-neutral-500 text-[10px] uppercase font-semibold">HSC (12th Grade)</span>
                  <span className="font-bold text-black text-sm block mt-1">86.50% — D.G. Ruparel College</span>
                </div>
                <div className="p-4 bg-black/5 rounded-xl border border-black/5 hover:border-black/15 transition-colors">
                  <span className="block text-neutral-500 text-[10px] uppercase font-semibold">SSC (10th Grade)</span>
                  <span className="font-bold text-black text-sm block mt-1">92.60% — Guru Nanak High School</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
