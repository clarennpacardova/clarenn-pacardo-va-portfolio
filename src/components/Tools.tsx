import { FileText, Headphones, ListChecks, MessageCircle } from 'lucide-react';
import { TOOL_CATEGORIES, type ToolCategory } from '../data/portfolioData';

function ToolCategoryIcon({ icon }: { icon: ToolCategory['icon'] }) {
  switch (icon) {
    case 'chat':
      return <MessageCircle className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
    case 'headset':
      return <Headphones className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
    case 'checklist':
      return <ListChecks className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
    case 'documentation':
      return <FileText className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />;
  }
}

export function Tools() {
  return (
    <section id="tools" className="py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-2xl">
          <h2 className="font-display-heading text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.015em] font-bold text-primary dark:text-surface [text-wrap:balance]">
            Tools and Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="bg-surface-container-lowest dark:bg-primary border border-outline-variant dark:border-outline rounded-xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start gap-2.5 text-secondary dark:text-secondary-fixed">
                <span className="mt-0.5">
                  <ToolCategoryIcon icon={category.icon} />
                </span>
                <h3 className="font-display-heading text-[16px] leading-6 font-semibold text-primary dark:text-surface">
                  {category.title}
                </h3>
              </div>
              <div className="rounded-lg border border-dashed border-outline-variant dark:border-outline bg-surface-container-low dark:bg-primary-container p-4 text-center">
                <span className="text-[13px] leading-5 font-medium text-on-surface-variant dark:text-on-primary-container">
                  {category.workflowFocus}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
