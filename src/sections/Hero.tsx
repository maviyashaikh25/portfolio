import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Code2, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TextReveal } from '../components/ui/TextReveal';
import { ScrambleText } from '../components/ui/ScrambleText';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [imageSrc, setImageSrc] = useState<string>(`${import.meta.env.BASE_URL}maviya_cutout.png`);

  // Track scroll position of the Hero section for scroll-driven animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // MAVIYA moves left on scroll, SHAIKH moves right on scroll
  const xLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);

  // Subtle scale & opacity transform as user scrolls
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[680px] md:min-h-[760px] flex flex-col justify-between pt-20 pb-0 bg-[#F5F5F3] overflow-hidden select-none"
    >
      {/* Top Subtle Sub-Tag Line */}
      <div className="relative z-10 w-full text-center pt-3">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[10px] md:text-[11px] font-mono-code tracking-[0.35em] uppercase text-neutral-400 font-semibold"
        >
          • • • <ScrambleText text="FULL STACK DEVELOPER × AI ENGINEER" scrambleSpeed={30} trigger={true} /> • • •
        </motion.p>
      </div>

      {/* Giant Split Full Name Behind Portrait */}
      <div className="absolute top-[42%] md:top-[44%] -translate-y-1/2 left-0 right-0 z-10 flex items-center justify-center w-full overflow-hidden pointer-events-none">
        <motion.div
          style={{ opacity: textOpacity }}
          className="w-full max-w-[90rem] px-6 md:px-12 flex items-center justify-between"
        >
          {/* Left Word: MAVIYA in vibrant orange-red */}
          <motion.span
            style={{ x: xLeft }}
            className="text-[#FF3B1D] font-editorial font-extrabold uppercase text-[clamp(2.0rem,5.4vw,7.0rem)] leading-none tracking-tight whitespace-nowrap pr-4 md:pr-8 shrink-0"
          >
            MAVIYA
          </motion.span>

          {/* Right Word: SHAIKH in dark black (All 6 letters 100% visible) */}
          <motion.span
            style={{ x: xRight }}
            className="text-[#111111] font-editorial font-extrabold uppercase text-[clamp(2.0rem,5.4vw,7.0rem)] leading-none tracking-tight whitespace-nowrap pl-12 md:pl-24 shrink-0"
          >
            SHAIKH
          </motion.span>
        </motion.div>
      </div>

      {/* Central Portrait Cutout Image - Shifted further left to left-[42%] so portrait sits right near the end of MAVIYA */}
      <motion.div
        style={{ scale: portraitScale }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute bottom-0 left-[42%] transform -translate-x-1/2 z-20 h-[82vh] max-h-[760px] flex items-end justify-center pointer-events-none"
      >
        <img
          src={imageSrc}
          onError={() => setImageSrc(`${import.meta.env.BASE_URL}maviya_portrait.png`)}
          alt="Maviya Shaikh"
          className="h-full object-contain object-bottom filter contrast-[1.03] brightness-[1.01]"
        />
      </motion.div>

      {/* Hero Bottom Overlay Content */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-end justify-between pointer-events-auto pb-6 gap-6">
        {/* Left Overlay: Title, Description & CTA Button */}
        <div className="space-y-3 max-w-sm">
          <TextReveal
            as="h2"
            text="AI Full Stack Developer"
            className="text-2xl md:text-3xl font-editorial font-bold text-[#111111]"
            delay={0.3}
          />
          <p className="text-xs md:text-sm text-neutral-600 font-sans leading-relaxed">
            Engineering digital systems that are fast, scalable, and performance focused.
          </p>
          <div className="pt-1">
            <a
              href="#contact"
              data-cursor="pointer"
              className="inline-flex items-center space-x-2 bg-[#111111] text-white text-xs font-mono-code tracking-wider uppercase px-5 py-3 rounded-full hover:bg-neutral-800 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md"
            >
              <span>Let's collaborate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Overlay: Social Profiles List */}
        <div className="w-full md:w-60 divide-y divide-black/10 font-mono-code text-xs">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="py-2 flex items-center justify-between text-neutral-700 hover:text-black transition-colors group"
          >
            <span className="flex items-center space-x-2">
              <svg className="w-3.5 h-3.5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </span>
            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="py-2 flex items-center justify-between text-neutral-700 hover:text-black transition-colors group"
          >
            <span className="flex items-center space-x-2">
              <svg className="w-3.5 h-3.5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6z" />
              </svg>
              <span>LinkedIn</span>
            </span>
            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href={PERSONAL_INFO.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="py-2 flex items-center justify-between text-neutral-700 hover:text-black transition-colors group"
          >
            <span className="flex items-center space-x-2">
              <Code2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span>LeetCode</span>
            </span>
            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            data-cursor="pointer"
            className="py-2 flex items-center justify-between text-neutral-700 hover:text-black transition-colors group"
          >
            <span className="flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span>Email</span>
            </span>
            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
    </section>
  );
};
