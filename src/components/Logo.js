import React from "react";
import "./Logo.css";

export function LogoMark({ size = 40, glow = false }) {
  return (
    <svg
      className={`logo-mark${glow ? " logo-mark--glow" : ""}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* corner brackets */}
      <g fill="var(--c-green)">
        <rect x="14" y="14" width="34" height="8" />
        <rect x="14" y="14" width="8" height="34" />
        <rect x="72" y="14" width="34" height="8" />
        <rect x="98" y="14" width="8" height="34" />
        <rect x="14" y="72" width="8" height="34" />
        <rect x="14" y="98" width="34" height="8" />
        <rect x="98" y="72" width="8" height="34" />
        <rect x="72" y="98" width="34" height="8" />
      </g>

      {/* M mark */}
      <path
        d="M32 88 L32 32 L61 62"
        stroke="var(--c-green)"
        strokeWidth="13"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />
      <path
        d="M61 62 L90 32 L90 88"
        stroke="var(--c-purple)"
        strokeWidth="13"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />

      {/* spark */}
      <path
        d="M60 72 C61 76 64 79 68 80 C64 81 61 84 60 88 C59 84 56 81 52 80 C56 79 59 76 60 72 Z"
        fill="var(--c-purple-light)"
      />
    </svg>
  );
}

export default function Logo({ size = 40, withText = true, withTagline = false, className = "" }) {
  return (
    <div className={`logo-lockup ${className}`}>
      <LogoMark size={size} />
      {withText && (
        <div className="logo-text">
          <span className="logo-wordmark">
            <span className="logo-wordmark-make">MAKE</span>
            <span className="logo-wordmark-frame">FRAME</span>
          </span>
          {withTagline && <span className="logo-tagline">Solutions</span>}
        </div>
      )}
    </div>
  );
}
