import {
  Accessibility,
  ArrowRight,
  Bath,
  Car,
  MoveUpRight,
  ShieldCheck,
} from 'lucide-react';
import accessibleImage from '../../assets/images/accessible-travel.jpg';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import StatusBadge from '../ui/StatusBadge';

const TRACKED_FACILITIES = [
  { key: 'wheelchair', icon: Accessibility },
  { key: 'restrooms', icon: Bath },
  { key: 'ramps', icon: MoveUpRight },
  { key: 'parking', icon: Car },
];

const VERIFICATION_TIERS = [
  { status: 'verified', i18nKey: 'verified' },
  { status: 'partially_verified', i18nKey: 'partiallyVerified' },
  { status: 'not_verified', i18nKey: 'notVerified' },
];

export default function AccessibilitySpotlightSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-sand-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial visual + tracked facilities card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-sand-200 bg-sand-100 shadow-[var(--shadow-card-hover)]">
              <img
                src={accessibleImage}
                alt={t('accessibilitySection.imageAlt')}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-5 rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t('accessibilitySection.checklistTitle')}</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TRACKED_FACILITIES.map(({ key, icon: Icon }) => (
                  <div
                    key={key}
                    className="flex items-center gap-2.5 rounded-2xl bg-sand-50 px-3.5 py-2.5 text-sm font-medium text-ocean-900 border border-sand-200/70"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-tropical-600" aria-hidden="true" />
                    <span>{t(`accessibilitySection.checklist.${key}`)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transparent verification narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
              {t('accessibilitySection.eyebrow')}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl leading-tight">
              {t('accessibilitySection.title')}
            </h2>
            <p className="mt-4 text-base text-ocean-900/75 leading-relaxed">
              {t('accessibilitySection.subtitle')}
            </p>

            {/* Three-tier verification honesty cards */}
            <div className="mt-7 space-y-3.5">
              {VERIFICATION_TIERS.map(({ status, i18nKey }) => (
                <div
                  key={status}
                  className="rounded-2xl border border-sand-200/90 bg-white p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={status} size="md" />
                  </div>
                  <p className="mt-2 text-sm text-ocean-900/75 leading-relaxed">
                    {t(`accessibilitySection.statuses.${i18nKey}.description`)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button to="/accessibility" variant="primary" size="lg">
                <Accessibility className="h-4 w-4" aria-hidden="true" />
                <span>{t('accessibilitySection.cta')}</span>
              </Button>
              <Button to="/destinations" variant="secondary" size="lg">
                <span>{t('accessibilitySection.exploreAccessibleCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
