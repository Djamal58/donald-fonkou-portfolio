'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ServiceSectionProps {
  title: string;
  description: string;
  icon: ReactNode;
  index: number;
  isRTL?: boolean;
}

export function ServiceSection({
  title,
  description,
  icon,
  index,
  isRTL = false,
}: ServiceSectionProps) {
  return (
    <motion.div
      className={`flex flex-col gap-6 border-b border-blue-400/20 px-6 py-16 md:flex-row md:items-center md:gap-12 md:px-12 md:py-24 ${
        isRTL ? 'flex-row-reverse' : ''
      }`}
      initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Icon */}
      <motion.div
        className="flex-shrink-0"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 text-accent-blue">
          {icon}
        </div>
      </motion.div>

      {/* Content */}
      <div className="flex-1">
        <motion.h3
          className="mb-3 text-2xl font-bold text-white md:text-3xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        >
          {title}
        </motion.h3>
        <motion.p
          className="text-gray-300 leading-relaxed md:text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
}
