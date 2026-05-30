import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function AnimatedText({ text, className = "", style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  // Setup scroll listener relative to element entry in viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  const words = text.split(" ");
  
  // Distribute indices over total characters for synchronized scrolling progress
  const totalChars = text.length;
  let charCounter = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wIdx) => {
        const characters = word.split("");
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
            {characters.map((char, cIdx) => {
              const globalIdx = charCounter;
              charCounter++;
              
              // Smooth out the reveal window by overlapping consecutive characters slightly
              const start = globalIdx / totalChars;
              const end = Math.min(1, (globalIdx + 2.5) / totalChars);
              const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

              return (
                <span key={cIdx} className="relative inline-block">
                  <span className="opacity-0 select-none">{char}</span>
                  <motion.span 
                    style={{ opacity }} 
                    className="absolute left-0 top-0 select-none"
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
