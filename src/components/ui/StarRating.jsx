import { StarIcon } from './Icons.jsx';

export function StarRating({ value = 0, size = 15, showValue = false }) {
  const numeric = Number(value) || 0;
  const rounded = Math.round(numeric);

  return (
    <span className="d-inline-flex align-items-center gap-1">
      <span
        className="mercora-stars"
        aria-label={`Rated ${numeric.toFixed(1)} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon key={star} size={size} filled={star <= rounded} />
        ))}
      </span>
      {showValue && (
        <span className="small fw-semibold tabular-nums mercora-text-slate">
          {numeric.toFixed(1)}
        </span>
      )}
    </span>
  );
}

export function StarRatingInput({ value = 0, onChange }) {
  return (
    <div className="d-inline-flex align-items-center gap-1" role="radiogroup" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const selected = star <= value;
        return (
          <button
            key={star}
            type="button"
            className="mercora-star-btn"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star === 1 ? '' : 's'}`}
            onClick={() => onChange(star)}
          >
            <StarIcon size={24} filled={selected} />
          </button>
        );
      })}
      <span className="small text-secondary ms-2 tabular-nums">
        {value > 0 ? `${value} / 5` : 'Select rating'}
      </span>
    </div>
  );
}
