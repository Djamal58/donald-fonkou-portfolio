'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface ScrollExpandMediaProps {
  title: string;
  date: string;
  scrollToExpand: string;
  bgImageSrc?: string;
  mediaSrc?: string;
  children?: ReactNode;
}

export function ScrollExpandMedia({
  title,
  date,
  scrollToExpand,
  bgImageSrc = 'https://images.unsplash.com/photo-1618005182384-a83a8e7b7fbe?w=1600&h=900&fit=crop',
  mediaSrc,
  children,
}: ScrollExpandMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [1, 0.8, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0]);
  const sectionY = useTransform(scrollYProgress, [0.3, 1], [100, 0]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${bgImageSrc})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: opacity,
            scale: scale,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/20 via-dark-900/50 to-dark-900/90" />
        </motion.div>

        {/* Media Element (Video or Image) */}
        {mediaSrc && (
          <motion.div
            className="absolute inset-0 z-0"
            style={{
              opacity: videoOpacity,
            }}
          >
            <video
              src={mediaSrc}
              autoPlay
              muted
              loop
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-900/40 via-dark-900/60 to-dark-900/90" />
          </motion.div>
        )}

        {/* Content */}
        <motion.div
          className="relative z-10 flex h-full flex-col items-center justify-center text-center"
          style={{ y }}
        >
          <motion.h1
            className="mb-4 text-6xl font-bold text-white md:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {title}
          </motion.h1>
          
          <motion.p
            className="mb-8 text-xl text-blue-200 md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {date}
          </motion.p>

          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p className="text-sm uppercase tracking-widest text-gray-400">
              {scrollToExpand}
            </p>
            <motion.svg
              className="h-8 w-8 text-accent-blue"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </motion.svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Expandable Content Sections */}
      <motion.div
        className="relative z-20 w-full bg-dark-900"
        style={{
          y: sectionY,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
