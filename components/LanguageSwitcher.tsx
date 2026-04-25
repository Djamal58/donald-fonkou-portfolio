'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [mounted, setMounted] = useState(false);

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  ];

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('language') || 'en';
    setCurrentLang(saved);
  }, []);

  const isRTL = currentLang === 'ar';

  const handleLanguageChange = (code: string) => {
    localStorage.setItem('language', code);
    setCurrentLang(code);
    setIsOpen(false);
    // Reload page to apply language
    window.location.reload();
  };

  if (!mounted) return null;

  const current = languages.find((l) => l.code === currentLang) || languages[0];

  return (
    <div className={`fixed ${isRTL ? 'left-6' : 'right-6'} top-6 z-50`}>
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Glassmorphic Container */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 rounded-full border border-blue-400/30 bg-dark-900/40 px-4 py-2 backdrop-blur-md transition-all hover:bg-dark-900/60 hover:border-blue-400/60 ${
            isRTL ? 'flex-row-reverse' : ''
          }`}
        >
          <Globe className="h-5 w-5 text-accent-blue" />
          <span className="text-sm font-medium text-white">{current.label}</span>
        </button>

        {/* Dropdown Menu */}
        <motion.div
          className={`absolute ${isRTL ? 'right-0' : 'left-0'} top-full mt-2 w-48 rounded-lg border border-blue-400/30 bg-dark-900/80 shadow-xl backdrop-blur-md ${
            isOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`block w-full px-4 py-2 text-left transition-colors hover:bg-blue-500/20 ${
                currentLang === lang.code
                  ? 'bg-accent-blue/20 text-accent-blue'
                  : 'text-gray-300 hover:text-white'
              } ${isRTL ? 'text-right' : ''}`}
            >
              <span className="mr-2">{lang.flag}</span>
              {lang.label}
            </button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
