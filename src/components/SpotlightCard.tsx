import type { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor: _spotlightColor = '',
  ...props
}: SpotlightCardProps) {
  void _spotlightColor;
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
