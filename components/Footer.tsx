'use client';

import { useLanguage } from '@/lib/LanguageContext';

export function Footer() {
  const { t, isRTL } = useLanguage();
  const footer = t.footer;

  return (
    <footer
      className="relative w-full border-t border-white/5 py-8"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 lg:flex-row lg:px-12">
        <p className="text-sm text-white/40">{footer.rights}</p>
        <p className="text-sm text-blue-200/40">{footer.crafted}</p>
      </div>
    </footer>
  );
}
