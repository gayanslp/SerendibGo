import { Check, Compass, FolderOpen, Loader2, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import ItineraryResultView from '../components/planner/ItineraryResultView';
import TripPlannerForm from '../components/planner/TripPlannerForm';
import Button from '../components/ui/Button';
import { ErrorState } from '../components/ui/FeedbackStates';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { itineraryService } from '../services/itineraryService';
import {
  normalizeItineraryResponse,
  validateTripPlannerForm,
} from '../utils/itineraryUtils';

function createInitialFormValues(defaultLanguage, preferredDestination = '') {
  return {
    startingLocation: 'Colombo',
    preferredDestination,
    durationDays: 3,
    budgetLkr: 75000,
    travellers: 2,
    transportMode: 'Private Car / Van',
    interests: ['Heritage & Ancient Cities', 'Hill Country & Tea'],
    accessibilityRequirements: {
      wheelchairAccess: false,
      accessibleToilets: false,
      rampsOrElevators: false,
      accessibleParking: false,
      gentlePace: false,
    },
    accessibilityNotes: '',
    preferredLanguage: defaultLanguage || 'en',
  };
}

export default function TripPlannerPage() {
  const { id: routeItineraryId } = useParams();
  const [searchParams] = useSearchParams();
  const { language, t } = useLanguage();
  const { activeItinerary, setActiveItinerary } = useApp();

  const prefilledDest = searchParams.get('destination') || '';

  const [formValues, setFormValues] = useState(() =>
    createInitialFormValues(language, prefilledDest)
  );
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [itinerary, setItinerary] = useState(() => activeItinerary || null);

  // Saved itinerary lookup (`GET /itineraries/:id`)
  const [savedIdInput, setSavedIdInput] = useState(routeItineraryId || '');
  const [savedIdError, setSavedIdError] = useState('');

  useEffect(() => {
    if (prefilledDest) {
      setFormValues((prev) => ({ ...prev, preferredDestination: prefilledDest }));
    }
  }, [prefilledDest]);

  const loadItineraryById = useCallback(
    async (itineraryId) => {
      setLoading(true);
      setApiError(null);
      try {
        const raw = await itineraryService.getItineraryById(itineraryId);
        const normalized = normalizeItineraryResponse(raw);
        setItinerary(normalized);
        setActiveItinerary(normalized);
      } catch (err) {
        setApiError(err);
      } finally {
        setLoading(false);
      }
    },
    [setActiveItinerary]
  );

  // Automatically fetch if navigated directly to `/trip-planner/:id`
  useEffect(() => {
    if (routeItineraryId) {
      loadItineraryById(routeItineraryId);
    }
  }, [routeItineraryId, loadItineraryById]);

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleToggleInterest = (interestId) => {
    setFormValues((prev) => {
      const exists = prev.interests.includes(interestId);
      const next = exists
        ? prev.interests.filter((item) => item !== interestId)
        : [...prev.interests, interestId];
      return { ...prev, interests: next };
    });
    if (formErrors.interests) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy.interests;
        return copy;
      });
    }
  };

  const handleToggleAccessibility = (key) => {
    setFormValues((prev) => ({
      ...prev,
      accessibilityRequirements: {
        ...prev.accessibilityRequirements,
        [key]: !prev.accessibilityRequirements[key],
      },
    }));
  };

  const executeGeneration = async (valuesToSubmit) => {
    setLoading(true);
    setApiError(null);
    try {
      const payload = {
        startingLocation: valuesToSubmit.startingLocation.trim(),
        preferredDestination: valuesToSubmit.preferredDestination.trim(),
        durationDays: Number(valuesToSubmit.durationDays),
        budgetLkr: Number(valuesToSubmit.budgetLkr),
        travellers: Number(valuesToSubmit.travellers),
        transportMode: valuesToSubmit.transportMode,
        interests: valuesToSubmit.interests,
        accessibilityRequirements: valuesToSubmit.accessibilityRequirements,
        accessibilityNotes: valuesToSubmit.accessibilityNotes.trim(),
        preferredLanguage: valuesToSubmit.preferredLanguage,
      };
      const raw = await itineraryService.generateItinerary(payload);
      const normalized = normalizeItineraryResponse(raw);
      setItinerary(normalized);
      setActiveItinerary(normalized);
    } catch (err) {
      setApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateTripPlannerForm(formValues, t);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    executeGeneration(formValues);
  };

  const handleReset = () => {
    setFormValues(createInitialFormValues(language, ''));
    setFormErrors({});
    setApiError(null);
  };

  const handlePlanFresh = () => {
    setItinerary(null);
    setActiveItinerary(null);
    setApiError(null);
  };

  const handleLoadSavedSubmit = (event) => {
    event.preventDefault();
    const trimmed = savedIdInput.trim();
    if (!trimmed) {
      setSavedIdError(t('planner.loadSavedError'));
      return;
    }
    setSavedIdError('');
    loadItineraryById(trimmed);
  };

  const emptyHighlights = t('planner.emptyHighlights');

  return (
    <div className="bg-sand-50 min-h-[80vh] pb-20">
      {/* Header Band */}
      <section className="border-b border-sand-200/80 bg-sand-100/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-tropical-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700 border border-tropical-200">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('planner.eyebrow')}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl">
                {t('planner.title')}
              </h1>
              <p className="mt-2.5 text-base text-ocean-900/75 leading-relaxed">
                {t('planner.subtitle')}
              </p>
            </div>

            {/* Load Saved Itinerary by ID (`GET /itineraries/:id`) */}
            <form
              onSubmit={handleLoadSavedSubmit}
              noValidate
              className="w-full lg:w-auto"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  id="load-saved-itinerary-id"
                  name="savedItineraryId"
                  type="text"
                  value={savedIdInput}
                  onChange={(e) => {
                    setSavedIdInput(e.target.value);
                    if (savedIdError) setSavedIdError('');
                  }}
                  placeholder={t('planner.loadSavedPlaceholder')}
                  aria-label={t('planner.loadSavedPlaceholder')}
                  aria-invalid={Boolean(savedIdError)}
                  className="w-full sm:w-52 rounded-xl border border-sand-200 bg-white px-3.5 py-2 text-sm text-ocean-950 placeholder:text-ocean-900/45 focus:border-tropical-600 focus:outline-none"
                />
                <Button type="submit" variant="secondary" size="sm" disabled={loading}>
                  <FolderOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{t('planner.loadSavedButton')}</span>
                </Button>
              </div>
              {savedIdError && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-cinnamon-600">
                  {savedIdError}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Main Two-Column Planner Workspace */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Planner Form */}
          <div className="lg:col-span-5">
            <TripPlannerForm
              values={formValues}
              errors={formErrors}
              loading={loading}
              onFieldChange={handleFieldChange}
              onToggleInterest={handleToggleInterest}
              onToggleAccessibility={handleToggleAccessibility}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          </div>

          {/* Itinerary Output Area */}
          <div className="lg:col-span-7">
            {loading ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center rounded-3xl border border-sand-200 bg-white px-6 py-20 text-center shadow-[var(--shadow-card)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-tropical-50 text-tropical-700 border border-tropical-200">
                  <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-ocean-950">
                  {t('planner.loadingTitle')}
                </h2>
                <p className="mt-2 max-w-md text-sm text-ocean-900/75 leading-relaxed">
                  {t('planner.loadingSubtitle')}
                </p>
              </div>
            ) : apiError ? (
              <ErrorState
                title={t('planner.errorTitle')}
                description={t('planner.errorDescription')}
                errorDetail={
                  apiError.isNetworkError
                    ? t('popular.networkErrorDetail')
                    : apiError.message
                }
                onRetry={() => executeGeneration(formValues)}
                retryLabel={t('common.retry')}
              />
            ) : itinerary ? (
              <ItineraryResultView
                itinerary={itinerary}
                targetBudgetLkr={formValues.budgetLkr}
                onPlanFresh={handlePlanFresh}
              />
            ) : (
              <div className="rounded-3xl border border-sand-200 bg-white p-8 shadow-[var(--shadow-card)] sm:p-12">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ocean-50 text-ocean-900 border border-ocean-100">
                  <Compass className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-ocean-950 sm:text-3xl leading-snug">
                  {t('planner.emptyTitle')}
                </h2>
                <p className="mt-3 text-sm text-ocean-900/75 leading-relaxed sm:text-base">
                  {t('planner.emptyDescription')}
                </p>

                {Array.isArray(emptyHighlights) && (
                  <ul className="mt-7 space-y-3 border-t border-sand-100 pt-6">
                    {emptyHighlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-ocean-900/85"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tropical-50 text-tropical-700 border border-tropical-200">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
