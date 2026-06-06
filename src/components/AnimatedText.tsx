import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', style }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Track scroll position of the paragraph element
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  // Split text by space to get words
  const words = text.split(' ');

  // Calculate absolute indices for characters and spaces
  let charIndexCounter = 0;
  const wordsWithCharIndices = words.map((word) => {
    const chars = word.split('');
    const charsWithIndices = chars.map((char) => {
      const idx = charIndexCounter;
      charIndexCounter++;
      return { char, idx };
    });
    // Count the separating space as a character index
    const spaceIdx = charIndexCounter;
    charIndexCounter++;
    return { word, charsWithIndices, spaceIdx };
  });

  const totalChars = charIndexCounter;

  return (
    <p ref={containerRef} className={className} style={style}>
      {wordsWithCharIndices.map((wordData, wIdx) => {
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {wordData.charsWithIndices.map((charData) => {
              const start = charData.idx / totalChars;
              const end = Math.min(1, start + 0.15);
              return (
                <Character
                  key={charData.idx}
                  char={charData.char}
                  start={start}
                  end={end}
                  progress={scrollYProgress}
                />
              );
            })}
            {/* Render space character separating words */}
            {wIdx < words.length - 1 && (
              <Character
                char=" "
                start={wordData.spaceIdx / totalChars}
                end={Math.min(1, wordData.spaceIdx / totalChars + 0.15)}
                progress={scrollYProgress}
              />
            )}
          </span>
        );
      })}
    </p>
  );
};

interface CharacterProps {
  char: string;
  start: number;
  end: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharacterProps> = ({ char, start, end, progress }) => {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block whitespace-pre">
      {/* Invisible placeholder for layout spacing */}
      <span className="opacity-0 select-none pointer-events-none">{char}</span>
      {/* Absolute positioned animated character */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 select-none pointer-events-none"
      >
        {char}
      </motion.span>
    </span>
  );
};
