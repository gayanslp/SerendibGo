import { ArrowLeft, Compass } from 'lucide-react';
import Button from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';

export default function ModulePlaceholderPage({ titleKey, phaseLabel }) {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-sand-200 bg-white p-10 text-center shadow-[var(--shadow-card)] sm:p-14">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ocean-50 text-ocean-900">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
          {phaseLabel}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ocean-950">
          {t(titleKey)}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ocean-900/75 leading-relaxed">
          {t('common.comingSoonPhase')}
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('common.backHome')}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
