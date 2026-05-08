import { motion, Variants } from 'framer-motion';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'span' | 'li';
  blur?: boolean;
};

export default function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
  as = 'div',
  blur = true,
}: Props) {
  const variants: Variants = {
    hidden: { opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
    },
  };

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </MotionTag>
  );
}
