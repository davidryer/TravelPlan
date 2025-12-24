import { useEffect, useMemo, useRef } from 'react';
import type { Trip } from '../types';
import { DayBox } from './DayBox';

type Props = {
  trip: Trip;
  /** When set, list will scroll that day into view */
  scrollToDayId?: string;
  onScrolledToDay?: (dayId: string) => void;
  onActiveDayChange?: (dayId: string) => void;
};

export function ListView({ trip, scrollToDayId, onScrolledToDay, onActiveDayChange }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dayRefs = useMemo(() => new Map<string, HTMLElement>(), []);

  // Scroll to selected day (Calendar -> List)
  useEffect(() => {
    if (!scrollToDayId) return;
    const el = dayRefs.get(scrollToDayId);
    if (!el) return;

    // Stable, predictable scroll positioning.
    el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    onScrolledToDay?.(scrollToDayId);
  }, [scrollToDayId, dayRefs, onScrolledToDay]);

  // List -> Calendar: active day based on visibility.
  useEffect(() => {
    const rootEl = containerRef.current;
    if (!rootEl) return;

    const items = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-day-id]'));
    if (!items.length) return;

    let lastActive: string | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        // Prefer the most-visible intersecting entry.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        const top = visible[0]?.target as HTMLElement | undefined;
        const id = top?.dataset.dayId;
        if (id && id !== lastActive) {
          lastActive = id;
          onActiveDayChange?.(id);
        }
      },
      // root: viewport (page scroll), matching the "pure vertical scroll" reading model.
      { root: null, threshold: [0.15, 0.3, 0.5, 0.65] },
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onActiveDayChange]);

  return (
    <div ref={containerRef} className="tp-list" role="region" aria-label="Itinerary list">
      {trip.days.map((d) => (
        <div
          key={d.id}
          ref={(node) => {
            if (!node) return;
            dayRefs.set(d.id, node);
          }}
          className="tp-list__dayWrap"
        >
          <DayBox day={d} />
        </div>
      ))}
    </div>
  );
}

