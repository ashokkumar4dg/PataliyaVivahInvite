'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import content from '../content/content.json';
import families from '../content/families.json';
import { triggerHaptic } from '../lib/haptics';

const INITIAL_VISIBLE = 6;

export function Stage3Family() {
  const [openId, setOpenId] = useState<string | null>('bhuada');
  const [expandedAll, setExpandedAll] = useState<Record<string, boolean>>({});

  return (
    <section className="pattern-ivory px-5 py-12">
      <div className="mx-auto max-w-md">
        <h2 className="text-center font-hi-display text-[clamp(26px,7vw,34px)] leading-[1.25] text-maroon">
          {content.family.heading}
        </h2>

        <div className="mt-7 space-y-3">
          {families.groups.map((group) => {
            const isOpen = openId === group.id;
            const showAll = !!expandedAll[group.id];
            const hasMore = group.members.length > INITIAL_VISIBLE;
            const visibleMembers = showAll
              ? group.members
              : group.members.slice(0, INITIAL_VISIBLE);

            return (
              <div
                key={group.id}
                className="overflow-hidden rounded-lg border border-gold bg-ivory shadow-royal"
              >
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setOpenId(isOpen ? null : group.id);
                  }}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left min-h-[48px] focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <span className="font-hi-heading text-[20px] text-maroon">{group.title}</span>
                  {isOpen ? (
                    <Minus size={18} strokeWidth={1.5} className="text-gold" />
                  ) : (
                    <Plus size={18} strokeWidth={1.5} className="text-gold" />
                  )}
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-gold/30 px-4 py-3">
                      {group.members.some((m) => m.includes(' - ')) ? (
                        <>
                          <ul className="space-y-1.5 font-hi-body text-[16px] text-maroon/90">
                            {visibleMembers.map((m, idx) => (
                              <li key={idx}>{m}</li>
                            ))}
                          </ul>

                          {hasMore && (
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic(8);
                                setExpandedAll((prev) => ({
                                  ...prev,
                                  [group.id]: !prev[group.id],
                                }));
                              }}
                              className="mt-3 font-hi-body text-sm font-medium text-teal underline underline-offset-4"
                            >
                              {showAll ? 'कम देखें' : `और देखें (${group.members.length - INITIAL_VISIBLE}+)`}
                            </button>
                          )}
                        </>
                      ) : (
                        <p className="font-hi-body text-[16px] leading-[1.8] text-maroon/90">
                          {group.members.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
