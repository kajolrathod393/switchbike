import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  className?: string;
  duration?: number;
  once?: boolean;
}

const dirVariants = {
  up:    { hidden: { y: 48, opacity: 0 },  visible: { y: 0, opacity: 1 } },
  down:  { hidden: { y: -48, opacity: 0 }, visible: { y: 0, opacity: 1 } },
  left:  { hidden: { x: -48, opacity: 0 }, visible: { x: 0, opacity: 1 } },
  right: { hidden: { x: 48, opacity: 0 },  visible: { x: 0, opacity: 1 } },
  scale: { hidden: { scale: 0.88, opacity: 0 }, visible: { scale: 1, opacity: 1 } },
};

export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  duration = 0.7,
  once = true,
}: RevealProps) {
  const variants = dirVariants[direction];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
