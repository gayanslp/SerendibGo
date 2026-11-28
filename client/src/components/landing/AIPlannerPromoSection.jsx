import {
  ArrowRight,
  Calendar,
  Check,
  Coins,
  Languages,
  MessageSquare,
  Route,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';

export default function AIPlannerPromoSection() {
  const { t } = useLanguage();
  const features = t('aiPromo.features');

  return (
    <section className="bg-sand-50 pb-24 pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-ocean-900 text-sand-50 shadow-[var(--shadow-floating)] border border-ocean-800">
          <div className="grid grid-cols-1 items-center gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
            {/* Left narrative */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-tropical-400/35 bg-ocean-800/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-200">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('aiPromo.eyebrow')}</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-semibold text-sand-50 sm:text-4xl leading-tight">
                {t('aiPromo.title')}
              </h2>

              <p className="mt-4 max-w-2xl text-base text-sand-100/85 leading-relaxed">
                {t('aiPromo.subtitle')}
              </p>

              {Array.isArray(features) && (
                <ul className="mt-6 space-y-3">
                  {features.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-sand-100/90"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tropical-600/30 text-tropical-300 ring-1 ring-tropical-400/40">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button to="/trip-planner" variant="tropical" size="lg">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t('aiPromo.cta')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button to="/assistant" variant="outlineLight" size="lg">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{t('aiPromo.secondaryCta')}</span>
                </Button>
              </div>
            </div>

            {/* Right structured capability card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-sand-50 p-6 text-ocean-950 shadow-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-sand-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ocean-900 text-sand-50">
                      <Route className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-tropical-700">
                        {t('nav.planner')}
                      </p>
                      <p className="text-xs text-ocean-900/65">
                        {t('aiPromo.previewLabel')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-3.5">
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ocean-900/80">
                      <Calendar className="h-4 w-4 text-tropical-600" aria-hidden="true" />
                      {t('aiPromo.previewItems.duration')}
                    </span>
                    <span className="text-sm font-semibold text-ocean-950">
                      {t('aiPromo.previewItems.durationVal')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-3.5">
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ocean-900/80">
                      <Coins className="h-4 w-4 text-tropical-600" aria-hidden="true" />
                      {t('aiPromo.previewItems.budget')}
                    </span>
                    <span className="text-sm font-semibold text-ocean-950">
                      {t('aiPromo.previewItems.budgetVal')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-3.5">
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ocean-900/80">
                      <Languages className="h-4 w-4 text-tropical-600" aria-hidden="true" />
                      {t('aiPromo.previewItems.languages')}
                    </span>
                    <span className="text-sm font-semibold text-ocean-950">
                      {t('aiPromo.previewItems.languagesVal')}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <Button to="/trip-planner" variant="primary" size="md" className="w-full">
                    <span>{t('aiPromo.cta')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
