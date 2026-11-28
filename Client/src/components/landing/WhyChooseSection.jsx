import { Accessibility, Compass, Languages, Map } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';

const FEATURE_CONFIG = [
  {
    key: 'aiItineraries',
    icon: Compass,
    iconWrap: 'bg-ocean-100 text-ocean-800',
  },
  {
    key: 'accessibilityFirst',
    icon: Accessibility,
    iconWrap: 'bg-tropical-100 text-tropical-700',
  },
  {
    key: 'interactiveMaps',
    icon: Map,
    iconWrap: 'bg-cinnamon-100 text-cinnamon-600',
  },
  {
    key: 'multilingual',
    icon: Languages,
    iconWrap: 'bg-ocean-100 text-ocean-800',
  },
];

export default function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-sand-200/80 bg-sand-100/75 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('whyChoose.eyebrow')}
          title={t('whyChoose.title')}
          subtitle={t('whyChoose.subtitle')}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CONFIG.map(({ key, icon: Icon, iconWrap }) => (
            <div
              key={key}
              className="flex flex-col rounded-3xl border border-sand-200/90 bg-sand-50 p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconWrap}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-ocean-950 leading-snug">
                {t(`whyChoose.items.${key}.title`)}
              </h3>

              <p className="mt-3 text-sm text-ocean-900/75 leading-relaxed">
                {t(`whyChoose.items.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
