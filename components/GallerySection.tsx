'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { ImageIcon } from 'lucide-react';

const resinArtworks = [
  { id: 1, title: 'Midnight Ocean', color: '#0a1628' },
  { id: 2, title: 'Aurora Resin', color: '#1a0a2e' },
  { id: 3, title: 'Desert Mirage', color: '#2e1a0a' },
  { id: 4, title: 'Neon Pulse', color: '#0a2e1a' },
  { id: 5, title: 'Celestial Depth', color: '#0a1a2e' },
  { id: 6, title: 'Golden Flow', color: '#2e2a0a' },
];

export function GallerySection() {
  const { t, isRTL } = useLanguage();
  const gallery = t.gallery;

  return (
    <section
      id="gallery"
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4">
          <BlurIn>
            <h2 className="text-3xl font-medium text-white md:text-4xl lg:text-5xl">
              <SplitText text={gallery.title} />
            </h2>
          </BlurIn>
          <BlurIn delay={0.2}>
            <p className="max-w-2xl text-lg text-white/70">{gallery.subtitle}</p>
          </BlurIn>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resinArtworks.map((art, idx) => (
            <motion.div
              key={art.id}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className="absolute inset-0 opacity-40 transition-opacity group-hover:opacity-60"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${art.color}, transparent 70%)`,
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <ImageIcon className="h-5 w-5 text-white/40" />
                </div>
                <p className="text-sm font-medium text-white/60">{art.title}</p>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070612] to-transparent opacity-60" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
