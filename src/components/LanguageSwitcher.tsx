'use client';

import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const langs: { code: 'en' | 'fr' | 'ar'; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'عربي' },
  ];

  return (
    <div className="fixed top-8 right-8 z-50 flex gap-2">
      {langs.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={cn(
            "px-3 py-1 text-sm font-medium transition-all duration-300 rounded-full border",
            language === lang.code
              ? "bg-medical-cyan text-medical-navy border-medical-cyan shadow-[0_0_15px_rgba(34,211,238,0.5)]"
              : "bg-medical-glass text-slate-400 border-medical-glass-border hover:border-medical-cyan/50"
          )}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
