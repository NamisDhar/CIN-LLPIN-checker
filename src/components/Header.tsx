import { ShieldCheck, Lock } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onJumpToReference: () => void;
}

export function Header({ language, onLanguageChange, onJumpToReference }: HeaderProps) {
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#0F172A] transition-opacity hover:opacity-85"
          aria-label="FileSure CIN and LLPIN Checker Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] text-white shadow-xs">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-[17px] font-bold tracking-tight text-[#0F172A]">
              File<span className="text-[#1E3A8A]">Sure</span>
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2.5 sm:gap-4">
          <div
            className="hidden items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#475569] md:flex"
            title="All validation runs locally inside your browser. Zero identifiers leave your device."
          >
            <Lock className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2.2} />
            <span>{t.clientSideBadge}</span>
          </div>

          <div
            className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 text-xs font-medium"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
                language === 'en'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
                language === 'hi'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
              aria-pressed={language === 'hi'}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={onJumpToReference}
            className="hidden cursor-pointer text-sm font-medium text-[#475569] transition-colors hover:text-[#1E3A8A] sm:inline-block"
          >
            {t.formatGuide}
          </button>
        </div>
      </div>
    </header>
  );
}
