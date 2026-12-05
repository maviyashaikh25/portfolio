import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrambleText } from './ScrambleText';

interface TextPreloaderProps {
  onComplete?: () => void;
}

const LOADING_STEPS = [
  'INITIALIZING SYSTEM ARCHITECTURE',
  'COMPILING NEURAL & RAG PIPELINES',
  'MOUNTING WEBGPU CANVAS & SHADERS',
  'SYSTEM ONLINE • MAVIYA SHAIKH',
];

export const TextPreloader: React.FC<TextPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Fast, smooth initial loading ticker (~1.8 seconds total)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoaded(true);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 2;
        return next > 100 ? 100 : next;
      });
    }, 35);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 30) setStepIndex(0);
    else if (progress < 65) setStepIndex(1);
    else if (progress < 95) setStepIndex(2);
    else setStepIndex(3);
  }, [progress]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] text-[#F5F5F3] p-8 md:p-16 select-none font-mono-code overflow-hidden"
        >
          {/* Top Status Header */}
          <div className="flex items-center justify-between text-xs tracking-widest text-neutral-400 uppercase">
            <div className="flex items-center space-x-3">
              <span className="h-2 w-2 rounded-full bg-[#FF3B1D] animate-pulse" />
              <span>MAVIYA SHAIKH // PORTFOLIO '26</span>
            </div>
            <span className="hidden md:inline font-mono">SYS_VER 4.2.0</span>
          </div>

          {/* Center Main Loading Editorial Text */}
          <div className="max-w-4xl space-y-6 my-auto">
            <div className="space-y-2">
              <p className="text-xs md:text-sm text-[#FF3B1D] tracking-widest uppercase font-semibold">
                [ LOADING SYSTEM COMPONENT ]
              </p>
              <h2 className="text-2xl md:text-5xl font-editorial font-bold tracking-tight text-white h-16 md:h-20 flex items-center">
                <ScrambleText
                  text={LOADING_STEPS[stepIndex]}
                  scrambleSpeed={20}
                  trigger={true}
                />
              </h2>
            </div>

            {/* Custom Progress Bar */}
            <div className="w-full bg-neutral-800 h-1 md:h-1.5 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#FF3B1D] to-orange-400 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>

            <div className="flex justify-between text-xs text-neutral-400 pt-1">
              <span>INITIALIZING ENGINE...</span>
              <span className="text-[#FF3B1D] font-bold">{progress}%</span>
            </div>
          </div>

          {/* Bottom Huge Number Ticker */}
          <div className="flex items-end justify-between border-t border-neutral-800 pt-6">
            <div className="text-[10px] md:text-xs text-neutral-500 uppercase tracking-widest">
              AI ENGINEER × FULL-STACK DEVELOPER
            </div>
            <div className="text-6xl md:text-9xl font-editorial font-extrabold text-neutral-200 tracking-tighter leading-none">
              {progress.toString().padStart(3, '0')}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
