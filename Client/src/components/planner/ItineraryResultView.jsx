import {
  Accessibility,
  ArrowUpRight,
  Check,
  Clock,
  Coins,
  Copy,
  Lightbulb,
  Map as MapIcon,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  ShieldAlert,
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
  const [copied, setCopied] = useState(false);

  if (!itinerary) return null;

  const handleCopyLink = async () => {
    if (!itinerary.id) return;
    const shareUrl = `${window.location.origin}/trip-planner/${itinerary.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const breakdown = itinerary.costBreakdown;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Editorial Summary Banner */}
      <div className="overflow-hidden rounded-3xl bg-ocean-900 p-6 text-sand-50 shadow-[var(--shadow-card-hover)] border border-ocean-800 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-ocean-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-tropical-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('planner.result.eyebrow')}</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl leading-tight">
              {itinerary.title || t('planner.result.defaultTitle')}
            </h2>
            {itinerary.summary && (
              <p className="mt-3 text-sm text-sand-100/85 leading-relaxed">
                {itinerary.summary}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {itinerary.id && (
              <Button
                variant="outlineLight"
                size="sm"
                onClick={handleCopyLink}
              >
                {copied ? (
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
            <Button variant="outlineLight" size="sm" onClick={onPlanFresh}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('planner.result.planNewTrip')}</span>
            </Button>
          </div>
        </div>

        {/* Key Cost & Budget Metrics */}
        {itinerary.estimatedTotalLkr !== null && (
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ocean-800 pt-5">
            <div className="rounded-2xl bg-ocean-950/60 px-4 py-3 border border-ocean-800">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sand-200/70">
                {t('planner.result.totalEstimatedCost')}
              </p>
              <p className="mt-0.5 font-display text-2xl font-semibold text-sand-50">
                LKR {itinerary.estimatedTotalLkr.toLocaleString()}
              </p>
            </div>

            {itinerary.withinBudget !== null && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  itinerary.withinBudget
                    ? 'bg-tropical-600/25 text-tropical-200 border border-tropical-400/40'
                    : 'bg-cinnamon-500/25 text-cinnamon-100 border border-cinnamon-400/40'
                }`}
              >
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {itinerary.withinBudget
                    ? t('planner.result.withinBudget')
                    : t('planner.result.overBudget')}
                  {targetBudgetLkr
                    ? ` (LKR ${Number(targetBudgetLkr).toLocaleString()})`
                    : ''}
                </span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* AI Recommendation Explanation */}
      {itinerary.aiExplanation && (
        <div className="rounded-3xl border border-tropical-200 bg-tropical-50/70 p-6 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tropical-600 text-sand-50">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ocean-950">
                {t('planner.result.aiReasoningTitle')}
              </h3>
              <p className="mt-1.5 text-sm text-ocean-900/85 leading-relaxed whitespace-pre-line">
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

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {breakdown.transportLKR !== undefined && (
              <div className="rounded-2xl border border-sand-200/80 bg-sand-50 p-4">
                <p className="text-xs font-medium text-ocean-900/65">
                  {t('planner.result.transportCost')}
                </p>
                <p className="mt-1 text-lg font-semibold text-ocean-950">
                  LKR {Number(breakdown.transportLKR).toLocaleString()}
                </p>
              </div>
            )}
            {breakdown.entryFeesLKR !== undefined && (
              <div className="rounded-2xl border border-sand-200/80 bg-sand-50 p-4">
                <p className="text-xs font-medium text-ocean-900/65">
                  {t('planner.result.entryFeesCost')}
                </p>
                <p className="mt-1 text-lg font-semibold text-ocean-950">
                  LKR {Number(breakdown.entryFeesLKR).toLocaleString()}
                </p>
              </div>
            )}
            {breakdown.foodAndMiscLKR !== undefined && (
              <div className="rounded-2xl border border-sand-200/80 bg-sand-50 p-4">
                <p className="text-xs font-medium text-ocean-900/65">
                  {t('planner.result.foodMiscCost')}
                </p>
                <p className="mt-1 text-lg font-semibold text-ocean-950">
                  LKR {Number(breakdown.foodAndMiscLKR).toLocaleString()}
                </p>
              </div>
            )}
          </div>

          {breakdown.fairRateTip && (
            <div className="mt-4 rounded-2xl border border-ocean-100 bg-ocean-50/60 px-4 py-3 text-xs text-ocean-900/85">
              <strong className="font-semibold text-ocean-950">
                {t('planner.result.fairRateTipLabel')}:
              </strong>{' '}
              {breakdown.fairRateTip}
            </div>
          )}
        </div>
      )}

      {/* Day-by-Day Schedule */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-semibold text-ocean-950">
          {t('planner.result.scheduleTitle')}
        </h3>

        {itinerary.days.map((day) => (
          <article
            key={day.dayNumber}
            className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-[var(--shadow-card)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-100 bg-sand-100/60 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 items-center justify-center rounded-xl bg-ocean-900 px-3.5 text-xs font-bold uppercase tracking-wider text-sand-50">
                  {t('planner.result.dayPrefix')} {day.dayNumber}
                </span>
                {day.title && (
                  <h4 className="font-display text-lg font-semibold text-ocean-950">
                    {day.title}
                  </h4>
                )}
              </div>

              {day.estimatedCostLkr !== null &&
                Number.isFinite(Number(day.estimatedCostLkr)) && (
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ocean-900 border border-sand-200">
                    LKR {Number(day.estimatedCostLkr).toLocaleString()}
                  </span>
                )}
            </div>

            {day.explanation && (
              <div className="border-b border-sand-100 bg-tropical-50/40 px-6 py-3 text-xs text-ocean-900/80">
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
                          <span className="inline-flex items-center gap-1 rounded-full bg-ocean-50 px-2.5 py-0.5 text-xs font-medium text-ocean-800">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>{stop.time}</span>
                          </span>
                        )}
                        <h5 className="font-display text-lg font-semibold text-ocean-950">
                          {stop.name}
                        </h5>
                      </div>

                      {stop.destinationId && (
                        <Link
                          to={`/destinations/${stop.destinationId}`}
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-tropical-700 hover:text-tropical-800"
                        >
                          <span>{t('popular.exploreDetails')}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {stop.estimatedCostLkr !== null &&
                        Number.isFinite(Number(stop.estimatedCostLkr)) && (
                          <span className="rounded-lg bg-sand-100 px-2.5 py-1 text-xs font-semibold text-ocean-950">
                            LKR {Number(stop.estimatedCostLkr).toLocaleString()}
                          </span>
                        )}
                      <StatusBadge status={stop.verificationStatus} />
                    </div>
                  </div>

                  {stop.description && (
                    <p className="text-sm text-ocean-900/80 leading-relaxed">
                      {stop.description}
                    </p>
                  )}

                  {/* Accessibility Info */}
                  <div className="rounded-2xl border border-sand-200/90 bg-sand-50/80 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tropical-800">
                      <Accessibility className="h-4 w-4 text-tropical-600" aria-hidden="true" />
                      <span>{t('planner.result.accessibilityInfoLabel')}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-ocean-900/80 leading-relaxed">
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

                  {/* Verified Local Services if returned */}
                  {stop.verifiedServices.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ocean-900/70">
                        {t('planner.result.verifiedServicesLabel')}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {stop.verifiedServices.map((svc, svcIdx) => (
                          <li
                            key={svcIdx}
                            className="rounded-xl border border-sand-200 bg-white px-3 py-1.5 text-xs font-medium text-ocean-900"
                          >
                            {svc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Driver Phrase if returned */}
                  {stop.driverPhrase && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-ocean-100 bg-ocean-50/50 px-4 py-3 text-xs text-ocean-900">
                      <MessageCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-ocean-700"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-ocean-950">
                          {t('planner.result.driverPhraseLabel')}:
                        </span>{' '}
                        <span>{stop.driverPhrase}</span>
                      </div>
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
        <div className="mb-4 flex items-center gap-2">
          <MapIcon className="h-5 w-5 text-tropical-600" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-ocean-950">
            {t('planner.result.mapTitle')}
          </h3>
        </div>
        <ItineraryMap markers={itinerary.mapMarkers} />
      </div>

      {/* Emergency Info Strip if returned */}
      {itinerary.emergencyInfo && (
        <div className="rounded-3xl border border-sand-200 bg-sand-100/80 p-6">
          <div className="flex items-center gap-2 text-ocean-950">
            <ShieldAlert className="h-5 w-5 text-cinnamon-600" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold">
              {t('planner.result.emergencyTitle')}
            </h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {itinerary.emergencyInfo.touristPolice && (
              <a
                href={`tel:${itinerary.emergencyInfo.touristPolice}`}
                className="inline-flex items-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-2 text-xs font-semibold text-ocean-950 hover:border-ocean-400"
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
                className="inline-flex items-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-2 text-xs font-semibold text-ocean-950 hover:border-ocean-400"
              >
                <PhoneCall className="h-3.5 w-3.5 text-cinnamon-600" aria-hidden="true" />
                <span>
                  {t('planner.result.ambulance')}: {itinerary.emergencyInfo.ambulance}
                </span>
              </a>
            )}
          </div>
          {itinerary.emergencyInfo.localAdvice && (
            <p className="mt-3 text-xs text-ocean-900/75 leading-relaxed">
              {itinerary.emergencyInfo.localAdvice}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
