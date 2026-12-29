import React, { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => {
  const gradId = `brand-grad-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <span className={`block rounded-[27.5%] btn-shine ${className}`} aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        fill="none"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="48%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        <rect width="40" height="40" rx="11" fill={`url(#${gradId})`} />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="10.25"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />

        {/* Geometric Q arc opening toward bottom-right */}
        <path
          d="M 18.2 26.7 A 8.5 8.5 0 1 1 26.7 18.2"
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* 4-point AI sparkle forming the Q tail */}
        <path
          d="M 27.8 21.6 Q 28.5 27.1 34.0 27.8 Q 28.5 28.5 27.8 34.0 Q 27.1 28.5 21.6 27.8 Q 27.1 27.1 27.8 21.6 Z"
          fill="#ffffff"
        />
      </svg>
    </span>
  );
};

export default BrandLogo;
