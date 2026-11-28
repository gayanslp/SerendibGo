import { Globe, Menu, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';

const NAV_ITEMS = [
  { to: '/', labelKey: 'nav.home', end: true },
  { to: '/dashboard', labelKey: 'nav.dashboard' },
  { to: '/destinations', labelKey: 'nav.destinations' },
  { to: '/trip-planner', labelKey: 'nav.planner' },
  { to: '/accessibility', labelKey: 'nav.accessibility' },
  { to: '/map', labelKey: 'nav.map' },
  { to: '/assistant', labelKey: 'nav.assistant' },
];

export default function Navbar() {
  const { language, setLanguage, languages, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200/80 bg-sand-50/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="shrink-0 focus-visible:rounded-xl"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5 min-w-0">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-xl px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-ocean-900/8 text-ocean-950 font-semibold'
                    : 'text-ocean-900/75 hover:bg-sand-100 hover:text-ocean-950'
                }`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        {/* Desktop controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div
            className="inline-flex items-center rounded-xl border border-sand-200 bg-white px-1.5 py-1 shadow-xs"
            role="group"
            aria-label={t('nav.languageLabel')}
          >
            <Globe className="ml-1 mr-1 h-3.5 w-3.5 text-ocean-700" aria-hidden="true" />
            {languages.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={active}
                  title={lang.label}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-ocean-900 text-sand-50'
                      : 'text-ocean-900/70 hover:bg-sand-100 hover:text-ocean-950'
                  }`}
                >
                  {lang.shortLabel}
                </button>
              );
            })}
          </div>

          <Button to="/trip-planner" variant="tropical" size="sm" className="whitespace-nowrap">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t('nav.planTripCta')}</span>
          </Button>
        </div>

        {/* Mobile / tablet toggle */}
        <div className="flex items-center gap-2 xl:hidden">
          <div
            className="flex lg:hidden items-center rounded-xl border border-sand-200 bg-white p-0.5"
            role="group"
            aria-label={t('nav.languageLabel')}
          >
            {languages.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={active}
                  title={lang.label}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-ocean-900 text-sand-50'
                      : 'text-ocean-900/70 hover:text-ocean-950'
                  }`}
                >
                  {lang.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand-200 bg-white text-ocean-900 hover:bg-sand-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-sand-200 bg-sand-50 px-4 pb-6 pt-3 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-ocean-900 text-sand-50'
                      : 'text-ocean-900 hover:bg-sand-100'
                  }`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-sand-200">
            <Button
              to="/trip-planner"
              variant="tropical"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.planTripCta')}</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
