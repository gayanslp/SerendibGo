import {
  Accessibility,
  ArrowRight,
  Compass,
  Landmark,
  Map,
  MessageSquare,
  Mountain,
  Palmtree,
  Search,
  Sparkles,
  Trees,
  Waves,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DestinationCard from '../components/destinations/DestinationCard';
import ServiceCard from '../components/services/ServiceCard';
import Button from '../components/ui/Button';
import {
  DestinationCardSkeleton,
  EmptyState,
  ErrorState,
} from '../components/ui/FeedbackStates';
import SectionHeader from '../components/ui/SectionHeader';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { useDestinations } from '../hooks/useDestinations';
import { useServices } from '../hooks/useServices';
import { TRAVEL_CATEGORIES } from '../utils/tourismConstants';

const CATEGORY_ICONS = {
  Heritage: Landmark,
  'Hill Country': Mountain,
  Beach: Waves,
  Wildlife: Trees,
  Cultural: Compass,
  Wellness: Palmtree,
};

function getTimeOfDayGreetingKey() {
  const hour = new Date().getHours();
  if (hour < 12) return 'dashboard.greetings.morning';
  if (hour < 17) return 'dashboard.greetings.afternoon';
  return 'dashboard.greetings.evening';
}

export default function DashboardPage() {
  const { t } = useLanguage();
  const { setSearchQuery } = useApp();
  const navigate = useNavigate();

  const [quickQuery, setQuickQuery] = useState('');
  const [searchError, setSearchError] = useState('');

  const {
    destinations,
    loading: destLoading,
    error: destError,
    refetch: refetchDestinations,
  } = useDestinations({ limit: 6 });

  const {
    services,
    loading: servicesLoading,
    error: servicesError,
    refetch: refetchServices,
  } = useServices({ limit: 6 });

  const handleQuickSearch = (event) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    if (!trimmed) {
      setSearchError(t('hero.searchValidationError'));
      return;
    }
    setSearchError('');
    setSearchQuery(trimmed);
    navigate(`/destinations?q=${encodeURIComponent(trimmed)}`);
  };

  const quickTools = [
    {
      to: '/trip-planner',
      icon: Sparkles,
      title: t('dashboard.quickActions.plannerTitle'),
      desc: t('dashboard.quickActions.plannerDesc'),
      accent: 'bg-tropical-50 text-tropical-700 border-tropical-200/80',
    },
    {
      to: '/accessibility',
      icon: Accessibility,
      title: t('dashboard.quickActions.accessibilityTitle'),
      desc: t('dashboard.quickActions.accessibilityDesc'),
      accent: 'bg-ocean-50 text-ocean-800 border-ocean-200/80',
    },
    {
      to: '/map',
      icon: Map,
      title: t('dashboard.quickActions.mapTitle'),
      desc: t('dashboard.quickActions.mapDesc'),
      accent: 'bg-cinnamon-50 text-cinnamon-600 border-cinnamon-100',
    },
    {
      to: '/assistant',
      icon: MessageSquare,
      title: t('dashboard.quickActions.assistantTitle'),
      desc: t('dashboard.quickActions.assistantDesc'),
      accent: 'bg-sand-100 text-ocean-900 border-sand-200',
    },
  ];

  return (
    <div className="bg-sand-50">
      {/* Personalized Welcome Banner */}
      <section className="border-b border-sand-200/80 bg-sand-100/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 animate-fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
                {t('dashboard.eyebrow')}
              </p>
              <h1 className="mt-2.5 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl lg:text-[2.75rem] leading-tight">
                {t(getTimeOfDayGreetingKey())}
              </h1>
              <p className="mt-3 max-w-2xl text-base text-ocean-900/75 leading-relaxed">
                {t('dashboard.subtitle')}
              </p>

              {/* Quick discovery search */}
              <form
                onSubmit={handleQuickSearch}
                noValidate
                className="mt-6 max-w-xl"
              >
                <div className="flex flex-col gap-2 rounded-2xl border border-sand-200 bg-white p-2 shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
                  <div className="relative flex flex-1 items-center">
                    <Search
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-ocean-700/70"
                      aria-hidden="true"
                    />
                    <input
                      id="dashboard-quick-search"
                      name="dashboardSearch"
                      type="search"
                      value={quickQuery}
                      onChange={(e) => {
                        setQuickQuery(e.target.value);
                        if (searchError && e.target.value.trim()) setSearchError('');
                      }}
                      placeholder={t('dashboard.quickSearchPlaceholder')}
                      aria-label={t('dashboard.quickSearchPlaceholder')}
                      aria-invalid={Boolean(searchError)}
                      className="w-full rounded-xl bg-transparent py-2.5 pl-10 pr-3 text-sm text-ocean-950 placeholder:text-ocean-900/50 focus:outline-none"
                    />
                  </div>
                  <Button type="submit" variant="primary" size="sm" className="py-2.5 px-5">
                    <span>{t('common.search')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
                {searchError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-cinnamon-600">
                    {searchError}
                  </p>
                )}
              </form>
            </div>

            {/* Quick AI Trip Planner Launch Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-ocean-900 p-7 text-sand-50 shadow-[var(--shadow-card-hover)] border border-ocean-800">
                <div className="inline-flex items-center gap-2 rounded-full bg-ocean-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('dashboard.plannerBannerEyebrow')}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-snug">
                  {t('dashboard.plannerBannerTitle')}
                </h2>
                <p className="mt-2.5 text-sm text-sand-100/80 leading-relaxed">
                  {t('dashboard.plannerBannerDesc')}
                </p>
                <div className="mt-6">
                  <Button to="/trip-planner" variant="tropical" size="md" className="w-full sm:w-auto">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{t('dashboard.plannerBannerCta')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Smart Travel Tools Quick Launch Bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickTools.map(({ to, icon: Icon, title, desc, accent }) => (
              <Link
                key={to}
                to={to}
                className="group flex items-start gap-4 rounded-2xl border border-sand-200/90 bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold text-ocean-950 group-hover:text-tropical-700 transition-colors">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs text-ocean-900/70 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('dashboard.categoriesEyebrow')}
          title={t('dashboard.categoriesTitle')}
          subtitle={t('dashboard.categoriesSubtitle')}
        />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {TRAVEL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Compass;
            return (
              <Link
                key={cat.id}
                to={`/destinations?category=${encodeURIComponent(cat.id)}`}
                className="group flex flex-col items-start justify-between rounded-2xl border border-sand-200/90 bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-tropical-300 hover:shadow-[var(--shadow-card-hover)]"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${cat.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-4 text-sm font-semibold text-ocean-950 group-hover:text-tropical-700 transition-colors leading-snug">
                  {t(cat.labelKey)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Destinations & Discovery */}
      <section className="border-t border-sand-200/70 bg-sand-100/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('dashboard.discoveryEyebrow')}
            title={t('dashboard.discoveryTitle')}
            subtitle={t('dashboard.discoverySubtitle')}
            action={
              <Button to="/destinations" variant="outline" size="md">
                <span>{t('dashboard.exploreAllCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-10">
            {destLoading ? (
              <DestinationCardSkeleton count={3} />
            ) : destError ? (
              <ErrorState
                title={t('popular.errorTitle')}
                description={t('popular.errorDescription')}
                errorDetail={
                  destError.isNetworkError
                    ? t('popular.networkErrorDetail')
                    : destError.message
                }
                onRetry={refetchDestinations}
                retryLabel={t('common.retry')}
              />
            ) : destinations.length === 0 ? (
              <EmptyState
                title={t('popular.emptyTitle')}
                description={t('popular.emptyDescription')}
                action={
                  <Button to="/destinations" variant="primary" size="md">
                    <span>{t('dashboard.exploreAllCta')}</span>
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {destinations.slice(0, 6).map((dest, idx) => (
                  <DestinationCard
                    key={dest.id ?? dest.destination_id ?? idx}
                    destination={dest}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Local Experiences & Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('dashboard.experiencesEyebrow')}
          title={t('dashboard.experiencesTitle')}
          subtitle={t('dashboard.experiencesSubtitle')}
        />

        <div className="mt-10">
          {servicesLoading ? (
            <DestinationCardSkeleton count={3} />
          ) : servicesError ? (
            <ErrorState
              title={t('dashboard.experiencesErrorTitle')}
              description={t('dashboard.experiencesErrorDesc')}
              errorDetail={
                servicesError.isNetworkError
                  ? t('popular.networkErrorDetail')
                  : servicesError.message
              }
              onRetry={refetchServices}
              retryLabel={t('common.retry')}
            />
          ) : services.length === 0 ? (
            <EmptyState
              title={t('dashboard.experiencesEmptyTitle')}
              description={t('dashboard.experiencesEmptyDesc')}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 6).map((service, idx) => (
                <ServiceCard
                  key={service.id ?? service.service_id ?? idx}
                  service={service}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
