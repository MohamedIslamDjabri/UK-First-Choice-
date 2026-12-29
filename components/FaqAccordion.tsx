'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: AccordionItemData[];
  defaultOpenIndex?: number | null;
  compact?: boolean;
}

export function FaqAccordion({
  items,
  defaultOpenIndex = 0,
  compact = false,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenIndex !== null && items[defaultOpenIndex]
      ? items[defaultOpenIndex].id
      : null
  );

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-pure-white border border-light-outline-variant rounded-md divide-y divide-light-outline-variant overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id} className="transition-colors duration-200">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  'group w-full flex items-center justify-between gap-4 text-left cursor-pointer transition-colors duration-200 hover:bg-light-surface-container-low/70 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-deep-navy',
                  compact ? 'px-5 py-4' : 'px-6 py-5'
                )}
              >
                <span
                  className={cn(
                    'font-body font-semibold text-deep-navy leading-snug transition-colors duration-200 group-hover:text-light-accent-text',
                    compact ? 'text-[15px]' : 'text-[16px] sm:text-[17px]'
                  )}
                >
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-deep-navy shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen && 'rotate-180 text-light-accent-text'
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    'text-dark-grey text-[15px] leading-relaxed',
                    compact ? 'px-5 pb-5' : 'px-6 pb-6'
                  )}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
