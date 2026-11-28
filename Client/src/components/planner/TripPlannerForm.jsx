import {
  Accessibility,
  Bath,
  Calendar,
  Car,
  Coins,
  Compass,
  Globe,
  HeartHandshake,
  Loader2,
  MapPin,
  Minus,
  MoveUpRight,
  Plus,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  BUDGET_PRESETS_LKR,
  DESTINATION_REGIONS,
  DURATION_PRESETS,
  INTEREST_OPTIONS,
  STARTING_HUBS,
  TRANSPORT_OPTIONS,
} from '../../utils/itineraryUtils';
import Button from '../ui/Button';

const ACCESSIBILITY_CHECKBOXES = [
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
    key: 'gentlePace',
    labelKey: 'planner.gentlePaceLabel',
    icon: HeartHandshake,
  },
];

export default function TripPlannerForm({
  values,
  errors,
  loading,
  onFieldChange,
  onToggleInterest,
  onToggleAccessibility,
  onSubmit,
  onReset,
}) {
  const { t, languages } = useLanguage();

  const adjustNumber = (field, delta, min, max) => {
    const current = Number(values[field]) || min;
    const next = Math.min(max, Math.max(min, current + delta));
    onFieldChange(field, next);
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sand-100 pb-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ocean-950">
            {t('planner.formTitle')}
          </h2>
          <p className="mt-1 text-sm text-ocean-900/70">
            {t('planner.formSubtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-ocean-800 hover:bg-sand-100 transition-colors cursor-pointer disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('planner.resetCta')}</span>
        </button>
      </div>

      <div className="mt-6 space-y-6">
        {/* Starting Location */}
        <div>
          <label
            htmlFor="planner-origin"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
          >
            <MapPin className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
            <span>{t('planner.startingLocationLabel')} *</span>
          </label>
          <input
            id="planner-origin"
            name="startingLocation"
            type="text"
            list="sri-lanka-starting-hubs"
            value={values.startingLocation}
            onChange={(e) => onFieldChange('startingLocation', e.target.value)}
            placeholder={t('planner.startingLocationPlaceholder')}
            aria-invalid={Boolean(errors.startingLocation)}
            className={`mt-2 w-full rounded-xl border bg-sand-50/70 px-4 py-2.5 text-sm text-ocean-950 placeholder:text-ocean-900/45 focus:bg-white focus:outline-none ${
              errors.startingLocation
                ? 'border-cinnamon-500 focus:border-cinnamon-600'
                : 'border-sand-200 focus:border-tropical-600'
            }`}
          />
          <datalist id="sri-lanka-starting-hubs">
            {STARTING_HUBS.map((hub) => (
              <option key={hub} value={hub} />
            ))}
          </datalist>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {STARTING_HUBS.slice(0, 5).map((hub) => (
              <button
                key={hub}
                type="button"
                onClick={() => onFieldChange('startingLocation', hub)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  values.startingLocation === hub
                    ? 'border-ocean-900 bg-ocean-900 text-sand-50'
                    : 'border-sand-200 bg-sand-50 text-ocean-900/80 hover:border-ocean-400'
                }`}
              >
                {hub}
              </button>
            ))}
          </div>
          {errors.startingLocation && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-cinnamon-600">
              {errors.startingLocation}
            </p>
          )}
        </div>

        {/* Preferred Destination / Region */}
        <div>
          <label
            htmlFor="planner-destination"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
          >
            <Compass className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
            <span>{t('planner.preferredDestLabel')}</span>
          </label>
          <input
            id="planner-destination"
            name="preferredDestination"
            type="text"
            list="sri-lanka-regions"
            value={values.preferredDestination}
            onChange={(e) => onFieldChange('preferredDestination', e.target.value)}
            placeholder={t('planner.preferredDestPlaceholder')}
            className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-4 py-2.5 text-sm text-ocean-950 placeholder:text-ocean-900/45 focus:border-tropical-600 focus:bg-white focus:outline-none"
          />
          <datalist id="sri-lanka-regions">
            {DESTINATION_REGIONS.map((region) => (
              <option key={region} value={region} />
            ))}
          </datalist>
        </div>

        {/* Duration & Travellers Row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Duration */}
          <div>
            <label
              htmlFor="planner-duration"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
            >
              <Calendar className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
              <span>{t('planner.durationLabel')} *</span>
            </label>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjustNumber('durationDays', -1, 1, 30)}
                aria-label="Decrease duration"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sand-200 bg-sand-50 text-ocean-900 hover:bg-sand-100 cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                id="planner-duration"
                name="durationDays"
                type="number"
                min={1}
                max={30}
                value={values.durationDays}
                onChange={(e) => onFieldChange('durationDays', e.target.value)}
                aria-invalid={Boolean(errors.durationDays)}
                className={`w-full rounded-xl border bg-sand-50/70 px-3 py-2 text-center text-sm font-semibold text-ocean-950 focus:bg-white focus:outline-none ${
                  errors.durationDays
                    ? 'border-cinnamon-500'
                    : 'border-sand-200 focus:border-tropical-600'
                }`}
              />
              <button
                type="button"
                onClick={() => adjustNumber('durationDays', 1, 1, 30)}
                aria-label="Increase duration"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sand-200 bg-sand-50 text-ocean-900 hover:bg-sand-100 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DURATION_PRESETS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onFieldChange('durationDays', d)}
                  className={`rounded-lg border px-2 py-0.5 text-xs font-medium cursor-pointer transition-colors ${
                    Number(values.durationDays) === d
                      ? 'border-ocean-900 bg-ocean-900 text-sand-50'
                      : 'border-sand-200 bg-sand-50 text-ocean-900/75 hover:border-ocean-400'
                  }`}
                >
                  {d} {d === 1 ? t('planner.dayUnit') : t('planner.daysUnit')}
                </button>
              ))}
            </div>
            {errors.durationDays && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-cinnamon-600">
                {errors.durationDays}
              </p>
            )}
          </div>

          {/* Travellers */}
          <div>
            <label
              htmlFor="planner-travellers"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
            >
              <Users className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
              <span>{t('planner.travellersLabel')} *</span>
            </label>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjustNumber('travellers', -1, 1, 20)}
                aria-label="Decrease travellers"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sand-200 bg-sand-50 text-ocean-900 hover:bg-sand-100 cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                id="planner-travellers"
                name="travellers"
                type="number"
                min={1}
                max={20}
                value={values.travellers}
                onChange={(e) => onFieldChange('travellers', e.target.value)}
                aria-invalid={Boolean(errors.travellers)}
                className={`w-full rounded-xl border bg-sand-50/70 px-3 py-2 text-center text-sm font-semibold text-ocean-950 focus:bg-white focus:outline-none ${
                  errors.travellers
                    ? 'border-cinnamon-500'
                    : 'border-sand-200 focus:border-tropical-600'
                }`}
              />
              <button
                type="button"
                onClick={() => adjustNumber('travellers', 1, 1, 20)}
                aria-label="Increase travellers"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sand-200 bg-sand-50 text-ocean-900 hover:bg-sand-100 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {errors.travellers && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-cinnamon-600">
                {errors.travellers}
              </p>
            )}
          </div>
        </div>

        {/* Budget in LKR */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="planner-budget"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
            >
              <Coins className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
              <span>{t('planner.budgetLabel')} *</span>
            </label>
            {Number.isFinite(Number(values.budgetLkr)) && Number(values.budgetLkr) > 0 && (
              <span className="text-xs font-semibold text-tropical-700">
                LKR {Number(values.budgetLkr).toLocaleString()}
              </span>
            )}
          </div>
          <div className="relative mt-2">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-ocean-800/70">
              LKR
            </span>
            <input
              id="planner-budget"
              name="budgetLkr"
              type="number"
              min={5000}
              step={1000}
              value={values.budgetLkr}
              onChange={(e) => onFieldChange('budgetLkr', e.target.value)}
              aria-invalid={Boolean(errors.budgetLkr)}
              className={`w-full rounded-xl border bg-sand-50/70 py-2.5 pl-12 pr-4 text-sm font-semibold text-ocean-950 focus:bg-white focus:outline-none ${
                errors.budgetLkr
                  ? 'border-cinnamon-500'
                  : 'border-sand-200 focus:border-tropical-600'
              }`}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {BUDGET_PRESETS_LKR.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => onFieldChange('budgetLkr', amount)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                  Number(values.budgetLkr) === amount
                    ? 'border-ocean-900 bg-ocean-900 text-sand-50'
                    : 'border-sand-200 bg-sand-50 text-ocean-900/80 hover:border-ocean-400'
                }`}
              >
                LKR {amount.toLocaleString()}
              </button>
            ))}
          </div>
          {errors.budgetLkr ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-cinnamon-600">
              {errors.budgetLkr}
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-ocean-900/60">{t('planner.budgetHint')}</p>
          )}
        </div>

        {/* Transport Mode & Preferred Language */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="planner-transport"
              className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
            >
              {t('planner.transportLabel')}
            </label>
            <select
              id="planner-transport"
              name="transportMode"
              value={values.transportMode}
              onChange={(e) => onFieldChange('transportMode', e.target.value)}
              className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
            >
              {TRANSPORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {t(opt.labelKey)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="planner-language"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-900/80"
            >
              <Globe className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
              <span>{t('planner.languageLabel')}</span>
            </label>
            <select
              id="planner-language"
              name="preferredLanguage"
              value={values.preferredLanguage}
              onChange={(e) => onFieldChange('preferredLanguage', e.target.value)}
              className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Travel Interests */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/80">
            {t('planner.interestsLabel')} *
          </span>
          <p className="mt-1 text-xs text-ocean-900/60">{t('planner.interestsHint')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => {
              const selected = values.interests.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleInterest(item.id)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? 'border-ocean-900 bg-ocean-900 text-sand-50 shadow-xs'
                      : 'border-sand-200 bg-sand-50 text-ocean-900 hover:border-ocean-400 hover:bg-ocean-50/40'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
          </div>
          {errors.interests && (
            <p role="alert" className="mt-2 text-xs font-medium text-cinnamon-600">
              {errors.interests}
            </p>
          )}
        </div>

        {/* Accessibility Requirements */}
        <div className="rounded-2xl border border-sand-200/90 bg-sand-50/80 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Accessibility className="h-4 w-4 text-tropical-700" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-ocean-950">
              {t('planner.accessibilityLabel')}
            </span>
          </div>
          <p className="mt-1 text-xs text-ocean-900/65 leading-relaxed">
            {t('planner.accessibilityHint')}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-2">
            {ACCESSIBILITY_CHECKBOXES.map(({ key, labelKey, icon: Icon }) => {
              const active = Boolean(values.accessibilityRequirements[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onToggleAccessibility(key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'border-tropical-600 bg-tropical-600 text-sand-50 shadow-xs'
                      : 'border-sand-200 bg-white text-ocean-900 hover:border-tropical-400'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(labelKey)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <label
              htmlFor="planner-access-notes"
              className="block text-xs font-medium text-ocean-900/75"
            >
              {t('planner.accessibilityNotesLabel')}
            </label>
            <textarea
              id="planner-access-notes"
              name="accessibilityNotes"
              rows={2}
              value={values.accessibilityNotes}
              onChange={(e) => onFieldChange('accessibilityNotes', e.target.value)}
              placeholder={t('planner.accessibilityNotesPlaceholder')}
              className="mt-1.5 w-full rounded-xl border border-sand-200 bg-white px-3.5 py-2 text-xs text-ocean-950 placeholder:text-ocean-900/45 focus:border-tropical-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Prominent Generate My Trip CTA */}
        <Button
          type="submit"
          variant="tropical"
          size="lg"
          disabled={loading}
          className="w-full py-4 text-base font-semibold shadow-md"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>{t('planner.generatingCta')}</span>
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span>{t('planner.generateCta')}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
