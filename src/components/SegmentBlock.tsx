import type { Segment } from '../types';

type Props = {
  segment: Segment;
};

const TYPE_LABEL: Record<Segment['type'], string> = {
  lodging: 'Lodging',
  transit: 'Transit',
  activity: 'Activity',
  meal: 'Meal',
  note: 'Note',
};

export function SegmentBlock({ segment }: Props) {
  return (
    <div className={`tp-seg tp-seg--${segment.type}`}>
      <div className="tp-seg__row">
        <div className="tp-seg__meta">
          {segment.time ? <span className="tp-seg__time">{segment.time}</span> : null}
          <span className="tp-seg__type">{TYPE_LABEL[segment.type]}</span>
        </div>
        {segment.location ? <div className="tp-seg__location">{segment.location}</div> : null}
      </div>

      <div className="tp-seg__title">{segment.title}</div>
      {segment.subtitle ? <div className="tp-seg__subtitle">{segment.subtitle}</div> : null}
      {segment.notes ? <div className="tp-seg__notes">{segment.notes}</div> : null}

      {segment.links?.length ? (
        <div className="tp-seg__links">
          {segment.links.map((l) => (
            <a key={`${segment.id}_${l.url}`} className="tp-link" href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}

