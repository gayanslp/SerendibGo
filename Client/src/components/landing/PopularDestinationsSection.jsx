import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useDestinations } from '../../hooks/useDestinations';
import DestinationCard from '../destinations/DestinationCard';
import Button from '../ui/Button';
import {
  DestinationCardSkeleton,
  EmptyState,
  ErrorState,
} from '../ui/FeedbackStates';
import SectionHeader from '../ui/SectionHeader';

export default function PopularDestinationsSection() {
  const { t } = useLanguage();
  const { destinations, loading, error, refetch } = useDestinations({ limit: 6 });

  const featuredDestinations = destinations.slice(0, 6);

  return (
    <section className="bg-sand-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('popular.eyebrow')}
          title={t('popular.title')}
          subtitle={t('popular.subtitle')}
          action={
            <Button to="/destinations" variant="outline" size="md">
              <span>{t('popular.viewAll')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="mt-12">
          {loading ? (
            <div className="space-y-4">
              <p className="sr-only">{t('popular.loadingText')}</p>
              <DestinationCardSkeleton count={3} />
            </div>
          ) : error ? (
            <ErrorState
              title={t('popular.errorTitle')}
              description={t('popular.errorDescription')}
              errorDetail={
                error.isNetworkError
                  ? t('popular.networkErrorDetail')
                  : error.message
              }
              onRetry={refetch}
              retryLabel={t('popular.retry')}
            />
          ) : featuredDestinations.length === 0 ? (
            <EmptyState
              title={t('popular.emptyTitle')}
              description={t('popular.emptyDescription')}
              action={
                <Button to="/destinations" variant="primary" size="md">
                  <span>{t('popular.viewAll')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredDestinations.map((destination, index) => (
                <DestinationCard
                  key={destination.id ?? destination.destination_id ?? index}
                  destination={destination}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
