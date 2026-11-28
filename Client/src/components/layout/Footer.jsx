import { Clock, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ocean-950 text-sand-100 border-t border-ocean-900">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-sand-200/80 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-ocean-900/80 px-3 py-2 text-xs text-tropical-200 border border-ocean-800">
              <ShieldCheck className="h-4 w-4 shrink-0 text-tropical-400" aria-hidden="true" />
              <span>{t('footer.disclaimer')}</span>
            </div>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-sand-300">
              {t('footer.exploreTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-200/85">
              <li>
                <Link to="/" className="hover:text-tropical-300 transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-tropical-300 transition-colors">
                  {t('nav.dashboard')}
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-tropical-300 transition-colors">
                  {t('nav.destinations')}
                </Link>
              </li>
              <li>
                <Link to="/map" className="hover:text-tropical-300 transition-colors">
                  {t('nav.map')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-sand-300">
              {t('footer.toolsTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-200/85">
              <li>
                <Link to="/trip-planner" className="hover:text-tropical-300 transition-colors">
                  {t('nav.planner')}
                </Link>
              </li>
              <li>
                <Link to="/accessibility" className="hover:text-tropical-300 transition-colors">
                  {t('nav.accessibility')}
                </Link>
              </li>
              <li>
                <Link to="/assistant" className="hover:text-tropical-300 transition-colors">
                  {t('nav.assistant')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-sand-300">
              {t('footer.contactTitle')}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sand-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tropical-400" aria-hidden="true" />
                <span>{t('footer.location')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-tropical-400" aria-hidden="true" />
                <a
                  href={`mailto:${t('footer.email')}`}
                  className="hover:text-tropical-300 transition-colors"
                >
                  {t('footer.email')}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-tropical-400" aria-hidden="true" />
                <span>{t('footer.hours')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ocean-900 pt-6 text-xs text-sand-300/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {t('footer.copyright')}
          </p>
          <p>English • සිංහල • தமிழ்</p>
        </div>
      </div>
    </footer>
  );
}
