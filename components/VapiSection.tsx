'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { Mic, Play } from 'lucide-react';

export function VapiSection() {
  const { t, isRTL } = useLanguage();
  const vapi = t.vapi;

  return (
    <section
      id="vapi"
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <BlurIn>
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-200/20 bg-blue-200/5">
              <Mic className="h-7 w-7 text-blue-200" />
            </div>
          </BlurIn>

          <div className="flex flex-col gap-4">
            <BlurIn delay={0.1}>
              <h2 className="text-3xl font-medium text-white md:text-4xl lg:text-5xl">
                <SplitText text={vapi.title} />
              </h2>
            </BlurIn>
            <BlurIn delay={0.2}>
              <p className="mx-auto max-w-2xl text-lg text-white/70">{vapi.subtitle}</p>
            </BlurIn>
          </div>

          <BlurIn delay={0.3}>
            <motion.button
              className="inline-flex items-center gap-2 rounded-full bg-blue-200/10 px-6 py-3 text-base font-medium text-blue-200 backdrop-blur-sm transition-colors hover:bg-blue-200/20 border border-blue-200/20"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Play className="h-4 w-4" />
              {vapi.cta}
            </motion.button>
          </BlurIn>

          <BlurIn delay={0.4}>
            <div className="mt-4 w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm">
              <p className="text-sm text-white/50 italic">{vapi.placeholder}</p>
            </div>
          </BlurIn>
        </div>
      </div>
    </section>
  );
}
