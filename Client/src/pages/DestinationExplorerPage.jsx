import {
  Accessibility,
  Bath,
  Car,
  CheckCircle2,
  MoveUpRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import DestinationCard from '../components/destinations/DestinationCard';
import Button from '../components/ui/Button';
import {
  DestinationCardSkeleton,
  EmptyState,
  ErrorState,
} from '../components/ui/FeedbackStates';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { useDestinations } from '../hooks/useDestinations';
import { filterDestinationsList } from '../utils/destinationUtils';
import {
  BUDGET_OPTIONS,
  SRI_LANKA_DISTRICTS,
  TRAVEL_CATEGORIES,
} from '../utils/tourismConstants';

const ACCESSIBILITY_TOGGLES = [
  {
    key: 'wheelchairAccess',
    labelKey: 'accessibilityFields.wheelchairAccess',
    icon: Accessibility,
  },
  {
    key: 'accessibleToilets',
    labelKey: 'accessibilityFields.accessibleToilets',
    icon: Bath,
  },
  {
    key: 'rampsOrElevators',
    labelKey: 'accessibilityFields.rampsOrElevators',
    icon: MoveUpRight,
  },
  {
    key: 'accessibleParking',
    labelKey: 'accessibilityFields.accessibleParking',
    icon: Car,
  },
  {
    key: 'verifiedOnly',
    labelKey: 'accessibilityFields.verifiedOnly',
    icon: CheckCircle2,
  },
];

export default function DestinationExplorerPage() {
  const { t } = useLanguage();
  const {
    searchQuery,
    setSearchQuery,
    selectedAccessibilityFilters,
    setSelectedAccessibilityFilters,
  } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [queryInput, setQueryInput] = useState(
    () => searchParams.get('q') || searchQuery || ''
  );
  const [district, setDistrict] = useState(() => searchParams.get('district') || '');
  const [category, setCategory] = useState(() => searchParams.get('category') || '');
  const [budget, setBudget] = useState(() => searchParams.get('budget') || '');

  // Sync URL query params into state if user navigates from landing/dashboard links
  useEffect(() => {
    const urlQ = searchParams.get('q');
    const urlDistrict = searchParams.get('district');
    const urlCategory = searchParams.get('category');
    const urlBudget = searchParams.get('budget');
    const urlAccessible = searchParams.get('accessible');

    if (urlQ !== null) setQueryInput(urlQ);
    if (urlDistrict !== null) setDistrict(urlDistrict);
    if (urlCategory !== null) setCategory(urlCategory);
    if (urlBudget !== null) setBudget(urlBudget);
    if (urlAccessible === 'true') {
      setSelectedAccessibilityFilters((prev) => ({
        ...prev,
        wheelchairAccess: true,
      }));
    }
  }, [searchParams, setSelectedAccessibilityFilters]);

  // Build backend query params cleanly
  const apiParams = useMemo(() => {
    const params = {};
    if (queryInput.trim()) params.search = queryInput.trim();
    if (district) params.district = district;
    if (category) params.category = category;
    if (budget) params.budget = budget;
    if (selectedAccessibilityFilters.wheelchairAccess) params.wheelchair_access = true;
    if (selectedAccessibilityFilters.accessibleToilets) params.accessible_toilets = true;
    if (selectedAccessibilityFilters.rampsOrElevators) params.ramps_or_elevators = true;
    if (selectedAccessibilityFilters.accessibleParking) params.accessible_parking = true;
    if (selectedAccessibilityFilters.verifiedOnly) params.verification_status = 'verified';
    return params;
  }, [queryInput, district, category, budget, selectedAccessibilityFilters]);

  const { destinations, loading, error, refetch } = useDestinations(apiParams);

  // Apply client-side refinement on returned real data so filters always stay accurate
  const filteredDestinations = useMemo(
    () =>
      filterDestinationsList(destinations, {
        q: queryInput,
        district,
        category,
        budget,
        accessibility: selectedAccessibilityFilters,
      }),
    [destinations, queryInput, district, category, budget, selectedAccessibilityFilters]
  );

  // Merge standard 25 districts with any additional districts present in API records
  const districtOptions = useMemo(() => {
    const set = new Set(SRI_LANKA_DISTRICTS);
    destinations.forEach((d) => {
      if (d?.district) set.add(d.district);
    });
    return Array.from(set).sort();
  }, [destinations]);

  const updateUrlParams = (next) => {
    const updated = new URLSearchParams();
    if (next.q?.trim()) updated.set('q', next.q.trim());
    if (next.district) updated.set('district', next.district);
    if (next.category) updated.set('category', next.category);
    if (next.budget) updated.set('budget', next.budget);
    setSearchParams(updated, { replace: true });
  };

  const handleQueryChange = (value) => {
    setQueryInput(value);
    setSearchQuery(value);
    updateUrlParams({ q: value, district, category, budget });
  };

  const handleDistrictChange = (value) => {
    setDistrict(value);
    updateUrlParams({ q: queryInput, district: value, category, budget });
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    updateUrlParams({ q: queryInput, district, category: value, budget });
  };

  const handleBudgetChange = (value) => {
    setBudget(value);
    updateUrlParams({ q: queryInput, district, category, budget: value });
  };

  const toggleAccessibilityFilter = (key) => {
    setSelectedAccessibilityFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const hasActiveFilters = Boolean(
    queryInput.trim() ||
      district ||
      category ||
      budget ||
      Object.values(selectedAccessibilityFilters).some(Boolean)
  );

  const clearAllFilters = () => {
    setQueryInput('');
    setSearchQuery('');
    setDistrict('');
    setCategory('');
    setBudget('');
    setSelectedAccessibilityFilters({
      wheelchairAccess: false,
      accessibleToilets: false,
      rampsOrElevators: false,
      accessibleParking: false,
      verifiedOnly: false,
    });
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="bg-sand-50 min-h-[75vh]">
      {/* Header Band */}
      <section className="border-b border-sand-200/80 bg-sand-100/65">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
            {t('explorer.eyebrow')}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl">
            {t('explorer.title')}
          </h1>
          <p className="mt-2.5 max-w-2xl text-base text-ocean-900/75 leading-relaxed">
            {t('explorer.subtitle')}
          </p>

          {/* Primary Search & Dropdown Filters */}
          <div className="mt-8 rounded-3xl border border-sand-200 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
              {/* Keyword Search */}
              <div className="lg:col-span-5">
                <label
                  htmlFor="explorer-search"
                  className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70"
                >
                  {t('explorer.searchLabel')}
                </label>
                <div className="relative mt-1.5">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ocean-700/70"
                    aria-hidden="true"
                  />
                  <input
                    id="explorer-search"
                    name="explorerSearch"
                    type="search"
                    value={queryInput}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder={t('explorer.searchPlaceholder')}
                    className="w-full rounded-xl border border-sand-200 bg-sand-50/70 py-2.5 pl-10 pr-9 text-sm text-ocean-950 placeholder:text-ocean-900/45 focus:border-tropical-600 focus:bg-white focus:outline-none"
                  />
                  {queryInput && (
                    <button
                      type="button"
                      onClick={() => handleQueryChange('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-ocean-700/60 hover:bg-sand-100 hover:text-ocean-950 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* District Filter */}
              <div className="lg:col-span-2">
                <label
                  htmlFor="explorer-district"
                  className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70"
                >
                  {t('explorer.districtLabel')}
                </label>
                <select
                  id="explorer-district"
                  name="district"
                  value={district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                >
                  <option value="">{t('explorer.allDistricts')}</option>
                  {districtOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="lg:col-span-2">
                <label
                  htmlFor="explorer-category"
                  className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70"
                >
                  {t('explorer.categoryLabel')}
                </label>
                <select
                  id="explorer-category"
                  name="category"
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                >
                  <option value="">{t('explorer.allCategories')}</option>
                  {TRAVEL_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {t(cat.labelKey)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Filter */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="explorer-budget"
                  className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70"
                >
                  {t('explorer.budgetLabel')}
                </label>
                <select
                  id="explorer-budget"
                  name="budget"
                  value={budget}
                  onChange={(e) => handleBudgetChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                >
                  <option value="">{t('budgetTiers.all')}</option>
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {t(opt.labelKey)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Accessibility Filter Pills */}
            <div className="mt-5 border-t border-sand-100 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal
                    className="h-4 w-4 text-tropical-600"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold uppercase tracking-wider text-ocean-900">
                    {t('explorer.accessibilityTitle')}
                  </span>
                  <span className="hidden sm:inline text-xs text-ocean-900/60">
                    — {t('explorer.accessibilityHint')}
                  </span>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cinnamon-600 hover:text-cinnamon-500 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('common.clearFilters')}</span>
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {ACCESSIBILITY_TOGGLES.map(({ key, labelKey, icon: Icon }) => {
                  const active = Boolean(selectedAccessibilityFilters[key]);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleAccessibilityFilter(key)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-tropical-600 bg-tropical-600 text-sand-50 shadow-xs'
                          : 'border-sand-200 bg-sand-50 text-ocean-900 hover:border-tropical-400 hover:bg-tropical-50/60'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t(labelKey)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!loading && !error && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-ocean-900/80">
              <span className="font-semibold text-ocean-950">
                {filteredDestinations.length}
              </span>{' '}
              {filteredDestinations.length === 1
                ? t('explorer.singleResultCount')
                : t('explorer.resultsCount')}
            </p>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            <p className="sr-only">{t('explorer.loadingText')}</p>
            <DestinationCardSkeleton count={6} />
          </div>
        ) : error ? (
          <ErrorState
            title={t('explorer.errorTitle')}
            description={t('explorer.errorDescription')}
            errorDetail={
              error.isNetworkError ? t('popular.networkErrorDetail') : error.message
            }
            onRetry={refetch}
            retryLabel={t('common.retry')}
          />
        ) : filteredDestinations.length === 0 ? (
          <EmptyState
            title={t('explorer.emptyTitle')}
            description={t('explorer.emptyDescription')}
            action={
              hasActiveFilters ? (
                <Button variant="secondary" onClick={clearAllFilters}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{t('common.clearFilters')}</span>
                </Button>
              ) : null
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((dest, idx) => (
              <DestinationCard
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
