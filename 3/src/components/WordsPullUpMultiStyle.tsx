import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
}

export default function WordsPullUpMultiStyle({ segments, className = '' }: WordsPullUpMultiStyleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  // Flatten segments into a flat list of words with their corresponding classNames
  const allWords: { word: string; className: string }[] = [];
  
  segments.forEach((segment) => {
    const words = segment.text.split(' ');
    words.forEach((word) => {
      // Avoid empty strings from multiple spaces
      if (word.length > 0) {
        allWords.push({
          word,
          className: segment.className || '',
        });
      }
    });
  });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as any,
        damping: 25,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {allWords.map((item, index) => (
        <motion.span
          key={index}
          variants={wordVariants}
          className={`inline-block mr-[0.25em] last:mr-0 whitespace-nowrap ${item.className}`}
        >
          {item.word}
        </motion.span>
      ))}
    </motion.div>
  );
}
