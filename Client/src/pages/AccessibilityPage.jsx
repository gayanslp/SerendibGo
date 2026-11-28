import {
  Accessibility,
  AlertTriangle,
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Info,
  MapPin,
  MessageSquare,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ErrorState } from '../components/ui/FeedbackStates';
import StatusBadge from '../components/ui/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';

export default function AccessibilityPage() {
  const { t } = useLanguage();

  // Survival Card State
  const [survivalData, setSurvivalData] = useState(null);
  const [loadingSurvival, setLoadingSurvival] = useState(true);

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
      } finally {
        setLoadingSurvival(false);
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

  return (
    <div className="bg-sand-50 min-h-[80vh] pb-20">
      {/* Page Header */}
      <section className="border-b border-sand-200/80 bg-sand-100/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
            <Accessibility className="h-4 w-4" aria-hidden="true" />
            <span>Inclusive Tourism & Anti-Scam Fair Travel Hub</span>
          </div>
          <h1 className="mt-2.5 font-display text-3xl font-semibold text-ocean-950 sm:text-4xl">
            Accessibility & Fair Travel Assistant
          </h1>
          <p className="mt-2.5 max-w-2xl text-base text-ocean-900/75 leading-relaxed">
            Travel Sri Lanka safely with transparent local transport fare checking, 24/7 verified emergency contacts, and trilingual essential communication phrases.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Anti-Scam Fair Fare Checker */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700">
                <Car className="h-4 w-4" />
                <span>Anti-Scam Rate Verification</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ocean-950">
                Fair Fare & Meter Checker
              </h2>
              <p className="mt-1.5 text-sm text-ocean-900/70">
                Check whether a quoted Tuk-Tuk or Taxi price matches the standard regulated rates before boarding.
              </p>

              <form onSubmit={handleFareCheck} className="mt-6 space-y-4">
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
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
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
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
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
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-sm font-semibold text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fare-quoted" className="block text-xs font-semibold uppercase text-ocean-900/70">
                      Quoted Fare (LKR)
                    </label>
                    <input
                      id="fare-quoted"
                      type="number"
                      step="50"
                      min="50"
                      value={quotedFareLKR}
                      onChange={(e) => setQuotedFareLKR(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-sm font-semibold text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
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
                      className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-sm text-ocean-950 focus:border-tropical-600 focus:bg-white focus:outline-none"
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
                  size="md"
                  disabled={fareLoading}
                  className="w-full mt-2"
                >
                  {fareLoading ? 'Analyzing Local Rate...' : 'Check If Price Is Fair'}
                </Button>
              </form>

              {/* Fare Result Alert */}
              {fareResult && (
                <div className={`mt-6 rounded-2xl p-5 border ${
                  fareResult.status === 'OVERCHARGED_ALERT'
                    ? 'border-cinnamon-300 bg-cinnamon-50/70'
                    : 'border-tropical-300 bg-tropical-50/70'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-bold tracking-wider text-ocean-900">
                      Result for {fareResult.route}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      fareResult.status === 'OVERCHARGED_ALERT'
                        ? 'bg-cinnamon-600 text-white'
                        : 'bg-tropical-700 text-white'
                    }`}>
                      {fareResult.status === 'OVERCHARGED_ALERT' ? '⚠️ Price Too High' : '✓ Fair Local Rate'}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-ocean-950">
                    {fareResult.message}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-ocean-900/80 bg-white/70 p-3 rounded-xl border border-sand-200">
                    <span>Standard Fair Range:</span>
                    <strong className="text-ocean-950 font-bold">
                      LKR {fareResult.fairRangeLKR.min.toLocaleString()} – {fareResult.fairRangeLKR.max.toLocaleString()}
                    </strong>
                  </div>

                  {fareResult.sinhalaNegotiationPhrase && (
                    <div className="mt-4 pt-3 border-t border-sand-200/80">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-ocean-800 uppercase">
                            Say This To The Driver:
                          </p>
                          <p className="mt-1 text-sm font-medium text-ocean-950">
                            {fareResult.sinhalaNegotiationPhrase}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(fareResult.sinhalaNegotiationPhrase)}
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold rounded-lg bg-white px-2.5 py-1.5 border border-sand-300 text-ocean-900 hover:bg-sand-100 cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copiedPhrase ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Accessibility Honesty Principles */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700">
                <ShieldCheck className="h-4 w-4" />
                <span>CeylonCompass Commitment</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-semibold text-ocean-950">
                Accessibility Transparency Rules
              </h2>
              <div className="mt-4 space-y-3 text-xs text-ocean-900/80 leading-relaxed">
                <p>
                  <strong>Never Assumed:</strong> We never mark an attraction as accessible unless it has been physically verified by our audit team or registered by the Sri Lanka Tourism Development Authority.
                </p>
                <p>
                  <strong>Clear Badges:</strong> Every destination shows Verified, Partially Verified, or Not Verified, so you can make informed travel decisions.
                </p>
                <div className="pt-2">
                  <Button to="/destinations?accessible=true" variant="outline" size="sm" className="w-full">
                    <span>View All Wheelchair-Friendly Places</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 24/7 Survival Card & Phrasebook */}
          <div className="space-y-6 lg:col-span-6">
            {/* Emergency Numbers Card */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-600">
                <PhoneCall className="h-4 w-4" />
                <span>Direct 24/7 Emergency Assistance</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ocean-950">
                Sri Lanka Travel Hotlines
              </h2>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {survivalData?.emergencyHotlines?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-2xl border border-sand-200 bg-sand-50 p-4 transition-all hover:bg-white hover:shadow-xs"
                  >
                    <div>
                      <p className="text-xs font-medium text-ocean-900/70">{item.service}</p>
                      <p className="text-xl font-extrabold text-ocean-950 font-display mt-0.5">
                        {item.number}
                      </p>
                    </div>
                    <a
                      href={`tel:${item.number}`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-tropical-600 text-white hover:bg-tropical-700 transition-colors"
                      title={`Call ${item.number}`}
                    >
                      <PhoneCall className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Essential Local Phrasebook */}
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700">
                <MessageSquare className="h-4 w-4" />
                <span>Trilingual Survival Phrases</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ocean-950">
                Essential Local Phrases
              </h2>
              <p className="mt-1 text-xs text-ocean-900/70">
                Quick phrases in Sinhala and Tamil with phonetic pronunciation to show or read to local drivers and helpers.
              </p>

              <div className="mt-5 space-y-3.5">
                {survivalData?.essentialPhrases?.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-sand-200 bg-sand-50/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-ocean-950">
                          {item.english}
                        </p>
                        <p className="mt-1.5 text-base font-semibold text-ocean-950">
                          {item.sinhala}
                        </p>
                        {item.phonetic && (
                          <p className="text-xs italic text-tropical-800 mt-0.5 font-medium">
                            Pronunciation: {item.phonetic}
                          </p>
                        )}
                        {item.tamil && (
                          <p className="mt-1 text-sm text-ocean-800">
                            {item.tamil}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(`${item.sinhala} (${item.phonetic || ''})`, idx)}
                        className="shrink-0 inline-flex items-center gap-1 text-xs font-medium rounded-lg border border-sand-300 bg-white px-2.5 py-1 text-ocean-900 hover:bg-sand-100 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copiedPhraseIdx === idx ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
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
