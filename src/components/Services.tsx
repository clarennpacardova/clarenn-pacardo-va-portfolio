import { ArrowRight, CheckCircle2, Headset, Mail } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'support_agent':
      return <Headset className="w-6 h-6" aria-hidden="true" />;
    case 'mail':
      return <Mail className="w-6 h-6" aria-hidden="true" />;
    case 'task_alt':
      return <CheckCircle2 className="w-6 h-6" aria-hidden="true" />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-2xl">
          <h2 className="font-display-heading text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.015em] font-bold text-primary dark:text-surface [text-wrap:balance]">
            How I Can Support Your Business
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-surface-container-lowest dark:bg-primary border border-outline-variant dark:border-outline rounded-xl p-8 flex flex-col justify-between space-y-6 hover:border-secondary dark:hover:border-secondary-fixed hover:shadow-sm transition-colors duration-200"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-secondary-container/40 dark:bg-secondary/20 flex items-center justify-center text-secondary dark:text-secondary-fixed">
                  <ServiceIcon icon={service.icon} />
                </div>
                <h3 className="font-display-heading text-[20px] leading-[28px] font-semibold text-primary dark:text-surface">
                  {service.title}
                </h3>
                <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
                  {service.description}
                </p>
              </div>
              <div>
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 text-[14px] leading-5 tracking-[0.02em] font-semibold text-secondary dark:text-secondary-fixed hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                >
                  Discuss This Service
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
