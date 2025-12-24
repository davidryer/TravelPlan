const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function assertIsoDate(date: string): void {
  if (!ISO_DATE_RE.test(date)) {
    throw new Error(`Invalid ISO date (expected YYYY-MM-DD): "${date}"`);
  }
}

export function parseIsoDate(date: string): Date {
  assertIsoDate(date);
  // Use UTC midnight to avoid local TZ day-shift.
  return new Date(`${date}T00:00:00.000Z`);
}

export function formatMonthYear(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    date,
  );
}

export function formatWeekdayShort(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(date);
}

export function formatDateLong(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatRange(startIso: string, endIso: string): string {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });
  return `${fmt.format(start)} – ${fmt.format(end)}`;
}

export function isoToKey(iso: string): string {
  assertIsoDate(iso);
  return iso;
}

export function addDays(iso: string, days: number): string {
  const d = parseIsoDate(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function compareIso(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function isBetweenInclusive(iso: string, startIso: string, endIso: string): boolean {
  return iso >= startIso && iso <= endIso;
}

export type CalendarCell = {
  iso: string;
  inMonth: boolean;
};

export function getMonthGrid(monthAnchor: Date): CalendarCell[] {
  // monthAnchor should be any date within the desired month (UTC)
  const year = monthAnchor.getUTCFullYear();
  const month = monthAnchor.getUTCMonth();
  const first = new Date(Date.UTC(year, month, 1));
  const startWeekday = first.getUTCDay(); // 0 = Sun

  const gridStart = new Date(first);
  gridStart.setUTCDate(first.getUTCDate() - startWeekday);

  const cells: CalendarCell[] = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(gridStart);
    d.setUTCDate(gridStart.getUTCDate() + i);
    const iso = d.toISOString().slice(0, 10);
    cells.push({ iso, inMonth: d.getUTCMonth() === month });
  }
  return cells;
}

export function getMonthsBetween(startIso: string, endIso: string): Date[] {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);

  const months: Date[] = [];
  const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
  const last = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 1));

  while (cursor <= last) {
    months.push(new Date(cursor));
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  return months;
}

