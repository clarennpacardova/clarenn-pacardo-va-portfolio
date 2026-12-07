export function Hero() {
  return (
    <section id="home" className="py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-[13px] leading-5 tracking-[0.04em] font-semibold text-secondary dark:text-secondary-fixed">
            Virtual Assistant · Customer Support &amp; Client Experience
          </p>
          <h1 className="font-display-heading text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.02em] font-bold text-primary dark:text-surface [text-wrap:balance]">
            Thoughtful Support. Better Customer Experiences.
          </h1>
          <p className="text-[18px] leading-[28px] font-normal text-on-surface-variant dark:text-on-primary-container max-w-2xl">
            I provide customer support, client communication, and customer experience assistance to
            help businesses create smoother and more positive customer interactions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-secondary text-on-secondary text-[14px] leading-5 tracking-[0.02em] font-semibold px-6 py-3 rounded-lg hover:bg-on-secondary-container transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
            >
              Let&apos;s Work Together
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center bg-transparent border border-primary dark:border-surface text-primary dark:text-surface text-[14px] leading-5 tracking-[0.02em] font-semibold px-6 py-3 rounded-lg hover:border-secondary hover:text-secondary dark:hover:border-secondary-fixed dark:hover:text-secondary-fixed transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
            >
              Explore My Services
            </a>
          </div>
        </div>

        {/* Right Column: Geometric Support & Communication Visual Composition */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-square rounded-xl bg-surface-container-lowest dark:bg-primary border border-outline-variant dark:border-outline p-8 flex items-center justify-center overflow-hidden">
            <svg
              aria-hidden="true"
              className="w-full h-full"
              fill="none"
              viewBox="0 0 400 400"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                className="text-outline-variant dark:text-outline opacity-40"
                cx="200"
                cy="200"
                r="150"
                stroke="currentColor"
                strokeDasharray="6 6"
                strokeWidth="1"
              />
              <circle
                className="text-secondary dark:text-secondary-fixed opacity-30"
                cx="200"
                cy="200"
                r="105"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                className="text-secondary dark:text-secondary-fixed opacity-40"
                d="M40 280 C 120 220, 280 340, 360 220"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                className="text-primary dark:text-on-primary-container opacity-25"
                d="M60 120 C 140 180, 260 60, 340 140"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              {/* Abstract Headset Centerpiece */}
              <rect
                className="fill-surface-container-low dark:fill-primary-container stroke-outline-variant dark:stroke-outline"
                height="130"
                rx="24"
                strokeWidth="1.5"
                width="130"
                x="135"
                y="135"
              />
              <path
                className="text-primary dark:text-surface"
                d="M168 205V192C168 174.327 182.327 160 200 160C217.673 160 232 174.327 232 192V205"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <rect
                className="fill-secondary dark:fill-secondary-fixed"
                height="28"
                rx="6"
                width="16"
                x="160"
                y="198"
              />
              <rect
                className="fill-secondary dark:fill-secondary-fixed"
                height="28"
                rx="6"
                width="16"
                x="224"
                y="198"
              />
              <path
                className="text-primary dark:text-surface"
                d="M232 226C232 234 222 240 208 240H200"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
              />
              {/* Floating Message Bubbles */}
              <rect
                className="fill-surface-container-lowest dark:fill-primary stroke-secondary dark:stroke-secondary-fixed"
                height="44"
                rx="12"
                strokeWidth="1.5"
                width="76"
                x="255"
                y="82"
              />
              <line
                className="text-secondary dark:text-secondary-fixed"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.5"
                x1="271"
                x2="315"
                y1="98"
                y2="98"
              />
              <line
                className="text-outline-variant dark:text-on-primary-container"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.5"
                x1="271"
                x2="301"
                y1="110"
                y2="110"
              />
              <rect
                className="fill-surface-container-lowest dark:fill-primary stroke-primary dark:stroke-on-primary-container"
                height="44"
                rx="12"
                strokeWidth="1.5"
                width="84"
                x="68"
                y="274"
              />
              <line
                className="text-primary dark:text-surface"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.5"
                x1="84"
                x2="136"
                y1="290"
                y2="290"
              />
              <line
                className="text-secondary dark:text-secondary-fixed"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.5"
                x1="84"
                x2="118"
                y1="302"
                y2="302"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
