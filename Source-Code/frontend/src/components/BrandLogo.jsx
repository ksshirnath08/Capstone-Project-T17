import React, { useId } from "react";
import "./BrandLogo.css";

function BrandLogo({
  size = 38,
  showText = true,
  subtitle = "",
  variant = "light",
  className = "",
  textSize = "md",
  layout = "row"
}) {
  const uid = useId().replace(/:/g, "");
  const clipId = `pg-lens-${uid}`;

  return (
    <span
      className={`pg-logo pg-logo--${variant} pg-logo--${textSize} pg-logo--${layout} ${className}`.trim()}
    >
      <svg
        className="pg-logo__mark"
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="PotholeGuard AI Logo"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="24" cy="20.5" r="8.8" />
          </clipPath>
        </defs>
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="11"
          fill="#0B2559"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <path
          d="M24 7.5C16.82 7.5 11 13.32 11 20.5C11 28.75 21.15 37.98 23.16 39.72C23.64 40.14 24.36 40.14 24.84 39.72C26.85 37.98 37 28.75 37 20.5C37 13.32 31.18 7.5 24 7.5Z"
          fill="#FFFFFF"
        />
        <g clipPath={`url(#${clipId})`}>
          <circle cx="24" cy="20.5" r="8.8" fill="#1D63DC" />
          <path d="M16.5 30L22.3 11.5H25.7L31.5 30H16.5Z" fill="#0B2559" />
          <path
            d="M17.2 30L22.4 11.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M30.8 30L25.6 11.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <rect x="23.25" y="13.8" width="1.5" height="3.2" rx="0.75" fill="#FFFFFF" />
          <rect x="23.2" y="18.6" width="1.6" height="3.8" rx="0.8" fill="#FFFFFF" />
          <ellipse
            cx="24"
            cy="25.6"
            rx="2.9"
            ry="1.55"
            fill="#1D63DC"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
        </g>
      </svg>

      {showText && (
        <span className="pg-logo__text">
          <span className="pg-logo__title">
            PotholeGuard <span className="pg-logo__accent">AI</span>
          </span>
          {subtitle && <span className="pg-logo__subtitle">{subtitle}</span>}
        </span>
      )}
    </span>
  );
}

export default BrandLogo;
