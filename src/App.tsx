import { useCallback, useMemo, useState } from 'react';
import { sampleTrip } from './data/sampleTrip';
import type { Day, Trip } from './types';
import { formatRange } from './utils/date';
import { CalendarView } from './components/CalendarView';
import { ListView } from './components/ListView';
import { ViewModeToggle, type ViewMode } from './components/ViewModeToggle';

type AppState = {
  trip: Trip;
  viewMode: ViewMode;
  activeDayId?: string;
  pendingScrollToDayId?: string;
};

export function App() {
  const [state, setState] = useState<AppState>(() => ({
    trip: sampleTrip,
    viewMode: 'list',
    activeDayId: sampleTrip.days[0]?.id,
  }));

  const dayById = useMemo(() => new Map(state.trip.days.map((d) => [d.id, d] as const)), [state.trip.days]);

  const onSelectDayFromCalendar = useCallback((day: Day) => {
    setState((s) => ({
      ...s,
      viewMode: 'list',
      activeDayId: day.id,
      pendingScrollToDayId: day.id,
    }));
  }, []);

  const onListActiveDayChange = useCallback((dayId: string) => {
    setState((s) => (s.activeDayId === dayId ? s : { ...s, activeDayId: dayId }));
  }, []);

  const onScrolledToDay = useCallback((dayId: string) => {
    setState((s) => (s.pendingScrollToDayId === dayId ? { ...s, pendingScrollToDayId: undefined } : s));
  }, []);

  const activeDay = state.activeDayId ? dayById.get(state.activeDayId) : undefined;
  const tripRange = formatRange(state.trip.startDate, state.trip.endDate);

  return (
    <div className="tp-root">
      <div className="tp-shell">
        <header className="tp-topbar">
          <div className="tp-topbar__left">
            <div className="tp-topbar__title">{state.trip.name}</div>
            <div className="tp-topbar__meta">
              <span className="tp-topbar__range">{tripRange}</span>
              {activeDay ? (
                <>
                  <span className="tp-dot" aria-hidden="true">
                    •
                  </span>
                  <span className="tp-topbar__activeDay">
                    {activeDay.label} ({activeDay.city})
                  </span>
                </>
              ) : null}
            </div>
          </div>

          <div className="tp-topbar__right">
            <div className="tp-topbar__toggle">
              <ViewModeToggle
                value={state.viewMode}
                onChange={(mode) => setState((s) => ({ ...s, viewMode: mode }))}
              />
            </div>
          </div>
        </header>

        <main className={`tp-main tp-main--mode-${state.viewMode}`}>
          <aside className="tp-pane tp-pane--calendar" aria-label="Calendar">
            <CalendarView trip={state.trip} activeDayId={state.activeDayId} onSelectDay={onSelectDayFromCalendar} />
          </aside>

          <section className="tp-pane tp-pane--list" aria-label="Itinerary">
            <ListView
              trip={state.trip}
              scrollToDayId={state.pendingScrollToDayId}
              onScrolledToDay={onScrolledToDay}
              onActiveDayChange={onListActiveDayChange}
            />
          </section>
        </main>
      </div>
    </div>
  );
}

