export type SegmentType = 'lodging' | 'transit' | 'activity' | 'meal' | 'note';

export type SegmentLink = {
  label: string;
  url: string;
};

export type Segment = {
  id: string;
  type: SegmentType;
  title: string;
  subtitle?: string;
  time?: string;
  location?: string;
  notes?: string;
  links?: SegmentLink[];
};

export type Day = {
  id: string;
  /** ISO date (YYYY-MM-DD) in trip timezone context */
  date: string;
  label: string;
  city: string;
  segments: Segment[];
};

export type Trip = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  timeZone: string;
  notes?: string;
  days: Day[];
};

