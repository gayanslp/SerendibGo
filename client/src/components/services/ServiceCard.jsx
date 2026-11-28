import { ExternalLink, MapPin, Phone, Tag } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../ui/StatusBadge';

export default function ServiceCard({ service }) {
  const { t } = useLanguage();

  const name = service.name || service.title || 'Tourism Service';
  const type = service.service_type || service.category || service.type || null;
  const location = service.district || service.location || service.address || null;
  const description = service.description || service.summary || '';
  const price = service.price_lkr ?? service.price ?? service.estimated_cost ?? null;
  const contact = service.contact_phone || service.phone || service.contact || null;
  const website = service.website || service.url || null;
  const verificationStatus =
    service.verification_status || service.accessibility_status || null;

  return (
    <article className="flex flex-col rounded-3xl border border-sand-200/90 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {type ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-50 px-3 py-1 text-xs font-semibold text-ocean-800 border border-ocean-100">
            <Tag className="h-3 w-3 text-ocean-600" aria-hidden="true" />
            <span>{type}</span>
          </span>
        ) : (
          <span />
        )}
        {verificationStatus && <StatusBadge status={verificationStatus} />}
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold text-ocean-950 leading-snug">
        {name}
      </h3>

      {location && (
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-ocean-700">
          <MapPin className="h-3.5 w-3.5 text-tropical-600 shrink-0" aria-hidden="true" />
          <span>{location}</span>
        </p>
      )}

      {description && (
        <p className="mt-3 line-clamp-3 flex-1 text-sm text-ocean-900/75 leading-relaxed">
          {description}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sand-100 pt-4 text-xs">
        {price !== null && price !== '' && Number.isFinite(Number(price)) ? (
          <span className="font-semibold text-ocean-950">
            {t('common.lkr')} {Number(price).toLocaleString()}
          </span>
        ) : typeof price === 'string' && price.trim() ? (
          <span className="font-semibold text-ocean-950">{price}</span>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-3">
          {contact && (
            <a
              href={`tel:${contact}`}
              className="inline-flex items-center gap-1 font-medium text-ocean-800 hover:text-tropical-700 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{contact}</span>
            </a>
          )}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-tropical-700 hover:text-tropical-800 transition-colors"
            >
              <span>Website</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
