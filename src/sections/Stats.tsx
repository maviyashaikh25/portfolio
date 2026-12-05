import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '../data/portfolioData';
import { ScrambleText } from '../components/ui/ScrambleText';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1400; // ms
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  const displayCount = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count);

  return (
    <span
      ref={ref}
      className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[3.4rem] xl:text-[4.2rem] font-extrabold text-[#111111] leading-none tracking-tight whitespace-nowrap"
    >
      {displayCount}
      <span className="text-[#FF3B1D] font-sans font-bold ml-0.5">{suffix}</span>
    </span>
  );
}

export const Stats: React.FC = () => {
  return (
    <section className="w-full py-28 md:py-36 px-6 md:px-12 bg-[#F5F5F3] border-b border-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 text-left">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.12 }}
              className="flex flex-col justify-between border-t border-black/15 pt-6 min-w-0"
            >
              <div className="overflow-hidden py-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs font-mono-code uppercase tracking-widest text-neutral-600 font-semibold mt-4 flex items-center">
                <ScrambleText text={stat.label} scrambleSpeed={35} trigger={true} />
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
