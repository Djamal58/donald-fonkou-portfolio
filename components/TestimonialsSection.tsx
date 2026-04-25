'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { StaggerTestimonials } from './ui/stagger-testimonials';

export function TestimonialsSection() {
  const { t, isRTL } = useLanguage();
  const testimonials = t.testimonials;

  return (
    <section
      id="testimonials"
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4">
          <BlurIn>
            <h2 className="text-3xl font-medium text-white md:text-4xl lg:text-5xl">
              <SplitText text={testimonials.title} />
            </h2>
          </BlurIn>
          <BlurIn delay={0.2}>
            <p className="max-w-2xl text-lg text-white/70">{testimonials.subtitle}</p>
          </BlurIn>
        </div>
      </div>

      {/* Full-width testimonials carousel */}
      <StaggerTestimonials />
    </section>
  );
}
