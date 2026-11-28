import {
  Accessibility,
  Car,
  Copy,
  MessageSquare,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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
import { assistantService } from '../services/assistantService';
import { extractAccessibilityInfo } from '../utils/destinationUtils';
import { SRI_LANKA_DISTRICTS } from '../utils/tourismConstants';

export default function AccessibilityAssistantPage() {
  const { t } = useLanguage();
  const { selectedAccessibilityFilters, setSelectedAccessibilityFilters } = useApp();

  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('');

  const { destinations, loading, error, refetch } = useDestinations();

  // Survival Card State
  const [survivalData, setSurvivalData] = useState(null);

  // Fare Checker State
  const [from, setFrom] = useState('Colombo Fort');
  const [to, setTo] = useState('Mount Lavinia');
  const [distanceKm, setDistanceKm] = useState(12);
  const [quotedFareLKR, setQuotedFareLKR] = useState(2500);
  const [vehicleType, setVehicleType] = useState('tuk-tuk');
  const [fareResult, setFareResult] = useState(null);
  const [fareLoading, setFareLoading] = useState(false);
  const [copiedPhrase, setCopiedPhrase] = useState(false);
  const [copiedPhraseIdx, setCopiedPhraseIdx] = useState(null);

  useEffect(() => {
    async function loadSurvival() {
      try {
        const data = await assistantService.getSurvivalCard();
        setSurvivalData(data);
      } catch (err) {
        console.error('Failed to load survival card:', err);
      }
    }
    loadSurvival();
  }, []);

  const handleFareCheck = async (e) => {
    e?.preventDefault();
    setFareLoading(true);
    try {
      const result = await assistantService.checkFairFare({
        from,
        to,
        distanceKm: Number(distanceKm),
        quotedFareLKR: Number(quotedFareLKR),
        vehicleType,
      });
      setFareResult(result);
    } catch (err) {
      console.error('Fare check failed:', err);
    } finally {
      setFareLoading(false);
    }
  };

  const copyText = (text, idx = null) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    if (idx !== null) {
      setCopiedPhraseIdx(idx);
      setTimeout(() => setCopiedPhraseIdx(null), 2500);
    } else {
      setCopiedPhrase(true);
      setTimeout(() => setCopiedPhrase(false), 2500);
    }
  };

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

          {/* Live Directory Counts */}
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

      {/* Connected Fair Fare Checker & Survival Phrases Hub */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-t border-sand-200/90 pt-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
              Anti-Scam & Emergency Toolkit
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ocean-950 sm:text-3xl">
              Fair Travel Rate Checker & 24/7 Survival Kit
            </h2>
            <p className="mt-1 text-sm text-ocean-900/70">
              Directly connected to the CeylonCompass safety APIs for local transport checks and verified hotlines.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Anti-Scam Fair Fare Checker Card */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700">
                <Car className="h-4 w-4" />
                <span>Anti-Scam Rate Verification</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-ocean-950">
                Fair Fare & Meter Checker
              </h3>
              <p className="mt-1 text-xs text-ocean-900/70">
                Check whether a quoted Tuk-Tuk or Taxi price matches the standard regulated rates before boarding.
              </p>

              <form onSubmit={handleFareCheck} className="mt-5 space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fare-from" className="block text-xs font-semibold uppercase text-ocean-900/70">
                      Pick-up (From)
                    </label>
                    <input
                      id="fare-from"
                      type="text"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      placeholder="e.g. Colombo Fort"
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-xs text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fare-to" className="block text-xs font-semibold uppercase text-ocean-900/70">
                      Destination (To)
                    </label>
                    <input
                      id="fare-to"
                      type="text"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="e.g. Mount Lavinia"
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-xs text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="fare-dist" className="block text-xs font-semibold uppercase text-ocean-900/70">
                      Distance (km)
                    </label>
                    <input
                      id="fare-dist"
                      type="number"
                      step="0.5"
                      min="1"
                      value={distanceKm}
                      onChange={(e) => setDistanceKm(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-xs font-semibold text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fare-quoted" className="block text-xs font-semibold uppercase text-ocean-900/70">
                      Quoted (LKR)
                    </label>
                    <input
                      id="fare-quoted"
                      type="number"
                      step="50"
                      min="50"
                      value={quotedFareLKR}
                      onChange={(e) => setQuotedFareLKR(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-xs font-semibold text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fare-veh" className="block text-xs font-semibold uppercase text-ocean-900/70">
                      Vehicle Type
                    </label>
                    <select
                      id="fare-veh"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-xs text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    >
                      <option value="tuk-tuk">Tuk-Tuk (100-130/km)</option>
                      <option value="mini-car">Mini Car (140-180/km)</option>
                      <option value="van">AC Van (200-260/km)</option>
                    </select>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="tropical"
                  size="sm"
                  disabled={fareLoading}
                  className="w-full mt-2"
                >
                  {fareLoading ? 'Analyzing Local Rate...' : 'Check If Price Is Fair'}
                </Button>
              </form>

              {fareResult && (
                <div className={`mt-5 rounded-2xl p-4 border ${
                  fareResult.status === 'OVERCHARGED_ALERT'
                    ? 'border-cinnamon-300 bg-cinnamon-50/70'
                    : 'border-tropical-300 bg-tropical-50/70'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-bold text-ocean-900">
                      {fareResult.route}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      fareResult.status === 'OVERCHARGED_ALERT'
                        ? 'bg-cinnamon-600 text-white'
                        : 'bg-tropical-700 text-white'
                    }`}>
                      {fareResult.status === 'OVERCHARGED_ALERT' ? '⚠️ Price Too High' : '✓ Fair Local Rate'}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-semibold text-ocean-950">
                    {fareResult.message}
                  </p>

                  <div className="mt-2 flex items-center justify-between text-xs text-ocean-900/80 bg-white/70 p-2.5 rounded-xl border border-sand-200">
                    <span>Standard Fair Range:</span>
                    <strong className="text-ocean-950 font-bold">
                      LKR {fareResult.fairRangeLKR.min.toLocaleString()} – {fareResult.fairRangeLKR.max.toLocaleString()}
                    </strong>
                  </div>

                  {fareResult.sinhalaNegotiationPhrase && (
                    <div className="mt-3 pt-2.5 border-t border-sand-200/80 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold text-ocean-800 uppercase">
                          Say This To The Driver:
                        </p>
                        <p className="text-xs font-medium text-ocean-950 mt-0.5">
                          {fareResult.sinhalaNegotiationPhrase}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(fareResult.sinhalaNegotiationPhrase)}
                        className="shrink-0 text-xs font-semibold rounded-lg bg-white px-2 py-1 border border-sand-300 text-ocean-900 hover:bg-sand-100 cursor-pointer"
                      >
                        {copiedPhrase ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Survival Hotlines & Phrases Card */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-600">
                  <PhoneCall className="h-4 w-4" />
                  <span>24/7 Hotlines & Local Help</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ocean-950">
                  Emergency Hotlines & Phrases
                </h3>
              </div>

              {/* Hotlines */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex items-center justify-between rounded-xl border border-cinnamon-200 bg-cinnamon-50/60 p-3">
                  <div>
                    <p className="text-[11px] font-medium text-ocean-900/70">Tourist Police</p>
                    <p className="text-lg font-bold text-cinnamon-700 font-display">1912</p>
                  </div>
                  <a href="tel:1912" className="flex h-8 w-8 items-center justify-center rounded-lg bg-cinnamon-600 text-white hover:bg-cinnamon-700">
                    <PhoneCall className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-tropical-200 bg-tropical-50/60 p-3">
                  <div>
                    <p className="text-[11px] font-medium text-ocean-900/70">Free Ambulance</p>
                    <p className="text-lg font-bold text-tropical-700 font-display">1990</p>
                  </div>
                  <a href="tel:1990" className="flex h-8 w-8 items-center justify-center rounded-lg bg-tropical-600 text-white hover:bg-tropical-700">
                    <PhoneCall className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Essential Phrases */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                  Essential Survival Phrases
                </p>

                {survivalData?.essentialPhrases?.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-sand-200 bg-sand-50/70 p-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-ocean-950">{item.english}</p>
                      <p className="text-xs font-semibold text-ocean-900 mt-0.5">{item.sinhala}</p>
                      {item.phonetic && (
                        <p className="text-[11px] italic text-tropical-800">{item.phonetic}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(`${item.sinhala} (${item.phonetic || ''})`, idx)}
                      className="shrink-0 text-xs rounded-lg border border-sand-300 bg-white px-2 py-1 text-ocean-900 hover:bg-sand-100 cursor-pointer"
                    >
                      {copiedPhraseIdx === idx ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
