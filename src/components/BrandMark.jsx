import { studioConfig } from '../config/studioConfig';

/**
 * Geometric PixelCraft Studio logo mark + wordmark.
 */
export function BrandMark({ light = true }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={light ? '#0F172A' : '#060A13'}
          stroke={light ? '#1E293B' : '#0F172A'}
          strokeWidth="2"
        />
        <rect x="16" y="16" width="12" height="12" rx="2.5" fill="#2563EB" />
        <rect x="32" y="16" width="16" height="12" rx="2.5" fill="#FFFFFF" />
        <rect x="16" y="32" width="12" height="16" rx="2.5" fill="#FFFFFF" />
        <rect
          x="32"
          y="32"
          width="12"
          height="12"
          rx="2.5"
          fill="#3B82F6"
          fillOpacity="0.35"
          stroke="#3B82F6"
          strokeWidth="2"
        />
      </svg>
      <span
        className={`font-display text-base font-bold tracking-tight ${
          light ? 'text-white' : 'text-midnight-950'
        }`}
      >
        {studioConfig.brand.name}
      </span>
    </span>
  );
}
