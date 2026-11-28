import {
  Accessibility,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Copy,
  Info,
  Lightbulb,
  Map as MapIcon,
  MessageCircle,
  PhoneCall,
  Printer,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import StatusBadge from '../ui/StatusBadge';
import ItineraryMap from './ItineraryMap';

export default function ItineraryResultView({
  itinerary,
  targetBudgetLkr,
  onPlanFresh,
}) {
  const { t } = useLanguage();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPhraseKey, setCopiedPhraseKey] = useState(null);

  if (!itinerary) return null;

  const handleCopyLink = async () => {
    if (!itinerary.id) return;
    const shareUrl = `${window.location.origin}/trip-planner/${itinerary.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyPhrase = async (key, phrase) => {
    if (!phrase) return;
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedPhraseKey(key);
      setTimeout(() => setCopiedPhraseKey(null), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const breakdown = itinerary.costBreakdown;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Editorial Summary Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ocean-950 via-ocean-900 to-tropical-950 p-6 sm:p-8 text-sand-50 shadow-xl border border-tropical-500/25">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-tropical-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-ocean-500/10 blur-2xl" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-tropical-500/20 border border-tropical-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-200 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-tropical-300" aria-hidden="true" />
              <span>{t('planner.result.eyebrow')}</span>
            </div>
            <h2 className="mt-3.5 font-display text-2xl font-semibold sm:text-3xl leading-tight text-white">
              {itinerary.title || t('planner.result.defaultTitle')}
            </h2>
            {itinerary.summary && (
              <p className="mt-3 text-sm text-sand-100/90 leading-relaxed font-normal">
                {itinerary.summary}
              </p>
            )}
          </div>

          <div className="relative flex flex-wrap items-center gap-2">
            {itinerary.id && (
              <Button
                variant="outlineLight"
                size="sm"
                onClick={handleCopyLink}
                className="backdrop-blur-xs bg-white/10 hover:bg-white/20 border-white/20 text-white"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-tropical-300" aria-hidden="true" />
                    <span>{t('planner.result.linkCopied')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('planner.result.copyShareLink')}</span>
                  </>
                )}
              </Button>
            )}
            <Button
              variant="outlineLight"
              size="sm"
              onClick={handlePrint}
              className="backdrop-blur-xs bg-white/10 hover:bg-white/20 border-white/20 text-white hidden sm:inline-flex"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </Button>
            <Button
              variant="outlineLight"
              size="sm"
              onClick={onPlanFresh}
              className="backdrop-blur-xs bg-white/10 hover:bg-white/20 border-white/20 text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('planner.result.planNewTrip')}</span>
            </Button>
          </div>
        </div>

        {/* Key Cost & Budget Metrics */}
        {itinerary.estimatedTotalLkr !== null && (
          <div className="relative mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5">
            <div className="rounded-2xl bg-black/35 px-4.5 py-3 border border-white/10 backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sand-200/80">
                {t('planner.result.totalEstimatedCost')}
              </p>
              <p className="mt-0.5 font-display text-2xl font-bold text-white tracking-tight">
                LKR {Number(itinerary.estimatedTotalLkr).toLocaleString()}
              </p>
            </div>

            {itinerary.withinBudget !== null && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md ${
                  itinerary.withinBudget
                    ? 'bg-tropical-500/25 text-tropical-200 border border-tropical-400/40'
                    : 'bg-cinnamon-500/30 text-cinnamon-100 border border-cinnamon-400/50'
                }`}
              >
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {itinerary.withinBudget
                    ? t('planner.result.withinBudget')
                    : t('planner.result.overBudget')}
                  {targetBudgetLkr
                    ? ` (Target: LKR ${Number(targetBudgetLkr).toLocaleString()})`
                    : ''}
                </span>
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs text-sand-200">
              <ShieldCheck className="h-3.5 w-3.5 text-tropical-300" />
              <span>SLTDA Certified Fair-Rates</span>
            </span>
          </div>
        )}
      </div>

      {/* AI Recommendation Explanation */}
      {itinerary.aiExplanation && (
        <div className="rounded-3xl border border-tropical-200 bg-tropical-50/80 p-6 shadow-xs transition-all">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-tropical-700 text-sand-50 shadow-sm">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ocean-950">
                {t('planner.result.aiReasoningTitle')}
              </h3>
              <p className="mt-2 text-sm text-ocean-900/85 leading-relaxed whitespace-pre-line">
                {itinerary.aiExplanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Estimated Cost Breakdown */}
      {breakdown && typeof breakdown === 'object' && (
        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-tropical-600" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-ocean-950">
              {t('planner.result.costBreakdownTitle')}
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {breakdown.transportLKR !== undefined && (
              <div className="rounded-2xl border border-sand-200/90 bg-sand-50/70 p-4 transition-all hover:bg-white hover:shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/65">
                  {t('planner.result.transportCost')}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-ocean-950">
                  LKR {Number(breakdown.transportLKR).toLocaleString()}
                </p>
              </div>
            )}
            {breakdown.entryFeesLKR !== undefined && (
              <div className="rounded-2xl border border-sand-200/90 bg-sand-50/70 p-4 transition-all hover:bg-white hover:shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/65">
                  {t('planner.result.entryFeesCost')}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-ocean-950">
                  LKR {Number(breakdown.entryFeesLKR).toLocaleString()}
                </p>
              </div>
            )}
            {breakdown.foodAndMiscLKR !== undefined && (
              <div className="rounded-2xl border border-sand-200/90 bg-sand-50/70 p-4 transition-all hover:bg-white hover:shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/65">
                  {t('planner.result.foodMiscCost')}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-ocean-950">
                  LKR {Number(breakdown.foodAndMiscLKR).toLocaleString()}
                </p>
              </div>
            )}
          </div>

          {breakdown.fairRateTip && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs text-amber-950">
              <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <strong className="font-semibold text-amber-950">
                  {t('planner.result.fairRateTipLabel')}:
                </strong>{' '}
                <span>{breakdown.fairRateTip}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Day-by-Day Schedule */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-ocean-950">
            {t('planner.result.scheduleTitle')}
          </h3>
          <span className="text-xs font-medium text-ocean-900/60">
            {itinerary.days.length} Day(s) planned
          </span>
        </div>

        {itinerary.days.map((day) => (
          <article
            key={day.dayNumber}
            className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-[var(--shadow-card)] transition-all hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-100 bg-gradient-to-r from-ocean-900 to-ocean-800 px-6 py-4 text-sand-50">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 items-center justify-center rounded-xl bg-tropical-600 px-3 text-xs font-bold uppercase tracking-wider text-sand-50 shadow-xs">
                  {t('planner.result.dayPrefix')} {day.dayNumber}
                </span>
                {day.title && (
                  <h4 className="font-display text-lg font-semibold text-white">
                    {day.title}
                  </h4>
                )}
              </div>

              {day.estimatedCostLkr !== null &&
                Number.isFinite(Number(day.estimatedCostLkr)) && (
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sand-50 border border-white/20">
                    Day Est: LKR {Number(day.estimatedCostLkr).toLocaleString()}
                  </span>
                )}
            </div>

            {day.explanation && (
              <div className="border-b border-sand-100 bg-tropical-50/50 px-6 py-3 text-xs text-ocean-900/80">
                <strong className="font-semibold text-tropical-800">
                  {t('planner.result.aiStopReasonLabel')}:
                </strong>{' '}
                {day.explanation}
              </div>
            )}

            <div className="divide-y divide-sand-100">
              {day.stops.map((stop) => (
                <div key={stop.key} className="p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {stop.time && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-ocean-50 px-2.5 py-0.5 text-xs font-medium text-ocean-800 border border-ocean-100">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>{stop.time}</span>
                          </span>
                        )}
                        <h5 className="font-display text-xl font-semibold text-ocean-950">
                          {stop.name}
                        </h5>
                      </div>

                      {stop.destinationId && (
                        <Link
                          to={`/destinations/${stop.destinationId}`}
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-tropical-700 hover:text-tropical-800 hover:underline"
                        >
                          <span>{t('popular.exploreDetails')}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {stop.estimatedCostLkr !== null &&
                        Number.isFinite(Number(stop.estimatedCostLkr)) && (
                          <span className="rounded-lg bg-sand-100 px-2.5 py-1 text-xs font-semibold text-ocean-950 border border-sand-200">
                            LKR {Number(stop.estimatedCostLkr).toLocaleString()}
                          </span>
                        )}
                      <StatusBadge status={stop.verificationStatus} />
                    </div>
                  </div>

                  {stop.description && (
                    <p className="text-sm text-ocean-900/85 leading-relaxed">
                      {stop.description}
                    </p>
                  )}

                  {/* Accessibility Info */}
                  <div className="rounded-2xl border border-sand-200/90 bg-sand-50/80 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tropical-800">
                      <Accessibility className="h-4 w-4 text-tropical-600" aria-hidden="true" />
                      <span>{t('planner.result.accessibilityInfoLabel')}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-ocean-900/85 leading-relaxed">
                      {stop.accessibilityText ||
                        t('planner.result.accessibilityUnverifiedNote')}
                    </p>
                  </div>

                  {/* Stop-level AI Explanation */}
                  {stop.explanation && (
                    <div className="rounded-2xl border border-tropical-200/70 bg-tropical-50/50 px-4 py-3 text-xs text-ocean-900/85">
                      <strong className="font-semibold text-tropical-800">
                        {t('planner.result.aiStopReasonLabel')}:
                      </strong>{' '}
                      {stop.explanation}
                    </div>
                  )}

                  {/* Sinhala Driver Phrase with 1-Click Copy */}
                  {stop.driverPhrase && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-ocean-200/80 bg-ocean-50/60 p-4">
                      <div className="flex items-start gap-2.5">
                        <MessageCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-ocean-700"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-ocean-900/70">
                            {t('planner.result.driverPhraseLabel')} (Show to driver)
                          </p>
                          <p className="mt-1 text-sm font-medium text-ocean-950 font-sans leading-relaxed">
                            {stop.driverPhrase}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyPhrase(stop.key, stop.driverPhrase)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-ocean-200 bg-white px-3 py-1.5 text-xs font-semibold text-ocean-900 shadow-2xs hover:bg-ocean-100 transition-colors cursor-pointer"
                      >
                        {copiedPhraseKey === stop.key ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-tropical-600" />
                            <span className="text-tropical-700 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-ocean-600" />
                            <span>Copy Phrase</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Verified Local Services */}
                  {stop.verifiedServices.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                        {t('planner.result.verifiedServicesLabel')}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {stop.verifiedServices.map((svc, svcIdx) => (
                          <li
                            key={svcIdx}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-white px-3 py-1.5 text-xs font-medium text-ocean-900 shadow-2xs"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-tropical-500" />
                            <span>{svc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Itinerary Map */}
      <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapIcon className="h-5 w-5 text-tropical-600" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-ocean-950">
              {t('planner.result.mapTitle')}
            </h3>
          </div>
          <span className="text-xs font-medium text-ocean-900/60">
            {itinerary.mapMarkers?.length || 0} Pin(s) plotted
          </span>
        </div>
        <ItineraryMap markers={itinerary.mapMarkers} />
      </div>

      {/* Emergency & Safety Strip */}
      {itinerary.emergencyInfo && (
        <div className="rounded-3xl border border-sand-200 bg-gradient-to-br from-sand-100 to-sand-50 p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 text-ocean-950">
            <ShieldAlert className="h-5 w-5 text-cinnamon-600" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold">
              {t('planner.result.emergencyTitle')}
            </h3>
          </div>
          <p className="mt-1 text-xs text-ocean-900/70">
            Official emergency hotlines verified across Sri Lanka (24/7, Toll-Free)
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {itinerary.emergencyInfo.touristPolice && (
              <a
                href={`tel:${itinerary.emergencyInfo.touristPolice}`}
                className="inline-flex items-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-2.5 text-xs font-semibold text-ocean-950 shadow-2xs hover:border-ocean-400 hover:shadow-xs transition-all"
              >
                <PhoneCall className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
                <span>
                  {t('planner.result.touristPolice')}: {itinerary.emergencyInfo.touristPolice}
                </span>
              </a>
            )}
            {itinerary.emergencyInfo.ambulance && (
              <a
                href={`tel:${itinerary.emergencyInfo.ambulance}`}
                className="inline-flex items-center gap-2 rounded-xl border border-cinnamon-200 bg-white px-4 py-2.5 text-xs font-semibold text-cinnamon-950 shadow-2xs hover:border-cinnamon-400 hover:shadow-xs transition-all"
              >
                <PhoneCall className="h-3.5 w-3.5 text-cinnamon-600" aria-hidden="true" />
                <span>
                  {t('planner.result.ambulance')}: {itinerary.emergencyInfo.ambulance} (Suwa Seriya)
                </span>
              </a>
            )}
          </div>
          {itinerary.emergencyInfo.localAdvice && (
            <div className="mt-3.5 rounded-2xl bg-white/70 border border-sand-200/80 p-3.5 text-xs text-ocean-900/80 leading-relaxed">
              <strong className="font-semibold text-ocean-950">Safety Advice: </strong>
              <span>{itinerary.emergencyInfo.localAdvice}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
