import { useEffect, useState } from 'react';
import { useHeaderScroll } from '../../hooks/useHeaderScroll';
import { useHeroHalfHeight } from '../../hooks/useHeroHalfHeight';
import { useScrollThreshold } from '../../hooks/useScrollThreshold';
import { useAnyInView } from '../../hooks/useAnyInView';
import { primaryNav, secondaryNav } from '../../data/nav';
import { asset, currentPagePath } from '../../lib/paths';

/** Fallback for when the home header turns solid, used only before the hero
 * has been measured (see useHeroHalfHeight) — otherwise it is tied to half the
 * hero's actual rendered height. */
const HOME_HERO_REVEAL_THRESHOLD_PX = 4;

/** The page's own quote buttons. While one is on screen the header's quote
 * button steps aside, so only one is ever visible at a time. */
const PAGE_CTA_SELECTOR = '.cta-banner .btn, .hero .hero-actions .btn';

interface HeaderProps {
  /** 'home-hero' starts transparent over the hero slideshow and turns solid
   * as the visitor scrolls. */
  variant?: 'default' | 'home-hero';
}

export function Header({ variant = 'default' }: HeaderProps) {
  const isHomeHero = variant === 'home-hero';
  const heroHalfHeight = useHeroHalfHeight();
  const revealThresholdPx = isHomeHero && heroHalfHeight ? heroHalfHeight : HOME_HERO_REVEAL_THRESHOLD_PX;
  const gradientRangePx = isHomeHero && heroHalfHeight ? heroHalfHeight : undefined;
  const headerRef = useHeaderScroll<HTMLElement>(gradientRangePx);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentPath = currentPagePath();
  const isPastTop = useScrollThreshold(revealThresholdPx);

  const isQuoteHidden = useAnyInView(PAGE_CTA_SELECTOR);

  function isActive(href: string) {
    return currentPath === href;
  }

  const servicesActive = currentPath === '/services.html' || currentPath.startsWith('/services/');

  // While the mobile menu is open: hold the page still behind it, close on
  // Escape, and close if the window widens to the desktop menu.
  useEffect(() => {
    if (!isMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 901px)');
    const close = () => setIsMenuOpen(false);
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className={[
        'site-header',
        isHomeHero ? 'site-header--home-hero' : '',
        isPastTop ? 'is-past-top' : '',
        isMenuOpen ? 'is-open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="nav-inner">
        <a href={asset('/index.html')} className="nav-logo">
          <img src={asset('/assets/images/logo/gls-logo-full.png')} alt="GLS Services" className="logo-full" />
          <img src={asset('/assets/images/logo/gls-logo-mark.png')} alt="GLS Services" className="logo-mark" />
        </a>
        <nav aria-label="Primary" className="nav-primary">
          <ul className="nav-links">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <a
                  className={`nav-link${isActive(link.href) ? ' is-active' : ''}`}
                  href={asset(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className={`nav-link${servicesActive ? ' is-active' : ''}`}
                href={asset('/services.html')}
              >
                Services
              </a>
            </li>
            {secondaryNav.map((link) => (
              <li key={link.href}>
                <a
                  className={`nav-link${isActive(link.href) ? ' is-active' : ''}`}
                  href={asset(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-cta">
          <a
            href={asset('/contact.html')}
            className={`btn btn-primary nav-quote${isQuoteHidden ? ' is-hidden' : ''}`}
            tabIndex={isQuoteHidden ? -1 : undefined}
            aria-hidden={isQuoteHidden || undefined}
          >
            Request a Quote
          </a>
          <button
            className="nav-toggle"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
