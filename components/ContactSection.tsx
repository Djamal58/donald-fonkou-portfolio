'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { ArrowRight, Mail, MapPin, Clock, Phone } from 'lucide-react';

export function ContactSection() {
  const { t, isRTL } = useLanguage();
  const contact = t.contact;

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-24">
          {/* Left — Text */}
          <div className="flex flex-1 flex-col gap-6">
            <BlurIn>
              <h2 className="text-3xl font-medium text-white md:text-4xl lg:text-5xl">
                <SplitText text={contact.title} />
              </h2>
            </BlurIn>
            <BlurIn delay={0.15}>
              <p className="max-w-xl text-lg text-white/70">{contact.subtitle}</p>
            </BlurIn>
            <BlurIn delay={0.25}>
              <div className="mt-4 flex flex-col gap-3">
                <div className={`flex items-center gap-3 text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <MapPin className="h-4 w-4 text-blue-200" />
                  <span>{contact.location}</span>
                </div>
                <div className={`flex items-center gap-3 text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Mail className="h-4 w-4 text-blue-200" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-blue-200"
                  >
                    {contact.email}
                  </a>
                </div>
                <div className={`flex items-center gap-3 text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Phone className="h-4 w-4 text-blue-200" />
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="transition-colors hover:text-blue-200"
                  >
                    {contact.phone}
                  </a>
                </div>
                <div className={`flex items-center gap-3 text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Clock className="h-4 w-4 text-blue-200" />
                  <span>{contact.availability}</span>
                </div>
              </div>
            </BlurIn>
          </div>

          {/* Right — CTA Card */}
          <BlurIn delay={0.3}>
            <motion.div
              className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm lg:min-w-[360px]"
              whileHover={{ borderColor: 'rgba(191,219,254,0.2)' }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-lg text-white/80">
                {isRTL
                  ? 'ابدأ مشروعك القادم مع شريك يفهم التصميم الراقي والأتمتة الذكية.'
                  : 'Start your next project with a partner who understands high-end design and smart automation.'}
              </p>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(
                  'Project Inquiry — Donald Fonkou Portfolio'
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-medium text-[#070612] transition-colors hover:bg-gray-100"
              >
                {t.nav.bookCall}
                <ArrowRight className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
              </a>
            </motion.div>
          </BlurIn>
        </div>
      </div>
    </section>
  );
}
