import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  Lightbulb,
  MapPin,
  MessageSquare,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import AccessibilityDetailPanel from '../components/destinations/AccessibilityDetailPanel';
import DestinationMiniMap from '../components/destinations/DestinationMiniMap';
import ServiceCard from '../components/services/ServiceCard';
import Button from '../components/ui/Button';
import { ErrorState } from '../components/ui/FeedbackStates';
import StatusBadge from '../components/ui/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { useDestinationDetails } from '../hooks/useDestinationDetails';
import {
  extractAccessibilityInfo,
  extractCoordinates,
  parseStringList,
} from '../utils/destinationUtils';

function DetailsLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-pulse" role="status">
      <div className="h-5 w-48 rounded bg-sand-200" />
      <div className="mt-6 h-80 w-full rounded-3xl bg-sand-200/80 sm:h-96" />
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="h-44 rounded-3xl bg-white border border-sand-200" />
          <div className="h-64 rounded-3xl bg-white border border-sand-200" />
        </div>
        <div className="space-y-6 lg:col-span-4">
          <div className="h-56 rounded-3xl bg-white border border-sand-200" />
        </div>
      </div>
    </div>
  );
}

export default function DestinationDetailsPage() {
  const { id } = useParams();
  const { t } = useLanguage();

  const {
    destination,
    accessibility,
    nearbyServices,
    loading,
    error,
    accessibilityError,
    servicesError,
    refetch,
  } = useDestinationDetails(id);

  if (loading) {
    return (
      <div className="bg-sand-50 min-h-[75vh]">
        <p className="sr-only">{t('details.loadingText')}</p>
        <DetailsLoadingSkeleton />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="bg-sand-50 min-h-[75vh]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-medium text-ocean-800 hover:text-tropical-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('details.backToExplorer')}</span>
          </Link>

          <div className="mt-8">
            <ErrorState
              title={t('details.errorTitle')}
              description={t('details.errorDescription')}
              errorDetail={
                error?.isNetworkError
                  ? t('popular.networkErrorDetail')
                  : error?.message
              }
              onRetry={refetch}
              retryLabel={t('common.retry')}
            />
          </div>
        </div>
      </div>
    );
  }

  const name = destination.name || destination.title || 'Destination';
  const district =
    destination.district ||
    destination.province ||
    destination.location ||
    t('popular.districtFallback');
  const category = destination.category || destination.type || null;
  const description =
    destination.description ||
    destination.long_description ||
    destination.short_description ||
    '';
  const imageUrl =
    destination.image_url || destination.image || destination.cover_image || null;

  const accessibilityInfo = extractAccessibilityInfo(destination, accessibility);
  const coordinates = extractCoordinates(destination);
  const facilities = parseStringList(
    destination.facilities || destination.available_facilities || destination.amenities
  );
  const travelTips = parseStringList(
    destination.travel_tips || destination.tips || destination.visitor_tips
  );

  const budgetDisplay =
    destination.budget_level ||
    (destination.estimated_cost
      ? `${t('common.lkr')} ${Number(destination.estimated_cost).toLocaleString()}`
      : destination.entry_fee
        ? `${t('common.lkr')} ${Number(destination.entry_fee).toLocaleString()}`
        : null);

  return (
    <div className="bg-sand-50 pb-20">
      {/* Top Breadcrumb + Large Editorial Hero Image */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-sm font-medium text-ocean-800 hover:text-tropical-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('details.backToExplorer')}</span>
        </Link>

        <div className="relative mt-5 overflow-hidden rounded-[2rem] border border-sand-200 bg-ocean-950 shadow-[var(--shadow-card-hover)]">
          {imageUrl ? (
            <div className="relative h-72 sm:h-96 lg:h-[28rem] w-full">
              <img
                src={imageUrl}
                alt={name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-ocean-950/50" aria-hidden="true" />
            </div>
          ) : (
            <div className="flex h-64 sm:h-80 w-full flex-col items-center justify-center bg-ocean-900 text-sand-200/70">
              <Compass className="h-12 w-12" aria-hidden="true" />
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 text-sand-50">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-950/75 px-3.5 py-1 text-xs font-medium text-sand-100 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-tropical-300" aria-hidden="true" />
                <span>{district}</span>
              </span>
              {category && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-950/75 px-3.5 py-1 text-xs font-medium text-sand-100 backdrop-blur-sm">
                  <Tag className="h-3.5 w-3.5 text-tropical-300" aria-hidden="true" />
                  <span>{category}</span>
                </span>
              )}
              <StatusBadge status={accessibilityInfo.verificationStatus} size="md" />
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold text-sand-50 sm:text-5xl leading-tight">
              {name}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Main Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Overview */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-ocean-950">
                {t('details.overviewTitle')}
              </h2>
              <p className="mt-4 text-base text-ocean-900/80 leading-relaxed whitespace-pre-line">
                {description}
              </p>
            </div>

            {/* Accessibility & Verification Panel */}
            <AccessibilityDetailPanel
              accessibilityInfo={accessibilityInfo}
              hasDedicatedError={Boolean(accessibilityError)}
            />

            {/* Available Facilities */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-ocean-950">
                {t('details.facilitiesTitle')}
              </h2>
              {facilities.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {facilities.map((facility, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-2xl border border-sand-200/80 bg-sand-50 px-4 py-3 text-sm text-ocean-950"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-tropical-600"
                        aria-hidden="true"
                      />
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-ocean-900/70">
                  {t('details.noFacilitiesRecorded')}
                </p>
              )}
            </div>

            {/* Location & Map */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold text-ocean-950">
                  {t('details.locationMapTitle')}
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ocean-700">
                  <MapPin className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
                  <span>{district}</span>
                </span>
              </div>

              <DestinationMiniMap
                name={name}
                district={district}
                coordinates={coordinates}
              />
            </div>

            {/* Travel Tips */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cinnamon-50 text-cinnamon-600">
                  <Lightbulb className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-semibold text-ocean-950">
                  {t('details.travelTipsTitle')}
                </h2>
              </div>

              {travelTips.length > 0 ? (
                <ul className="mt-5 space-y-3">
                  {travelTips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl bg-sand-50 px-4 py-3 text-sm text-ocean-900/85 border border-sand-200/70"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ocean-900 text-[11px] font-semibold text-sand-50">
                        {idx + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-ocean-900/70">
                  {t('details.noTipsRecorded')}
                </p>
              )}
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Visitor Essentials Card */}
              <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)]">
                <h2 className="font-display text-xl font-semibold text-ocean-950">
                  {t('details.quickFactsTitle')}
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                    <dt className="inline-flex items-center gap-2 text-ocean-900/70">
                      <MapPin className="h-4 w-4 text-tropical-600 shrink-0" aria-hidden="true" />
                      <span>{t('details.districtLabel')}</span>
                    </dt>
                    <dd className="font-semibold text-ocean-950 text-right">{district}</dd>
                  </div>

                  {category && (
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="inline-flex items-center gap-2 text-ocean-900/70">
                        <Tag className="h-4 w-4 text-tropical-600 shrink-0" aria-hidden="true" />
                        <span>{t('details.categoryLabel')}</span>
                      </dt>
                      <dd className="font-semibold text-ocean-950 text-right">{category}</dd>
                    </div>
                  )}

                  {budgetDisplay && (
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="inline-flex items-center gap-2 text-ocean-900/70">
                        <Coins className="h-4 w-4 text-tropical-600 shrink-0" aria-hidden="true" />
                        <span>{t('details.budgetLabel')}</span>
                      </dt>
                      <dd className="font-semibold text-ocean-950 text-right">{budgetDisplay}</dd>
                    </div>
                  )}

                  {destination.best_time_to_visit && (
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="inline-flex items-center gap-2 text-ocean-900/70">
                        <Calendar className="h-4 w-4 text-tropical-600 shrink-0" aria-hidden="true" />
                        <span>{t('details.bestTimeLabel')}</span>
                      </dt>
                      <dd className="font-semibold text-ocean-950 text-right">
                        {destination.best_time_to_visit}
                      </dd>
                    </div>
                  )}

                  {destination.opening_hours && (
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="inline-flex items-center gap-2 text-ocean-900/70">
                        <Clock className="h-4 w-4 text-tropical-600 shrink-0" aria-hidden="true" />
                        <span>{t('details.openingHoursLabel')}</span>
                      </dt>
                      <dd className="font-semibold text-ocean-950 text-right">
                        {destination.opening_hours}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Action CTAs */}
                <div className="mt-6 space-y-2.5">
                  <Button
                    to={`/trip-planner?destination=${encodeURIComponent(name)}`}
                    variant="tropical"
                    size="md"
                    className="w-full"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{t('details.planTripHere')}</span>
                  </Button>
                  <Button
                    to={`/assistant?topic=${encodeURIComponent(name)}`}
                    variant="secondary"
                    size="md"
                    className="w-full"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{t('details.askAiAboutPlace')}</span>
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Nearby Tourism Services */}
        <div className="mt-14 border-t border-sand-200 pt-12">
          <h2 className="font-display text-2xl font-semibold text-ocean-950 sm:text-3xl">
            {t('details.nearbyServicesTitle')}
          </h2>

          <div className="mt-6">
            {servicesError ? (
              <p className="rounded-2xl border border-sand-200 bg-white px-5 py-4 text-sm text-ocean-900/75">
                {t('details.nearbyServicesError')}
              </p>
            ) : nearbyServices.length === 0 ? (
              <p className="rounded-2xl border border-sand-200 bg-white px-5 py-6 text-sm text-ocean-900/75">
                {t('details.nearbyServicesEmpty')}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {nearbyServices.map((service, idx) => (
                  <ServiceCard
                    key={service.id ?? service.service_id ?? idx}
                    service={service}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
