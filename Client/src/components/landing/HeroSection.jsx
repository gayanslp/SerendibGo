import { ArrowRight, Compass, Globe, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage from '../../assets/images/hero-sri-lanka.jpg';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';

export default function HeroSection() {
  const { t } = useLanguage();
  const { setSearchQuery } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError(t('hero.searchValidationError'));
      return;
    }
    setValidationError('');
    setSearchQuery(trimmed);
    navigate(`/destinations?q=${encodeURIComponent(trimmed)}`);
  };

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
    if (validationError && event.target.value.trim()) {
      setValidationError('');
    }
  };

  return (
    <section className="relative overflow-hidden bg-ocean-950">
      {/* Editorial Sri Lanka background photography */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Sigiriya Rock Fortress rising above emerald tropical rainforest in Sri Lanka at sunrise"
          className="h-full w-full object-cover object-center"
        />
        {/* Restrained deep ocean scrim for clean typography contrast */}
        <div
          className="absolute inset-0 bg-ocean-950/62"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-sand-50/25 bg-ocean-950/55 px-4 py-1.5 text-xs font-medium tracking-wide text-sand-100 backdrop-blur-sm">
            <Compass className="h-3.5 w-3.5 text-tropical-300" aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-sand-50 sm:text-5xl lg:text-6xl leading-[1.08]">
            {t('hero.heading')}
          </h1>

          <p className="mt-5 max-w-2xl text-base text-sand-100/90 sm:text-lg leading-relaxed">
            {t('hero.subtitle')}
          </p>

          {/* Destination search form */}
          <form
            onSubmit={handleSearchSubmit}
            noValidate
            className="mt-8 max-w-2xl"
            aria-label={t('hero.searchButton')}
          >
            <div className="flex flex-col gap-2 rounded-2xl border border-sand-200/80 bg-sand-50 p-2 shadow-[var(--shadow-floating)] sm:flex-row sm:items-center">
              <div className="relative flex flex-1 items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-5 w-5 text-ocean-700/70"
                  aria-hidden="true"
                />
                <input
                  id="hero-destination-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={handleQueryChange}
                  placeholder={t('hero.searchPlaceholder')}
                  aria-label={t('hero.searchPlaceholder')}
                  aria-invalid={Boolean(validationError)}
                  className="w-full rounded-xl bg-transparent py-3 pl-11 pr-3 text-sm text-ocean-950 placeholder:text-ocean-900/50 focus:outline-none sm:text-base"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full sm:w-auto sm:px-6 py-3"
              >
                <span>{t('hero.searchButton')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {validationError && (
              <p
                role="alert"
                className="mt-2.5 inline-block rounded-lg bg-ocean-950/80 px-3 py-1.5 text-xs font-medium text-cinnamon-100 border border-cinnamon-500/40"
              >
                {validationError}
              </p>
            )}
          </form>

          {/* Primary action buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button to="/destinations" variant="tropical" size="lg">
              <span>{t('hero.exploreCta')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button to="/trip-planner" variant="outlineLight" size="lg">
              <Sparkles className="h-4 w-4 text-tropical-300" aria-hidden="true" />
              <span>{t('hero.plannerCta')}</span>
            </Button>
          </div>

          {/* Subtle platform highlights */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-sand-50/15 pt-6 text-xs font-medium text-sand-100/90 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-tropical-300 shrink-0" aria-hidden="true" />
              <span>{t('hero.highlights.aiTailored')}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-tropical-300 shrink-0" aria-hidden="true" />
              <span>{t('hero.highlights.transparentAccess')}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-tropical-300 shrink-0" aria-hidden="true" />
              <span>{t('hero.highlights.trilingual')}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
