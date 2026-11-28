import { Accessibility, RotateCcw, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import AccessibilityDestinationCard from '../components/accessibility/AccessibilityDestinationCard';
import AccessibilityFilterBar from '../components/accessibility/AccessibilityFilterBar';
import Button from '../components/ui/Button';
import {
  DestinationCardSkeleton,
  EmptyState,
  ErrorState,
} from '../components/ui/FeedbackStates';
import StatusBadge from '../components/ui/StatusBadge';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { useDestinations } from '../hooks/useDestinations';
import { extractAccessibilityInfo } from '../utils/destinationUtils';
import { SRI_LANKA_DISTRICTS } from '../utils/tourismConstants';

export default function AccessibilityAssistantPage() {
  const { t } = useLanguage();
  const { selectedAccessibilityFilters, setSelectedAccessibilityFilters } = useApp();

  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('');

  const { destinations, loading, error, refetch } = useDestinations();

  const districtOptions = useMemo(() => {
    const set = new Set(SRI_LANKA_DISTRICTS);
    destinations.forEach((d) => {
      if (d?.district) set.add(d.district);
      if (d?.region) set.add(d.region);
    });
    return Array.from(set).sort();
  }, [destinations]);

  // Honest live summary counts from fetched destinations only
  const summaryStats = useMemo(() => {
    const counts = {
      total: destinations.length,
      verified: 0,
      partially_verified: 0,
      not_verified: 0,
    };
    destinations.forEach((dest) => {
      const info = extractAccessibilityInfo(dest);
      counts[info.verificationStatus] += 1;
    });
    return counts;
  }, [destinations]);

  const filteredDestinations = useMemo(() => {
    const q = query.trim().toLowerCase();
    const dFilter = district.trim().toLowerCase();

    return destinations.filter((dest) => {
      const access = extractAccessibilityInfo(dest);

      if (q) {
        const haystack = [
          dest.name,
          dest.title,
          dest.district,
          dest.region,
          dest.province,
          dest.description,
          access.notes,
          access.facilityDetails?.washrooms,
          access.facilityDetails?.parking,
          access.facilityDetails?.steps,
          access.facilityDetails?.firstAid,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (dFilter) {
        const destLoc = [dest.district, dest.region, dest.province, dest.location]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!destLoc.includes(dFilter)) return false;
      }

      if (verificationFilter && access.verificationStatus !== verificationFilter) {
        return false;
      }

      if (selectedAccessibilityFilters.wheelchairAccess && access.wheelchairAccess !== true) {
        return false;
      }
      if (selectedAccessibilityFilters.accessibleToilets && access.accessibleToilets !== true) {
        return false;
      }
      if (selectedAccessibilityFilters.rampsOrElevators && access.rampsOrElevators !== true) {
        return false;
      }
      if (selectedAccessibilityFilters.accessibleParking && access.accessibleParking !== true) {
        return false;
      }

      return true;
    });
  }, [destinations, query, district, verificationFilter, selectedAccessibilityFilters]);

  const handleToggleMobilityFilter = (key) => {
    setSelectedAccessibilityFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const hasActiveFilters = Boolean(
    query.trim() ||
      district ||
      verificationFilter ||
      selectedAccessibilityFilters.wheelchairAccess ||
      selectedAccessibilityFilters.accessibleToilets ||
      selectedAccessibilityFilters.rampsOrElevators ||
      selectedAccessibilityFilters.accessibleParking
  );

  const handleClearAll = () => {
    setQuery('');
    setDistrict('');
    setVerificationFilter('');
    setSelectedAccessibilityFilters((prev) => ({
      ...prev,
      wheelchairAccess: false,
      accessibleToilets: false,
      rampsOrElevators: false,
      accessibleParking: false,
      verifiedOnly: false,
    }));
  };

  return (
    <div className="bg-sand-50 min-h-[80vh] pb-20">
      {/* Header & Verification Honesty Banner */}
      <section className="border-b border-sand-200/80 bg-sand-100/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-tropical-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700 border border-tropical-200">
                <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('accessibilityPage.eyebrow')}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl">
                {t('accessibilityPage.title')}
              </h1>
              <p className="mt-2.5 max-w-2xl text-base text-ocean-900/75 leading-relaxed">
                {t('accessibilityPage.subtitle')}
              </p>
            </div>

            {/* Honesty Policy Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-ocean-100 bg-white p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ocean-900">
                  <ShieldCheck className="h-4 w-4 text-tropical-600" aria-hidden="true" />
                  <span>{t('accessibilityPage.honestyBannerTitle')}</span>
                </div>
                <p className="mt-2 text-xs text-ocean-900/75 leading-relaxed">
                  {t('accessibilityPage.honestyBannerBody')}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <StatusBadge status="verified" />
                  <StatusBadge status="partially_verified" />
                  <StatusBadge status="not_verified" />
                </div>
              </div>
            </div>
          </div>

          {/* Live Directory Counts (shown once loaded cleanly) */}
          {!loading && !error && destinations.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-sand-200 bg-white px-4 py-3.5 shadow-xs">
                <p className="text-xs font-medium text-ocean-900/65">
                  {t('accessibilityPage.summary.total')}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-ocean-950">
                  {summaryStats.total}
                </p>
              </div>
              <div className="rounded-2xl border border-tropical-200 bg-tropical-50/70 px-4 py-3.5">
                <p className="text-xs font-medium text-tropical-800">
                  {t('accessibilityPage.summary.verified')}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-tropical-900">
                  {summaryStats.verified}
                </p>
              </div>
              <div className="rounded-2xl border border-cinnamon-100 bg-cinnamon-50/70 px-4 py-3.5">
                <p className="text-xs font-medium text-cinnamon-600">
                  {t('accessibilityPage.summary.partiallyVerified')}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-cinnamon-600">
                  {summaryStats.partially_verified}
                </p>
              </div>
              <div className="rounded-2xl border border-sand-200 bg-sand-100/80 px-4 py-3.5">
                <p className="text-xs font-medium text-sand-700">
                  {t('accessibilityPage.summary.notVerified')}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-sand-900">
                  {summaryStats.not_verified}
                </p>
              </div>
            </div>
          )}

          {/* Filter Bar */}
          <div className="mt-8">
            <AccessibilityFilterBar
              query={query}
              district={district}
              verificationFilter={verificationFilter}
              districtOptions={districtOptions}
              mobilityFilters={selectedAccessibilityFilters}
              hasActiveFilters={hasActiveFilters}
              onQueryChange={setQuery}
              onDistrictChange={setDistrict}
              onVerificationFilterChange={setVerificationFilter}
              onToggleMobilityFilter={handleToggleMobilityFilter}
              onClearAll={handleClearAll}
            />
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {!loading && !error && (
          <div className="mb-6">
            <p className="text-sm font-medium text-ocean-900/80">
              <span className="font-semibold text-ocean-950">
                {filteredDestinations.length}
              </span>{' '}
              {filteredDestinations.length === 1
                ? t('accessibilityPage.singleResultCount')
                : t('accessibilityPage.resultsCount')}
            </p>
          </div>
        )}

        {loading ? (
          <DestinationCardSkeleton count={4} />
        ) : error ? (
          <ErrorState
            title={t('accessibilityPage.errorTitle')}
            description={t('accessibilityPage.errorDescription')}
            errorDetail={
              error.isNetworkError ? t('popular.networkErrorDetail') : error.message
            }
            onRetry={refetch}
            retryLabel={t('common.retry')}
          />
        ) : filteredDestinations.length === 0 ? (
          <EmptyState
            title={t('accessibilityPage.emptyTitle')}
            description={t('accessibilityPage.emptyDescription')}
            action={
              hasActiveFilters ? (
                <Button variant="secondary" onClick={handleClearAll}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{t('common.clearFilters')}</span>
                </Button>
              ) : null
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredDestinations.map((dest, idx) => (
              <AccessibilityDestinationCard
                key={dest.id ?? dest.destination_id ?? idx}
                destination={dest}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
