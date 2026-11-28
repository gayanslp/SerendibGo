import { AlertTriangle, Compass, RefreshCw } from 'lucide-react';
import Button from './Button';

export function DestinationCardSkeleton({ count = 3 }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      role="status"
      aria-live="polite"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-sand-200/80 bg-white shadow-[var(--shadow-card)] animate-pulse"
        >
          <div className="aspect-[16/10] bg-sand-100" />
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="h-4 w-24 rounded-full bg-sand-100" />
              <div className="h-5 w-24 rounded-full bg-sand-100" />
            </div>
            <div className="h-6 w-2/3 rounded-lg bg-sand-200/80" />
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-sand-100" />
              <div className="h-4 w-4/5 rounded bg-sand-100" />
            </div>
            <div className="pt-2 flex items-center justify-between">
              <div className="h-4 w-20 rounded bg-sand-100" />
              <div className="h-9 w-28 rounded-xl bg-sand-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description, action = null }) {
  return (
    <div className="rounded-3xl border border-sand-200 bg-white/80 px-6 py-14 text-center shadow-[var(--shadow-card)]">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sand-100 text-ocean-800">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-xl font-semibold text-ocean-950">{title}</h3>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm text-ocean-900/70 leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title,
  description,
  errorDetail = null,
  onRetry = null,
  retryLabel = 'Try Again',
}) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-sand-200 bg-white px-6 py-12 text-center shadow-[var(--shadow-card)]"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cinnamon-50 text-cinnamon-600">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-xl font-semibold text-ocean-950">{title}</h3>
      {description && (
        <p className="mx-auto mt-2 max-w-lg text-sm text-ocean-900/75 leading-relaxed">
          {description}
        </p>
      )}
      {errorDetail && (
        <p className="mx-auto mt-3 max-w-lg rounded-xl bg-sand-50 px-3.5 py-2 text-xs text-sand-700 border border-sand-200/80">
          {errorDetail}
        </p>
      )}
      {onRetry && (
        <div className="mt-6 flex justify-center">
          <Button variant="secondary" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{retryLabel}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
