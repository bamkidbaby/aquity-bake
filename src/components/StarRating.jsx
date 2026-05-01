import React from "react";

const StarRating = ({ rating, size = 14 }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} stars`}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.49L10 14.27l-4.94 2.43.94-5.49-4-3.9 5.53-.8z"
            fill={
              i < full
                ? "#FBBF24"
                : half && i === full
                  ? "url(#half)"
                  : "#E5E7EB"
            }
            stroke={i < full || (half && i === full) ? "#FBBF24" : "#E5E7EB"}
            strokeWidth="0.5"
          />
          <defs>
            <linearGradient id="half" x1="0" x2="1" y1="0" y2="0">
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="50%" stopColor="#E5E7EB" />
            </linearGradient>
          </defs>
        </svg>
      ))}
    </span>
  );
};

export default StarRating;
