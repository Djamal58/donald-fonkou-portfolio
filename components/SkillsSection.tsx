'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { Palette, Bot, Blocks } from 'lucide-react';

const categoryIcons = [Palette, Bot, Blocks];

export function SkillsSection() {
  const { t, isRTL } = useLanguage();
  const skills = t.skills;

  return (
    <section
      id="skills"
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4">
          <BlurIn>
            <h2 className="text-3xl font-medium text-white md:text-4xl lg:text-5xl">
              <SplitText text={skills.title} />
            </h2>
          </BlurIn>
          <BlurIn delay={0.2}>
            <p className="max-w-2xl text-lg text-white/70">{skills.subtitle}</p>
          </BlurIn>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {skills.categories.map((cat, idx) => {
            const Icon = categoryIcons[idx] || Palette;
            return (
              <motion.div
                key={cat.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition-colors hover:border-blue-200/30 hover:bg-white/[0.04]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-200/10">
                    <Icon className="h-5 w-5 text-blue-200" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80 backdrop-blur-sm transition-colors hover:border-blue-200/30 hover:text-blue-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
