import {
  Accessibility,
  Bath,
  Car,
  MoveUpRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const MOBILITY_TOGGLES = [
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
];

export default function AccessibilityFilterBar({
  query,
  district,
  verificationFilter,
  districtOptions,
  mobilityFilters,
  hasActiveFilters,
  onQueryChange,
  onDistrictChange,
  onVerificationFilterChange,
  onToggleMobilityFilter,
  onClearAll,
}) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Search */}
        <div className="md:col-span-5">
          <label
            htmlFor="accessibility-search"
            className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/75"
          >
            {t('accessibilityPage.filters.searchLabel')}
          </label>
          <div className="relative mt-1.5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ocean-700/70"
              aria-hidden="true"
            />
            <input
              id="accessibility-search"
              name="accessibilitySearch"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={t('accessibilityPage.filters.searchPlaceholder')}
              className="w-full rounded-xl border border-sand-200 bg-sand-50/70 py-2.5 pl-10 pr-9 text-sm text-ocean-950 placeholder:text-ocean-900/45 focus:border-tropical-600 focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-ocean-700/60 hover:bg-sand-100 hover:text-ocean-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* District / Region */}
        <div className="md:col-span-3">
          <label
            htmlFor="accessibility-district"
            className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/75"
          >
            {t('accessibilityPage.filters.districtLabel')}
          </label>
          <select
            id="accessibility-district"
            name="accessibilityDistrict"
            value={district}
            onChange={(e) => onDistrictChange(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
          >
            <option value="">{t('accessibilityPage.filters.allDistricts')}</option>
            {districtOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Verification Tier Filter */}
        <div className="md:col-span-4">
          <label
            htmlFor="accessibility-status"
            className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/75"
          >
            {t('accessibilityPage.filters.statusLabel')}
          </label>
          <select
            id="accessibility-status"
            name="verificationStatus"
            value={verificationFilter}
            onChange={(e) => onVerificationFilterChange(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
          >
            <option value="">{t('accessibilityPage.filters.allStatuses')}</option>
            <option value="verified">{t('verification.verified')}</option>
            <option value="partially_verified">
              {t('verification.partially_verified')}
            </option>
            <option value="not_verified">{t('verification.not_verified')}</option>
          </select>
        </div>
      </div>

      {/* Mobility-Friendly Facility Toggles */}
      <div className="mt-5 border-t border-sand-100 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal
              className="h-4 w-4 text-tropical-600"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-wider text-ocean-950">
              {t('accessibilityPage.filters.mobilityTitle')}
            </span>
            <span className="text-xs text-ocean-900/60">
              — {t('accessibilityPage.filters.mobilityHint')}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cinnamon-600 hover:text-cinnamon-500 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('common.clearFilters')}</span>
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {MOBILITY_TOGGLES.map(({ key, labelKey, icon: Icon }) => {
            const active = Boolean(mobilityFilters[key]);
            return (
              <button
                key={key}
                type="button"
                onClick={() => onToggleMobilityFilter(key)}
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
  );
}
