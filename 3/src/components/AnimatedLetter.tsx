import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedLetterProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

export function AnimatedLetter({ char, index, total, progress }: AnimatedLetterProps) {
  const charProgress = index / total;
  
  // Staggering range as requested: [charProgress - 0.1, charProgress + 0.05]
  // Clamped between 0 and 1 to prevent out-of-bound errors in useTransform
  const rangeStart = Math.max(0, charProgress - 0.1);
  const rangeEnd = Math.min(1, charProgress + 0.05);
  
  // Handle edge case where start and end are equal to prevent division by zero in interpolation
  const safeRangeEnd = rangeEnd === rangeStart ? rangeStart + 0.001 : rangeEnd;

  const opacity = useTransform(
    progress, 
    [rangeStart, safeRangeEnd], 
    [0.2, 1]
  );

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

interface ScrollRevealParagraphProps {
  text: string;
  className?: string;
}

export function ScrollRevealParagraph({ text, className = '' }: ScrollRevealParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = text.split('');

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`}>
      {characters.map((char, index) => (
        <AnimatedLetter
          key={index}
          char={char === ' ' ? '\u00A0' : char}
          index={index}
          total={characters.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}
