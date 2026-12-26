import { ArrowRight, Sparkles } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface EmptyStateProps {
  onLoadMixed: () => void;
  onLoadErrors: () => void;
  language?: Language;
}

export function EmptyState({ onLoadMixed, onLoadErrors, language = 'en' }: EmptyStateProps) {
  const t = TRANSLATIONS[language];

  return (
    <section className="rounded-xl border border-dashed border-[#CBD5E1] bg-white px-6 py-8 text-center sm:px-8 sm:py-10">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1E3A8A]">
        <Sparkles className="h-5 w-5" />
      </div>
      <h2 className="mt-3.5 text-base font-semibold text-[#0F172A] sm:text-lg">{t.emptyTitle}</h2>
      <p className="mx-auto mt-1.5 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-[15px]">
        {t.emptySubtitle}
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onLoadMixed}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <span>{t.trySampleList}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onLoadErrors}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
        >
          <span>{t.loadErrors}</span>
        </button>
      </div>
    </section>
  );
}
