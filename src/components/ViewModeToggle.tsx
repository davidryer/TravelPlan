export type ViewMode = 'list' | 'calendar';

type Props = {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
};

export function ViewModeToggle({ value, onChange }: Props) {
  return (
    <div className="tp-toggle" role="tablist" aria-label="Primary view">
      <button
        className={`tp-toggle__btn ${value === 'list' ? 'is-active' : ''}`}
        type="button"
        role="tab"
        aria-selected={value === 'list'}
        onClick={() => onChange('list')}
      >
        List
      </button>
      <button
        className={`tp-toggle__btn ${value === 'calendar' ? 'is-active' : ''}`}
        type="button"
        role="tab"
        aria-selected={value === 'calendar'}
        onClick={() => onChange('calendar')}
      >
        Calendar
      </button>
    </div>
  );
}

