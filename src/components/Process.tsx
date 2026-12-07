import { PROCESS_STEPS } from '../data/portfolioData';

export function Process() {
  return (
    <section
      id="process"
      className="py-16 md:py-24 bg-surface-container-low dark:bg-primary transition-colors duration-300"
    >
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-2xl">
          <h2 className="font-display-heading text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.015em] font-bold text-primary dark:text-surface [text-wrap:balance]">
            A Thoughtful Approach to Every Interaction
          </h2>
        </div>

        {/* 4-Step Process Timeline */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-10 left-12 right-12 h-px bg-outline-variant dark:bg-outline z-0"
          />

          {PROCESS_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="relative z-10 bg-surface-container-lowest dark:bg-primary-container border border-outline-variant dark:border-outline rounded-xl p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary text-[14px] leading-5 font-semibold tabular-nums flex items-center justify-center">
                {step.stepNumber}
              </div>
              <h3 className="font-display-heading text-[20px] leading-[28px] font-semibold text-primary dark:text-surface">
                {step.title}
              </h3>
              <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
