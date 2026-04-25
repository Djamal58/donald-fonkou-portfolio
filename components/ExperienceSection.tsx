'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { TrendingUp, MapPin, Calendar } from 'lucide-react';

export function ExperienceSection() {
  const { t, isRTL } = useLanguage();
  const exp = t.experience;

  return (
    <section
      id="experience"
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4">
          <BlurIn>
            <h2 className="text-3xl font-medium text-white md:text-4xl lg:text-5xl">
              <SplitText text={exp.title} />
            </h2>
          </BlurIn>
          <BlurIn delay={0.2}>
            <p className="max-w-2xl text-lg text-white/70">{exp.subtitle}</p>
          </BlurIn>
        </div>

        {/* Key Achievement Banner */}
        <BlurIn delay={0.3}>
          <motion.div
            className="mb-16 flex items-center gap-4 rounded-2xl border border-blue-200/20 bg-blue-200/5 px-6 py-5 backdrop-blur-sm"
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-200/20">
              <TrendingUp className="h-6 w-6 text-blue-200" />
            </div>
            <div>
              <p className="text-sm text-blue-200/80">{isRTL ? 'إنجاز رئيسي' : 'Key Achievement'}</p>
              <p className="text-xl font-semibold text-blue-200">{exp.keyAchievement}</p>
            </div>
          </motion.div>
        </BlurIn>

        {/* Companies */}
        <div className="flex flex-col gap-12">
          {exp.companies.map((company, idx) => (
            <motion.div
              key={company.name}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.04]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <h3 className="text-xl font-semibold text-white md:text-2xl">{company.name}</h3>
                <div className={`flex flex-wrap items-center gap-4 text-sm text-white/60 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {company.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {company.period}
                  </span>
                </div>
              </div>
              <p className="mb-4 text-base font-medium text-blue-200/90">{company.role}</p>
              <ul className={`flex flex-col gap-2 ${isRTL ? 'pr-4' : 'pl-4'}`}>
                {company.achievements.map((ach, i) => (
                  <li key={i} className="relative text-white/70">
                    <span className={`absolute top-[0.6em] h-1.5 w-1.5 rounded-full bg-blue-200/60 ${isRTL ? 'right-[-1rem]' : 'left-[-1rem]'}`} />
                    {ach}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
