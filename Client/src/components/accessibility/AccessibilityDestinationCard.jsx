import {
  Accessibility,
  ArrowRight,
  Bath,
  Car,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Info,
  Loader2,
  MapPin,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { destinationService } from '../../services/destinationService';
import { extractAccessibilityInfo } from '../../utils/destinationUtils';
import Button from '../ui/Button';
import StatusBadge from '../ui/StatusBadge';

function TriStateFacilityTile({ icon: Icon, label, value }) {
  const { t } = useLanguage();

  let badge;
  if (value === true) {
    badge = {
      text: t('accessibilityFields.confirmed'),
      wrapClass: 'border-tropical-200 bg-tropical-50/75 text-tropical-900',
      StateIcon: CheckCircle2,
      iconClass: 'text-tropical-600',
    };
  } else if (value === false) {
    badge = {
      text: t('accessibilityFields.notAvailable'),
      wrapClass: 'border-cinnamon-100 bg-cinnamon-50/70 text-cinnamon-600',
      StateIcon: XCircle,
      iconClass: 'text-cinnamon-500',
    };
  } else {
    badge = {
      text: t('accessibilityFields.notVerified'),
      wrapClass: 'border-sand-200 bg-sand-50 text-sand-800',
      StateIcon: HelpCircle,
      iconClass: 'text-sand-600',
    };
  }

  const StateIcon = badge.StateIcon;

  return (
    <div
      className={`flex flex-col justify-between gap-2 rounded-2xl border p-3.5 ${badge.wrapClass}`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-ocean-950">
        <Icon className="h-4 w-4 shrink-0 text-ocean-700" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="inline-flex items-center gap-1.5 text-xs font-medium">
        <StateIcon className={`h-3.5 w-3.5 shrink-0 ${badge.iconClass}`} aria-hidden="true" />
        <span>{badge.text}</span>
      </div>
    </div>
  );
}

export default function AccessibilityDestinationCard({ destination }) {
  const { t } = useLanguage();
  const [dedicatedRecord, setDedicatedRecord] = useState(null);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditChecked, setAuditChecked] = useState(false);
  const [auditError, setAuditError] = useState(false);

  const id = destination.id ?? destination.destination_id;
  const name = destination.name || destination.title || 'Destination';
  const location =
    destination.district ||
    destination.region ||
    destination.province ||
    destination.location ||
    t('popular.districtFallback');

  const access = extractAccessibilityInfo(destination, dedicatedRecord);

  const handleInspectAudit = async () => {
    if (!id || auditLoading) return;
    setAuditLoading(true);
    setAuditError(false);
    try {
      const record = await destinationService.getDestinationAccessibility(id);
      setDedicatedRecord(record);
      setAuditChecked(true);
    } catch {
      setAuditError(true);
      setAuditChecked(true);
    } finally {
      setAuditLoading(false);
    }
  };

  const facilityItems = [
    {
      key: 'wheelchair',
      icon: Accessibility,
      label: t('accessibilityFields.wheelchairAccess'),
      value: access.wheelchairAccess,
    },
    {
      key: 'toilets',
      icon: Bath,
      label: t('accessibilityFields.accessibleToilets'),
      value: access.accessibleToilets,
    },
    {
      key: 'ramps',
      icon: MoveUpRight,
      label: t('accessibilityFields.rampsOrElevators'),
      value: access.rampsOrElevators,
    },
    {
      key: 'parking',
      icon: Car,
      label: t('accessibilityFields.accessibleParking'),
      value: access.accessibleParking,
    },
  ];

  const hasRawNotes = Boolean(
    access.notes ||
      access.facilityDetails?.washrooms ||
      access.facilityDetails?.parking ||
      access.facilityDetails?.steps ||
      access.facilityDetails?.firstAid
  );

  return (
    <article className="flex flex-col rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sand-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ocean-700">
            <MapPin className="h-3.5 w-3.5 text-tropical-600 shrink-0" aria-hidden="true" />
            <span>{location}</span>
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-ocean-950">
            {name}
          </h3>
        </div>
        <StatusBadge status={access.verificationStatus} size="md" />
      </div>

      {/* Strict 4-Facility Verification Matrix */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {facilityItems.map((item) => (
          <TriStateFacilityTile
            key={item.key}
            icon={item.icon}
            label={item.label}
            value={item.value}
          />
        ))}
      </div>

      {/* Recorded Facility Notes (Verbatim from API, never fabricated) */}
      {hasRawNotes && (
        <div className="mt-4 rounded-2xl border border-sand-200/80 bg-sand-50/80 p-4 space-y-2 text-xs text-ocean-900/85">
          <p className="font-semibold uppercase tracking-wider text-ocean-950 text-[11px]">
            {t('accessibilityPage.card.facilityNotesTitle')}
          </p>
          {access.notes && <p className="leading-relaxed">{access.notes}</p>}
          {access.facilityDetails && (
            <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {access.facilityDetails.steps && (
                <div>
                  <dt className="font-semibold text-ocean-950 inline">
                    {t('accessibilityPage.card.stepsNote')}:{' '}
                  </dt>
                  <dd className="inline">{access.facilityDetails.steps}</dd>
                </div>
              )}
              {access.facilityDetails.washrooms && (
                <div>
                  <dt className="font-semibold text-ocean-950 inline">
                    {t('accessibilityPage.card.washroomsNote')}:{' '}
                  </dt>
                  <dd className="inline">{access.facilityDetails.washrooms}</dd>
                </div>
              )}
              {access.facilityDetails.parking && (
                <div>
                  <dt className="font-semibold text-ocean-950 inline">
                    {t('accessibilityPage.card.parkingNote')}:{' '}
                  </dt>
                  <dd className="inline">{access.facilityDetails.parking}</dd>
                </div>
              )}
              {access.facilityDetails.firstAid && (
                <div>
                  <dt className="font-semibold text-ocean-950 inline">
                    {t('accessibilityPage.card.firstAidNote')}:{' '}
                  </dt>
                  <dd className="inline">{access.facilityDetails.firstAid}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      )}

      {/* Verification Source / On-Demand Dedicated Endpoint Feedback */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ocean-900/70">
        <div className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-ocean-700 shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-ocean-950">
              {t('accessibilityFields.sourceLabel')}:
            </strong>{' '}
            {access.verificationSource || t('accessibilityFields.noSourceRecorded')}
          </span>
        </div>

        {id && !auditChecked && (
          <button
            type="button"
            onClick={handleInspectAudit}
            disabled={auditLoading}
            className="inline-flex items-center gap-1.5 font-semibold text-tropical-700 hover:text-tropical-800 cursor-pointer disabled:opacity-60"
          >
            {auditLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>{t('accessibilityPage.card.inspectingAudit')}</span>
              </>
            ) : (
              <>
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('accessibilityPage.card.inspectAuditCta')}</span>
              </>
            )}
          </button>
        )}
      </div>

      {auditChecked && auditError && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-sand-200 bg-sand-50 px-3 py-2 text-xs text-ocean-900/75">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ocean-700" aria-hidden="true" />
          <span>{t('accessibilityPage.card.auditUnavailable')}</span>
        </div>
      )}

      {/* Footer Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-sand-100 pt-4">
        <Button
          to={`/trip-planner?destination=${encodeURIComponent(name)}`}
          variant="secondary"
          size="sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-tropical-600" aria-hidden="true" />
          <span>{t('accessibilityPage.card.planAccessibleTripCta')}</span>
        </Button>

        {id && (
          <Button to={`/destinations/${id}`} variant="ghost" size="sm">
            <span>{t('accessibilityPage.card.viewDestinationCta')}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        )}
      </div>
    </article>
  );
}
