import React from 'react';
import { motion } from 'framer-motion';
import { ContactButton } from './ContactButton';
import { InteractiveDots } from './InteractiveDots';
import { Magnet } from './Magnet';

export const HeroSection: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const title = "Xin chào, mình là Tấn Tài";
  const titleWords = title.split(" ");

  const navItems = [
    { id: 'about', label: 'Giới thiệu' },
    { id: 'services', label: 'Học phần' },
    { id: 'projects', label: 'Bài tập' },
    { id: 'contact', label: 'Tổng kết' },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.1,
      }
    }
  } as const;

  const characterVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
      }
    }
  } as const;

  return (
    <section className="relative h-screen flex flex-col justify-between overflow-hidden bg-darkBg text-textGray w-full select-none">
      {/* Interactive Dots Background */}
      <InteractiveDots />

      {/* Background Radial Glow */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-[300px] sm:w-[450px] md:w-[600px] h-[300px] sm:h-[450px] md:h-[600px] rounded-full filter blur-[60px] sm:blur-[80px]"
          style={{
            background: 'radial-gradient(circle, rgba(121, 40, 202, 0.4) 0%, rgba(255, 0, 122, 0.08) 60%, rgba(0,0,0,0) 100%)',
          }}
        />
      </div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 w-full z-20 relative">
        {/* Personal Logo "T" */}
        <Magnet strength={4} padding={80}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center justify-center cursor-pointer relative group"
          >
            {/* Logo SVG */}
            <svg viewBox="0 0 100 100" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]">
              <defs>
                <linearGradient id="logo-t-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
              <path
                d="M 25 25 L 68 25 L 50 42 L 76 42 L 46 82 L 50 58 L 29 58 L 38 42 L 18 42 Z"
                fill="url(#logo-t-gradient)"
              />
            </svg>
            {/* Subtle outer glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] opacity-0 group-hover:opacity-40 blur-md transition-opacity duration-300 pointer-events-none -z-10" />
          </motion.div>
        </Magnet>

        {/* Navigation Items (Grouped on the right) */}
        <div className="flex items-center gap-6 sm:gap-8 md:gap-10 lg:gap-14">
          {navItems.map((item, idx) => (
            <Magnet key={item.id} strength={5} padding={40}>
              <motion.button
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1]
                }}
                onClick={() => handleScrollTo(item.id)}
                className="font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] text-[#D7E2EA] hover:text-[#FFF] relative group cursor-pointer transition-colors duration-200"
              >
                {item.label}
                {/* Sliding underline on hover */}
                <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-gradient-to-r from-[#FF007A] to-[#B800FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.button>
            </Magnet>
          ))}
        </div>
      </nav>

      {/* Hero Heading Container */}
      <div className="flex-grow flex items-center justify-center relative w-full overflow-hidden z-10 px-4">
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-medium tracking-tighter leading-[1.1] text-center w-full text-[6vw] sm:text-[6.5vw] md:text-[7vw] lg:text-[7.5vw] select-none flex flex-wrap justify-center text-[#D7E2EA]"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {titleWords.map((word, wIdx) => (
            <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
              {word.split("").map((char, cIdx) => (
                <motion.span
                  key={cIdx}
                  variants={characterVariants}
                  whileHover={{
                    scale: 1.25,
                    y: -18,
                    color: "#A855F7",
                    textShadow: "0px 0px 20px rgba(168, 85, 247, 0.85), 0px 0px 40px rgba(236, 72, 153, 0.7)",
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.6 }}
                  className="inline-block cursor-default select-none origin-bottom text-[#D7E2EA] transition-colors duration-200"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 w-full z-20 relative">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="text-textGray font-light uppercase tracking-wide leading-snug max-w-[200px] sm:max-w-[280px] md:max-w-[340px] text-left"
            style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.35rem)' }}
          >
            sinh viên kĩ thuật máy tính trường đại học công nghệ - đại học quốc gia hà nội
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Magnet strength={3} padding={100}>
            <ContactButton label="Liên hệ" onClick={() => handleScrollTo('contact')} />
          </Magnet>
        </motion.div>
      </div>
    </section>
  );
};
