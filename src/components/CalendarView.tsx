import type { Day, Trip } from '../types';
import { formatMonthYear, formatWeekdayShort, getMonthGrid, getMonthsBetween, isBetweenInclusive, parseIsoDate } from '../utils/date';

type Props = {
  trip: Trip;
  activeDayId?: string;
  onSelectDay: (day: Day) => void;
};

function hasLodging(day: Day): boolean {
  return day.segments.some((s) => s.type === 'lodging');
}

function isTravelHeavy(day: Day): boolean {
  const transitCount = day.segments.filter((s) => s.type === 'transit').length;
  return transitCount >= 2 || (transitCount >= 1 && day.segments.length >= 4);
}

export function CalendarView({ trip, activeDayId, onSelectDay }: Props) {
  const dayByIso = new Map(trip.days.map((d) => [d.date, d] as const));
  const months = getMonthsBetween(trip.startDate, trip.endDate);

  return (
    <div className="tp-cal">
      {months.map((m) => {
        const label = formatMonthYear(m);
        const grid = getMonthGrid(m);
        const weekday = grid.slice(0, 7).map((c) => formatWeekdayShort(parseIsoDate(c.iso)));

        return (
          <section key={label} className="tp-cal__month" aria-label={label}>
            <div className="tp-cal__monthTitle">{label}</div>

            <div className="tp-cal__weekdayRow" aria-hidden="true">
              {weekday.map((w) => (
                <div key={w} className="tp-cal__weekday">
                  {w}
                </div>
              ))}
            </div>

            <div className="tp-cal__grid" role="grid">
              {grid.map((cell) => {
                const day = dayByIso.get(cell.iso);
                const inTripRange = isBetweenInclusive(cell.iso, trip.startDate, trip.endDate);
                const isActive = Boolean(day && day.id === activeDayId);

                const isMuted = !cell.inMonth || !inTripRange;
                const isClickable = Boolean(day);

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    role="gridcell"
                    className={[
                      'tp-cal__cell',
                      isMuted ? 'is-muted' : '',
                      day ? 'is-trip' : '',
                      isActive ? 'is-active' : '',
                    ].join(' ')}
                    onClick={() => (day ? onSelectDay(day) : undefined)}
                    disabled={!isClickable}
                    aria-label={
                      day
                        ? `${day.label}, ${day.city}, ${cell.iso}`
                        : `No trip day, ${cell.iso}`
                    }
                  >
                    <div className="tp-cal__cellTop">
                      <div className="tp-cal__dayNum">{cell.iso.slice(8, 10)}</div>
                      {day ? (
                        <div className="tp-cal__markers" aria-hidden="true">
                          {hasLodging(day) ? <span className="tp-cal__marker tp-cal__marker--lodging" /> : null}
                          {isTravelHeavy(day) ? <span className="tp-cal__marker tp-cal__marker--travel" /> : null}
                        </div>
                      ) : (
                        <div className="tp-cal__markers" aria-hidden="true" />
                      )}
                    </div>

                    {day ? (
                      <div className="tp-cal__cellBody">
                        <div className="tp-cal__label">{day.label}</div>
                        <div className="tp-cal__city">{day.city}</div>
                      </div>
                    ) : (
                      <div className="tp-cal__cellBody" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

