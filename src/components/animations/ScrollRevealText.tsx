import React from 'react';
import { motion, useInView } from 'framer-motion';

interface ScrollRevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
