import {
  Accessibility,
  Bath,
  Car,
  CheckCircle2,
  HelpCircle,
  Info,
  MoveUpRight,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../ui/StatusBadge';

function FacilityStatusRow({ icon: Icon, label, value }) {
  const { t } = useLanguage();

  let statusMeta;
  if (value === true) {
    statusMeta = {
      text: t('accessibilityFields.confirmed'),
      badgeClass: 'bg-tropical-50 text-tropical-800 border-tropical-200',
      StatusIcon: CheckCircle2,
      iconColor: 'text-tropical-600',
    };
  } else if (value === false) {
    statusMeta = {
      text: t('accessibilityFields.notAvailable'),
      badgeClass: 'bg-cinnamon-50 text-cinnamon-600 border-cinnamon-100',
      StatusIcon: XCircle,
      iconColor: 'text-cinnamon-500',
    };
  } else {
    statusMeta = {
      text: t('accessibilityFields.notVerified'),
      badgeClass: 'bg-sand-100 text-sand-800 border-sand-200',
      StatusIcon: HelpCircle,
      iconColor: 'text-sand-600',
    };
  }

  const StatusIcon = statusMeta.StatusIcon;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand-200/80 bg-sand-50/70 px-4 py-3.5">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-ocean-800 border border-sand-200/80">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="text-sm font-medium text-ocean-950">{label}</span>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${statusMeta.badgeClass}`}
      >
        <StatusIcon className={`h-3.5 w-3.5 ${statusMeta.iconColor}`} aria-hidden="true" />
        <span>{statusMeta.text}</span>
      </span>
    </div>
  );
}

export default function AccessibilityDetailPanel({
  accessibilityInfo,
  hasDedicatedError = false,
}) {
  const { t } = useLanguage();

  const rows = [
    {
      key: 'wheelchair',
      icon: Accessibility,
      label: t('accessibilityFields.wheelchairAccess'),
      value: accessibilityInfo.wheelchairAccess,
    },
    {
      key: 'toilets',
      icon: Bath,
      label: t('accessibilityFields.accessibleToilets'),
      value: accessibilityInfo.accessibleToilets,
    },
    {
      key: 'ramps',
      icon: MoveUpRight,
      label: t('accessibilityFields.rampsOrElevators'),
      value: accessibilityInfo.rampsOrElevators,
    },
    {
      key: 'parking',
      icon: Car,
      label: t('accessibilityFields.accessibleParking'),
      value: accessibilityInfo.accessibleParking,
    },
  ];

  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sand-100 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tropical-700">
            {t('accessibilitySection.eyebrow')}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ocean-950">
            {t('details.accessibilityTitle')}
          </h2>
        </div>
        <StatusBadge status={accessibilityInfo.verificationStatus} size="md" />
      </div>

      {hasDedicatedError && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-xs text-ocean-900/80">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ocean-700" aria-hidden="true" />
          <span>{t('details.accessibilityUnavailableNote')}</span>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {rows.map((row) => (
          <FacilityStatusRow
            key={row.key}
            icon={row.icon}
            label={row.label}
            value={row.value}
          />
        ))}
      </div>

      {accessibilityInfo.notes && (
        <div className="mt-5 rounded-2xl border border-sand-200 bg-sand-50 p-4 text-sm text-ocean-900/85 leading-relaxed">
          {accessibilityInfo.notes}
        </div>
      )}

      {/* Verification metadata */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-ocean-100 bg-ocean-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ocean-700" aria-hidden="true" />
          <div className="text-xs text-ocean-900/80 space-y-0.5">
            <p>
              <strong className="font-semibold text-ocean-950">
                {t('accessibilityFields.sourceLabel')}:
              </strong>{' '}
              {accessibilityInfo.verificationSource || t('accessibilityFields.noSourceRecorded')}
            </p>
            {accessibilityInfo.verifiedAt && (
              <p>
                <strong className="font-semibold text-ocean-950">
                  {t('accessibilityFields.lastVerifiedLabel')}:
                </strong>{' '}
                {accessibilityInfo.verifiedAt}
              </p>
            )}
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-sand-700 leading-relaxed">
        {t('accessibilityFields.honestyNote')}
      </p>
    </div>
  );
}
