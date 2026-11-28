import { AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Normalizes any incoming verification value into one of three strict states.
 * Unknown or missing values NEVER render as verified.
 */
export function normalizeVerificationStatus(rawStatus) {
  if (!rawStatus || typeof rawStatus !== 'string') return 'not_verified';
  const normalized = rawStatus.trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (normalized === 'verified' || normalized === 'confirmed') return 'verified';
  if (normalized === 'partially_verified' || normalized === 'partial') {
    return 'partially_verified';
  }
  return 'not_verified';
}

const STATUS_STYLES = {
  verified: {
    container: 'bg-tropical-50 text-tropical-800 border-tropical-200',
    icon: CheckCircle2,
    iconClass: 'text-tropical-600',
  },
  partially_verified: {
    container: 'bg-cinnamon-50 text-cinnamon-600 border-cinnamon-100',
    icon: AlertCircle,
    iconClass: 'text-cinnamon-500',
  },
  not_verified: {
    container: 'bg-sand-100 text-sand-800 border-sand-200',
    icon: HelpCircle,
    iconClass: 'text-sand-600',
  },
};

export default function StatusBadge({ status, size = 'sm', className = '' }) {
  const { t } = useLanguage();
  const normalized = normalizeVerificationStatus(status);
  const style = STATUS_STYLES[normalized];
  const Icon = style.icon;

  const sizeClass =
    size === 'md' ? 'px-3 py-1.5 text-xs gap-1.5' : 'px-2.5 py-1 text-xs gap-1';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium leading-none ${style.container} ${sizeClass} ${className}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${style.iconClass}`} aria-hidden="true" />
      <span>{t(`verification.${normalized}`)}</span>
    </span>
  );
}
