'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, type Transition } from 'framer-motion';
import { faqGroups } from '@/lib/faq-data';

const ease = [0.0, 0.0, 0.2, 1.0] as [number, number, number, number];

interface NavLinkProps {
  id: string;
  label: string;
}
function NavLink({ id, label }: NavLinkProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={`#${id}`}
      className="block text-sm font-medium px-3 py-2 rounded-lg transition-colors"
      style={{
        color: hovered ? 'var(--ls-blue-primary)' : 'var(--ls-muted)',
        background: hovered ? 'var(--ls-blue-tint)' : 'transparent',
        transition: 'color 150ms ease, background 150ms ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </a>
  );
}

export function FAQAccordion() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const toggle = (key: string) => setOpenKey((prev) => (prev === key ? null : key));

  return (
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
      {/* Sticky category nav */}
      <nav
        aria-label="FAQ categories"
        className="w-full lg:w-40 shrink-0 lg:sticky lg:top-28"
      >
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'var(--ls-muted)' }}
        >
          Jump to
        </p>
        <ul className="flex flex-row lg:flex-col gap-1 flex-wrap">
          {faqGroups.map(({ id, label }) => (
            <li key={id}>
              <NavLink id={id} label={label} />
            </li>
          ))}
        </ul>
      </nav>

      {/* Accordion groups */}
      <div className="flex-1 min-w-0 space-y-12">
        {faqGroups.map((group) => (
          <div key={group.id} id={group.id} className="scroll-mt-28">
            <h2
              className="pb-4 mb-1"
              style={{
                borderBottom: '2px solid var(--ls-border)',
                fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
                letterSpacing: '-0.01em',
              }}
            >
              {group.label}
            </h2>

            {group.items.map((item, i) => {
              const key = `${group.id}-${i}`;
              const isOpen = openKey === key;
              return (
                <div key={key} style={{ borderBottom: '1px solid var(--ls-border)' }}>
                  <button
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    onClick={() => toggle(key)}
                    aria-expanded={isOpen}
                  >
                    <span
                      className="font-semibold text-[0.9375rem] leading-snug"
                      style={{ color: 'var(--ls-text)' }}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      size={17}
                      aria-hidden
                      style={{
                        color: 'var(--ls-muted)',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                      }}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease } satisfies Transition}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          className="pb-5 text-[0.9375rem] leading-relaxed"
                          style={{ color: 'var(--ls-muted)', maxWidth: 660 }}
                        >
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
