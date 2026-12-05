import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  mode?: 'word-slide' | 'blur-in';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span';
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  className = '',
  delay = 0,
  mode = 'word-slide',
  as: Component = 'div',
}) => {
  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.045,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: '90%',
      filter: mode === 'blur-in' ? 'blur(12px)' : 'blur(0px)',
    },
    visible: {
      opacity: 1,
      y: '0%',
      filter: 'blur(0px)',
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <Component className={className}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="inline-flex flex-wrap gap-x-[0.25em] gap-y-[0.1em] items-baseline w-full max-w-full"
      >
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span variants={wordVariants} className="inline-block transform-gpu">
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
};
