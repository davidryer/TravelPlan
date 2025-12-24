import type { Day } from '../types';
import { formatDateLong, parseIsoDate } from '../utils/date';
import { SegmentBlock } from './SegmentBlock';

type Props = {
  day: Day;
};

export function DayBox({ day }: Props) {
  const date = parseIsoDate(day.date);

  return (
    <section className="tp-day" data-day-id={day.id} data-day-iso={day.date}>
      <header className="tp-day__header">
        <div className="tp-day__headerLeft">
          <div className="tp-day__label">{day.label}</div>
          <div className="tp-day__sub">
            <span className="tp-day__date">{formatDateLong(date)}</span>
            <span className="tp-dot" aria-hidden="true">
              •
            </span>
            <span className="tp-day__city">{day.city}</span>
          </div>
        </div>
      </header>

      <div className="tp-day__body">
        {day.segments.map((s) => (
          <SegmentBlock key={s.id} segment={s} />
        ))}
      </div>
    </section>
  );
}

