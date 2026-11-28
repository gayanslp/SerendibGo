import {
  AlertCircle,
  ArrowRight,
  Bus,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Coins,
  Copy,
  Info,
  MapPin,
  MessageSquare,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Train,
  Volume2,
} from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ErrorState } from '../components/ui/FeedbackStates';
import { useLanguage } from '../context/LanguageContext';
import { itineraryService } from '../services/itineraryService';
import { SRI_LANKA_DISTRICTS } from '../utils/tourismConstants';

export default function TripPlannerPage() {
  const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();

  const [origin, setOrigin] = useState('Colombo');
  const [days, setDays] = useState(2);
  const [budgetLKR, setBudgetLKR] = useState(45000);
  const [transportMode, setTransportMode] = useState('Train & Tuk-Tuk');
  const [accessibilityNeed, setAccessibilityNeed] = useState('wheelchair-friendly');

  const [loading, setLoading] = useState(false);
  const [planResult, setPlanResult] = useState(null);
  const [error, setError] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        origin,
        days: Number(days),
        budgetLKR: Number(budgetLKR),
        transportMode,
        accessibilityNeed,
      };

      const result = await itineraryService.generateItinerary(payload);
      setPlanResult(result);
    } catch (err) {
      console.error('Plan generation error:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const copyPhrase = (phrase, idx) => {
    if (!phrase) return;
    navigator.clipboard.writeText(phrase);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="bg-sand-50 min-h-[80vh] pb-20">
      {/* Page Header */}
      <section className="border-b border-sand-200/80 bg-sand-100/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>AI Smart Accessible & Fair Travel Planner</span>
          </div>
          <h1 className="mt-2.5 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl">
            Intelligent Island Itinerary Generator
          </h1>
          <p className="mt-2.5 max-w-2xl text-base text-ocean-900/75 leading-relaxed">
            Powered by Gemini AI and CeylonCompass verified destinations. Plan transparent day-by-day journeys customized with accurate LKR transport fares, mobility verification, and anti-scam advice.
          </p>
        </div>
      </section>

      {/* Main Form & Content */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ocean-950 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-tropical-600" />
                <span>Your Travel Parameters</span>
              </h2>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Starting City */}
                <div>
                  <label htmlFor="planner-origin" className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                    Starting Location
                  </label>
                  <select
                    id="planner-origin"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                  >
                    <option value="Colombo">Colombo (Western)</option>
                    <option value="Katunayake / Airport">BIA Katunayake Airport</option>
                    <option value="Kandy">Kandy (Central)</option>
                    <option value="Galle">Galle (Southern)</option>
                    <option value="Negombo">Negombo (Western)</option>
                    <option value="Ella">Ella (Uva)</option>
                    <option value="Jaffna">Jaffna (Northern)</option>
                    <option value="Trincomalee">Trincomalee (Eastern)</option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <div className="flex justify-between items-center">
                    <label htmlFor="planner-days" className="text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                      Duration: <span className="text-ocean-950 font-bold">{days} {days === 1 ? 'Day' : 'Days'}</span>
                    </label>
                  </div>
                  <input
                    id="planner-days"
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="mt-2 w-full accent-tropical-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-ocean-900/60 mt-1">
                    <span>1 Day</span>
                    <span>2 Days</span>
                    <span>3 Days</span>
                    <span>4 Days</span>
                    <span>5 Days</span>
                  </div>
                </div>

                {/* Budget in LKR */}
                <div>
                  <label htmlFor="planner-budget" className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                    Total Budget (LKR)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-ocean-700">
                      Rs.
                    </span>
                    <input
                      id="planner-budget"
                      type="number"
                      step="5000"
                      min="10000"
                      max="500000"
                      value={budgetLKR}
                      onChange={(e) => setBudgetLKR(Number(e.target.value))}
                      className="w-full rounded-xl border border-sand-200 bg-sand-50/70 py-2.5 pl-10 pr-3.5 text-sm font-semibold text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-ocean-900/60">
                    Includes entry fees, transport, and recommended local allowances.
                  </p>
                </div>

                {/* Transport Mode */}
                <div>
                  <label htmlFor="planner-transport" className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                    Preferred Transport Mode
                  </label>
                  <select
                    id="planner-transport"
                    value={transportMode}
                    onChange={(e) => setTransportMode(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                  >
                    <option value="Train & Tuk-Tuk">Scenic Train + Local Metered Tuk-Tuk</option>
                    <option value="Tuk-Tuk">Local Metered Three-Wheeler (Tuk-Tuk)</option>
                    <option value="Private AC Van">Private Air-Conditioned Van</option>
                    <option value="Comfortable Car">Dedicated Taxi / Car</option>
                  </select>
                </div>

                {/* Accessibility Need */}
                <div>
                  <label htmlFor="planner-access" className="block text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                    Accessibility & Priority
                  </label>
                  <select
                    id="planner-access"
                    value={accessibilityNeed}
                    onChange={(e) => setAccessibilityNeed(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                  >
                    <option value="wheelchair-friendly">Wheelchair Access & Flat Paths</option>
                    <option value="senior-friendly">Senior-Friendly (Minimal Steps)</option>
                    <option value="family">Family & Children Friendly</option>
                    <option value="all">Any Accessible Highlight</option>
                  </select>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="tropical"
                    size="lg"
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-sand-50 border-t-transparent" />
                        <span>Crafting AI Plan...</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4" />
                        <span>Generate Live Itinerary</span>
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Results Column */}
          <div className="space-y-6 lg:col-span-8">
            {error && (
              <ErrorState
                title="Itinerary Generation Notice"
                description="Unable to contact the AI planner service. Please ensure the server is running."
                errorDetail={error.message}
                onRetry={handleSubmit}
                retryLabel="Try Again"
              />
            )}

            {!planResult && !loading && !error && (
              <div className="rounded-3xl border border-dashed border-sand-300 bg-sand-100/40 p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xs text-tropical-700">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ocean-950">
                  Ready to Plan Your Sri Lankan Journey
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-ocean-900/70 leading-relaxed">
                  Select your parameters on the left and click <strong>Generate Live Itinerary</strong> to create a verified, cost-calculated itinerary tailored to your accessibility needs.
                </p>
                <div className="mt-6 flex justify-center">
                  <Button variant="primary" size="md" onClick={handleSubmit}>
                    <Sparkles className="h-4 w-4" />
                    <span>Run Default 2-Day Plan</span>
                  </Button>
                </div>
              </div>
            )}

            {loading && (
              <div className="rounded-3xl border border-sand-200 bg-white p-12 text-center shadow-[var(--shadow-card)]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-tropical-50 text-tropical-700">
                  <Sparkles className="h-7 w-7 animate-pulse" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ocean-950">
                  Consulting CeylonCompass Knowledge & AI Engine...
                </h3>
                <p className="mt-2 text-sm text-ocean-900/70">
                  Matching verified accessibility facilities, calculating fair LKR rates, and formulating driver negotiation phrases.
                </p>
              </div>
            )}

            {planResult && !loading && (
              <div className="space-y-6 animate-fade-up">
                {/* Plan Overview Banner */}
                <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-100 pb-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-tropical-50 border border-tropical-200 px-3 py-1 text-xs font-semibold text-tropical-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-tropical-600" />
                        <span>Verified AI Plan</span>
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-ocean-950 sm:text-3xl">
                        Your Custom Island Plan
                      </h2>
                    </div>

                    <div className="text-right">
                      <p className="text-xs uppercase font-semibold text-ocean-900/60">Estimated Total</p>
                      <p className="text-2xl font-bold font-display text-ocean-950">
                        LKR {Number(planResult.estimatedTotalLKR || 0).toLocaleString()}
                      </p>
                      <span className={`inline-block mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        planResult.withinBudget
                          ? 'bg-tropical-100 text-tropical-800 border border-tropical-300'
                          : 'bg-cinnamon-100 text-cinnamon-800 border border-cinnamon-300'
                      }`}>
                        {planResult.withinBudget ? '✓ Within Budget' : 'Notice: Over Budget'}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-base text-ocean-900/85 leading-relaxed">
                    {planResult.summary}
                  </p>

                  {/* Fare Breakdown Grid */}
                  {planResult.fareBreakdown && (
                    <div className="mt-6 rounded-2xl bg-sand-50 p-5 border border-sand-200/80">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/70 mb-3">
                        Estimated Cost Breakdown (LKR)
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl bg-white p-3.5 border border-sand-200">
                          <p className="text-xs text-ocean-900/70">Transport</p>
                          <p className="mt-1 text-lg font-bold text-ocean-950">
                            Rs. {Number(planResult.fareBreakdown.transportLKR || 0).toLocaleString()}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white p-3.5 border border-sand-200">
                          <p className="text-xs text-ocean-900/70">Entry Fees</p>
                          <p className="mt-1 text-lg font-bold text-ocean-950">
                            Rs. {Number(planResult.fareBreakdown.entryFeesLKR || 0).toLocaleString()}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white p-3.5 border border-sand-200">
                          <p className="text-xs text-ocean-900/70">Food & Misc</p>
                          <p className="mt-1 text-lg font-bold text-ocean-950">
                            Rs. {Number(planResult.fareBreakdown.foodAndMiscLKR || 0).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {planResult.fareBreakdown.fairRateTip && (
                        <div className="mt-3.5 flex items-start gap-2 text-xs text-tropical-900 bg-tropical-50/80 p-3 rounded-xl border border-tropical-200">
                          <Info className="h-4 w-4 shrink-0 text-tropical-600 mt-0.5" />
                          <span><strong>Fair Rate Guidance:</strong> {planResult.fareBreakdown.fairRateTip}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Day-by-day Itinerary */}
                <div className="space-y-5">
                  <h3 className="font-display text-xl font-semibold text-ocean-950">
                    Day-by-Day Route & Verified Support
                  </h3>

                  {Array.isArray(planResult.itinerary) && planResult.itinerary.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-card-hover)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand-100 pb-3.5">
                        <span className="flex items-center gap-2 font-display text-lg font-semibold text-ocean-950">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ocean-900 text-xs font-bold text-sand-50">
                            {item.day || idx + 1}
                          </span>
                          <span>Day {item.day || idx + 1}: {item.destinationName}</span>
                        </span>
                      </div>

                      <div className="mt-4 space-y-3.5 text-sm">
                        {/* Travel steps */}
                        {item.travelSteps && (
                          <div className="flex items-start gap-2.5">
                            <MapPin className="h-4 w-4 shrink-0 text-tropical-600 mt-1" />
                            <p className="text-ocean-900/85">
                              <strong>Route:</strong> {item.travelSteps}
                            </p>
                          </div>
                        )}

                        {/* Accessibility Match */}
                        {item.accessibilityMatch && (
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-tropical-600 mt-1" />
                            <p className="text-ocean-900/85">
                              <strong>Accessibility:</strong> {item.accessibilityMatch}
                            </p>
                          </div>
                        )}

                        {/* Verified Services */}
                        {Array.isArray(item.verifiedServices) && item.verifiedServices.length > 0 && (
                          <div className="mt-3 rounded-2xl bg-sand-50 p-3.5 border border-sand-200">
                            <p className="text-xs font-semibold text-ocean-900/75 uppercase mb-1.5">
                              Verified Local Contacts & Stands
                            </p>
                            <ul className="space-y-1">
                              {item.verifiedServices.map((srv, sIdx) => (
                                <li key={sIdx} className="text-xs text-ocean-950 font-medium flex items-center gap-1.5">
                                  <span className="h-1.5 w-1.5 rounded-full bg-tropical-600" />
                                  <span>{srv}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Driver Sinhala Phrase with Copy Button */}
                        {item.driverSinhalaPhrase && (
                          <div className="mt-3 flex items-start justify-between gap-3 rounded-2xl bg-ocean-50 p-4 border border-ocean-200">
                            <div>
                              <p className="text-xs font-semibold uppercase text-ocean-800 tracking-wider">
                                Useful Driver Sinhala Phrase
                              </p>
                              <p className="mt-1 text-sm font-semibold text-ocean-950 font-sans">
                                {item.driverSinhalaPhrase}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => copyPhrase(item.driverSinhalaPhrase, idx)}
                              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium rounded-xl border border-ocean-300 bg-white px-3 py-1.5 text-ocean-900 hover:bg-ocean-100 cursor-pointer"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              <span>{copiedIndex === idx ? 'Copied!' : 'Copy'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Emergency Hotlines Banner */}
                {planResult.emergencyInfo && (
                  <div className="rounded-3xl border border-cinnamon-200 bg-cinnamon-50/70 p-6 text-ocean-950">
                    <div className="flex items-center gap-2.5">
                      <ShieldAlert className="h-5 w-5 text-cinnamon-600" />
                      <h4 className="font-display text-lg font-semibold text-ocean-950">
                        24/7 Verified Emergency Numbers for this Trip
                      </h4>
                    </div>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-cinnamon-200">
                        <span className="text-sm font-medium">Sri Lanka Tourist Police</span>
                        <a href="tel:1912" className="inline-flex items-center gap-1.5 text-sm font-bold text-cinnamon-700 underline">
                          <PhoneCall className="h-3.5 w-3.5" />
                          <span>1912</span>
                        </a>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-cinnamon-200">
                        <span className="text-sm font-medium">Free Ambulance Service</span>
                        <a href="tel:1990" className="inline-flex items-center gap-1.5 text-sm font-bold text-tropical-700 underline">
                          <PhoneCall className="h-3.5 w-3.5" />
                          <span>1990</span>
                        </a>
                      </div>
                    </div>
                    {planResult.emergencyInfo.localAdvice && (
                      <p className="mt-3 text-xs text-ocean-900/80">
                        <strong>Local Advice:</strong> {planResult.emergencyInfo.localAdvice}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
