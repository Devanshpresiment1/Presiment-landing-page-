import React from 'react';
import { motion, useInView } from 'framer-motion';

export interface TextSegment {
  text: string;
  isSerifItalic?: boolean;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
  delay?: number;
}

export const WordsPullUpMultiStyle: React.FC<WordsPullUpMultiStyleProps> = ({
  segments,
  className = '',
  delay = 0,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  // Flatten segments into individual word objects with formatting flags
  const allWords = segments.flatMap((segment) => {
    return segment.text.split(' ').map((word) => ({
      word,
      isSerifItalic: segment.isSerifItalic,
      customClass: segment.className || '',
    }));
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 28, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.2, 0.65, 0.3, 0.9] as const,
      },
    },
  };

  return (
    <motion.span
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`inline-flex flex-wrap items-baseline gap-x-[0.28em] gap-y-[0.1em] ${className}`}
    >
      {allWords.map((item, index) => (
        <motion.span
          key={`${item.word}-${index}`}
          variants={wordVariants}
          className={`inline-block ${
            item.isSerifItalic ? 'font-serif italic font-normal text-[#7A0026]' : 'font-sans font-bold'
          } ${item.customClass}`}
        >
          {item.word}
        </motion.span>
      ))}
    </motion.span>
  );
};
