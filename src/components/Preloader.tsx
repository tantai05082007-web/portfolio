import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = [
  'TƯ DUY SỐ',
  'SÁNG TẠO',
  'CÔNG NGHỆ',
  'NHÚNG & AI',
  'TRẦN TẤN TÀI',
];

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (index === words.length - 1) {
      // Hold on the last word (name) a bit longer, then trigger exit
      const timer = setTimeout(() => {
        setIsExiting(true);
      }, 900);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 450); // duration for each word

    return () => clearTimeout(timer);
  }, [index]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} Z`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} 0 Q${dimension.width / 2} 0 0 0 Z`;

  const curveVariants = {
    initial: {
      d: initialPath,
      transition: { duration: 0 }
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as any, delay: 0.2 }
    }
  };

  const textVariants = {
    initial: {
      opacity: 0,
      y: 40,
      filter: 'blur(8px)',
    },
    animate: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.4, ease: [0.215, 0.61, 0.355, 1] as any }
    },
    exit: {
      opacity: 0,
      y: -40,
      filter: 'blur(8px)',
      transition: { duration: 0.3, ease: [0.755, 0.05, 0.855, 0.06] as any }
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none select-none"
      initial={{ opacity: 1 }}
      animate={isExiting ? { opacity: 0, transition: { delay: 1, duration: 0.2 } } : { opacity: 1 }}
      onAnimationComplete={(definition) => {
        if (isExiting && (definition as any).opacity === 0) {
          onComplete();
        }
      }}
    >
      {/* Background SVG Curtain Slide-up */}
      {dimension.width > 0 && (
        <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-auto fill-[#0C0C0C]">
          <motion.path
            variants={curveVariants}
            initial="initial"
            animate={isExiting ? 'exit' : 'initial'}
          />
        </svg>
      )}

      {/* Floating Sparkles Background */}
      <AnimatePresence>
        {!isExiting && (
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-500 rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.8, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 1.5 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Text Container */}
      <div className="z-20 flex flex-col items-center">
        {/* Animated Word Sequence */}
        <AnimatePresence mode="wait">
          {!isExiting && (
            <motion.p
              key={index}
              variants={textVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="text-[#D7E2EA] font-extrabold tracking-widest text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center select-none"
              style={{
                fontFamily: "'Outfit', sans-serif",
                textShadow: '0 0 30px rgba(168,85,247,0.3)',
              }}
            >
              {/* Add a subtle active gradient logo mark */}
              <span className="inline-block mr-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                ⚡
              </span>
              {words[index]}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Progress Line */}
        <div className="mt-8 w-48 sm:w-64 h-[2px] bg-[#D7E2EA]/10 overflow-hidden relative rounded-full">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-blue-500"
            initial={{ width: '0%' }}
            animate={isExiting ? { width: '100%' } : { width: `${((index + 1) / words.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
    </motion.div>
  );
};
