import { CONTACT_EMAIL, NAV_ITEMS } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-primary dark:bg-primary-container text-on-primary dark:text-inverse-primary border-t border-outline-variant dark:border-outline">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-10 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-display-heading text-[18px] leading-[26px] text-on-primary dark:text-surface font-bold">
              Clarenn Pacardo
            </div>
            <p className="text-[16px] leading-[26px] text-on-primary-container">
              Customer Support &amp; Client Experience Virtual Assistant
            </p>
            <p className="text-[12px] leading-4 tracking-[0.04em] font-medium text-secondary-fixed">
              Thoughtful Support. Better Customer Experiences.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-[12px] leading-4 tracking-[0.04em] font-medium text-on-primary-container hover:text-secondary-fixed transition-colors duration-200 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-outline/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[12px] leading-4 tracking-[0.04em] font-medium text-on-primary-container hover:text-secondary-fixed transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="text-[12px] leading-4 tracking-[0.04em] font-medium text-on-primary-container tabular-nums">
            &copy; {currentYear} Clarenn Pacardo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
