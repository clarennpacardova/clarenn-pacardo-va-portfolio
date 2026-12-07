import { Ear, Heart, MessagesSquare } from 'lucide-react';
import { ABOUT_VALUES, type ValueCard } from '../data/portfolioData';

function ValueIcon({ icon }: { icon: ValueCard['icon'] }) {
  switch (icon) {
    case 'hearing':
      return <Ear className="w-5 h-5" aria-hidden="true" />;
    case 'forum':
      return <MessagesSquare className="w-5 h-5" aria-hidden="true" />;
    case 'favorite':
      return <Heart className="w-5 h-5" aria-hidden="true" />;
  }
}

export function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-surface-container-low dark:bg-primary transition-colors duration-300"
    >
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-display-heading text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.015em] font-bold text-primary dark:text-surface [text-wrap:balance]">
            Thoughtful Support Starts with Understanding.
          </h2>
          <p className="text-[18px] leading-[28px] font-medium text-secondary dark:text-secondary-fixed">
            Hello, I&apos;m Clarenn Pacardo, a Virtual Assistant specializing in Customer Support
            and Client Experience.
          </p>
          <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
            My focus is on thoughtful customer assistance, clear client communication, and positive
            customer interactions. I value making customers feel heard and ensuring communication
            remains professional, approachable, and organized.
          </p>
        </div>

        {/* Three Compact Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_VALUES.map((card) => (
            <article
              key={card.id}
              className="bg-surface-container-lowest dark:bg-primary-container border border-outline-variant dark:border-outline rounded-xl p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary-container/40 dark:bg-secondary/20 flex items-center justify-center text-secondary dark:text-secondary-fixed">
                <ValueIcon icon={card.icon} />
              </div>
              <h3 className="font-display-heading text-[20px] leading-[28px] font-semibold text-primary dark:text-surface">
                {card.title}
              </h3>
              <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
