import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring physics configuration
  const springConfig = { damping: 30, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device is a touch screen
    const checkTouchDevice = () => {
      const match = window.matchMedia('(pointer: coarse)').matches;
      setIsTouchDevice(match);
    };

    checkTouchDevice();
    window.addEventListener('resize', checkTouchDevice);

    if (isTouchDevice) return () => window.removeEventListener('resize', checkTouchDevice);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (hidden) setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseEnter = () => {
      setHidden(false);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const onMouseEnterInteractive = () => setHovered(true);
    const onMouseLeaveInteractive = () => setHovered(false);

    // Add event listeners to all interactive items
    const addInteractiveListeners = () => {
      const interactives = document.querySelectorAll(
        'a, button, [role="button"], .interactive, input, select, textarea, img, .project-card-image, svg'
      );
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterInteractive);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };

    addInteractiveListeners();

    // Listen for dynamically loaded/mounted elements
    const observer = new MutationObserver(addInteractiveListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', checkTouchDevice);
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();

      const interactives = document.querySelectorAll(
        'a, button, [role="button"], .interactive, input, select, textarea, img, .project-card-image, svg'
      );
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, [hidden, isTouchDevice, cursorX, cursorY]);

  if (isTouchDevice || hidden) return null;

  return (
    <>
      {/* Outer Follow Circle */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: hovered ? 1.7 : 1,
          backgroundColor: hovered ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)',
          border: hovered ? '0px solid transparent' : '2px solid rgba(215, 226, 234, 0.75)',
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.15 }}
      />
      {/* Inner Precise Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-white pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: hovered ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};
