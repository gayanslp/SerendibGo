import { Accessibility, ArrowRight, Bath, Car, Compass, MapPin, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { extractAccessibilityInfo } from '../../utils/destinationUtils';
import StatusBadge from '../ui/StatusBadge';

export default function DestinationCard({ destination }) {
  const { t } = useLanguage();

  const id = destination.id ?? destination.destination_id;
  const name = destination.name || destination.title || 'Destination';
  const district =
    destination.district ||
    destination.region ||
    destination.province ||
    destination.location ||
    t('popular.districtFallback');
  const category = destination.category || destination.type || null;
  const description =
    destination.short_description ||
    destination.description ||
    destination.summary ||
    '';
  const imageUrl =
    destination.image_url || destination.image || destination.cover_image || null;

  const access = extractAccessibilityInfo(destination);

  // Only show confirmed accessibility highlights when explicitly true in API data
  const confirmedTags = [
    access.wheelchairAccess === true && {
      key: 'wheelchair',
      label: t('accessibilityFields.wheelchairAccess'),
      icon: Accessibility,
    },
    access.accessibleToilets === true && {
      key: 'toilets',
      label: t('accessibilityFields.accessibleToilets'),
      icon: Bath,
    },
    access.rampsOrElevators === true && {
      key: 'ramps',
      label: t('accessibilityFields.rampsOrElevators'),
      icon: MoveUpRight,
    },
    access.accessibleParking === true && {
      key: 'parking',
      label: t('accessibilityFields.accessibleParking'),
      icon: Car,
    },
  ].filter(Boolean);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-sand-200/90 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ocean-900/5">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-sand-100 text-ocean-800/60">
            <Compass className="h-8 w-8" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide uppercase">
              {district}
            </span>
          </div>
        )}

        {category && (
          <span className="absolute left-4 top-4 rounded-full bg-ocean-950/75 px-3 py-1 text-xs font-medium text-sand-50 backdrop-blur-sm">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ocean-700">
            <MapPin className="h-3.5 w-3.5 text-tropical-600 shrink-0" aria-hidden="true" />
            <span>{district}</span>
          </span>
          <StatusBadge status={access.verificationStatus} />
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold text-ocean-950 group-hover:text-ocean-700 transition-colors">
          {name}
        </h3>

        {description && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm text-ocean-900/75 leading-relaxed">
            {description}
          </p>
        )}

        {confirmedTags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {confirmedTags.slice(0, 3).map(({ key, label, icon: Icon }) => (
              <span
                key={key}
                className="inline-flex items-center gap-1 rounded-lg bg-tropical-50 px-2 py-1 text-[11px] font-medium text-tropical-800 border border-tropical-200/70"
              >
                <Icon className="h-3 w-3 text-tropical-600 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-sand-100 pt-4">
          {destination.budget_level || destination.estimated_cost ? (
            <span className="text-xs font-medium text-sand-700">
              {destination.budget_level ||
                `${t('common.lkr')} ${Number(destination.estimated_cost).toLocaleString()}`}
            </span>
          ) : (
            <span />
          )}

          <Link
            to={id ? `/destinations/${id}` : '/destinations'}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-900 hover:text-tropical-700 transition-colors"
          >
            <span>{t('popular.exploreDetails')}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
