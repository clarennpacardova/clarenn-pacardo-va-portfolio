import { useState } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { BRAND_LOGO_URL, NAV_ITEMS } from '../data/portfolioData';

export type ThemeMode = 'light' | 'dark' | 'system';

interface HeaderProps {
  themeMode: ThemeMode;
  onCycleTheme: () => void;
  activeSection: string;
}

export function Header({ themeMode, onCycleTheme, activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const themeLabel =
    themeMode === 'light'
      ? 'Theme: Light mode. Click to switch to Dark mode.'
      : themeMode === 'dark'
        ? 'Theme: Dark mode. Click to switch to System mode.'
        : 'Theme: System mode. Click to switch to Light mode.';

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/95 dark:bg-primary-container/95 backdrop-blur-sm border-b border-outline-variant dark:border-outline transition-colors duration-200">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6 py-3">
        {/* Brand Mark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-primary dark:text-surface font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded shrink-0 whitespace-nowrap"
          aria-label="Clarenn Pacardo — Home"
        >
          {!logoError ? (
            <img
              src={BRAND_LOGO_URL}
              alt="Clarenn Pacardo — Customer Support & Client Experience Virtual Assistant"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 md:h-16 w-auto object-contain"
            />
          ) : (
            <span className="font-display-heading text-[20px] md:text-[22px] font-bold tracking-tight text-primary dark:text-surface">
              Clarenn Pacardo
            </span>
          )}
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`text-[14px] leading-5 tracking-[0.02em] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 hover:underline underline-offset-4 ${
                  isActive
                    ? 'text-secondary dark:text-secondary-fixed'
                    : 'text-on-surface-variant dark:text-on-primary-container hover:text-secondary dark:hover:text-secondary-fixed'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Trailing Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={themeLabel}
            title={
              themeMode === 'light'
                ? 'Light mode'
                : themeMode === 'dark'
                  ? 'Dark mode'
                  : 'System theme'
            }
            className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-low dark:bg-primary border border-outline-variant dark:border-outline text-primary dark:text-surface hover:border-secondary dark:hover:border-secondary-fixed transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary active:scale-95"
          >
            {themeMode === 'light' && <Sun className="w-[18px] h-[18px]" aria-hidden="true" />}
            {themeMode === 'dark' && <Moon className="w-[18px] h-[18px]" aria-hidden="true" />}
            {themeMode === 'system' && (
              <Monitor className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-secondary text-on-secondary text-[14px] leading-5 tracking-[0.02em] font-semibold px-5 py-2.5 rounded-lg hover:bg-on-secondary-container transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center border border-outline-variant dark:border-outline text-primary dark:text-surface hover:border-secondary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant dark:border-outline bg-surface dark:bg-primary-container px-6 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={closeMobileMenu}
                className={`block py-2 text-[15px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-secondary dark:text-secondary-fixed'
                    : 'text-on-surface-variant dark:text-on-primary-container hover:text-secondary dark:hover:text-secondary-fixed'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="w-full inline-flex items-center justify-center bg-secondary text-on-secondary text-[14px] font-semibold px-5 py-2.5 rounded-lg hover:bg-on-secondary-container transition-colors duration-200"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
