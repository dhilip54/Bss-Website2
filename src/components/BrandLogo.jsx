import React, { useEffect, useMemo, useState } from "react";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return;
    const onChange = () => setReduced(Boolean(media.matches));
    onChange();
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
}

export default function BrandLogo({
  src,
  name = "Brilliant Systems Solutions",
  showName = true,
  size = 40,
  className = "",
}) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const style = useMemo(
    () => ({
      width: size,
      height: size,
    }),
    [size],
  );

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`bss-orbit ${mounted ? "is-mounted" : ""} ${
          reducedMotion ? "reduce-motion" : ""
        }`}
        style={style}
        aria-hidden="true"
      >
        <div className="bss-orbit-inner">
          {src ? (
            <img
              src={src}
              alt=""
              className="w-full h-full object-contain"
              draggable="false"
            />
          ) : (
            <svg
              viewBox="0 0 64 64"
              className="w-full h-full"
              role="img"
              aria-label="BSS"
            >
              <defs>
                <linearGradient id="bss_g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--color-primary)" />
                  <stop offset="0.55" stopColor="var(--color-secondary)" />
                  <stop offset="1" stopColor="#1f9fe6" />
                </linearGradient>
                <filter id="bss_shadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="rgba(0,0,0,0.35)" />
                </filter>
              </defs>

              <g filter="url(#bss_shadow)">
                <path
                  className="bss-stroke"
                  d="M18 46V18h13c5 0 9 3 9 7 0 3-2 6-5 7 4 1 6 4 6 7 0 5-4 9-10 9H18zm8-17h4c2 0 3-1 3-2s-1-2-3-2h-4v4zm0 12h5c2 0 3-1 3-3s-1-3-3-3h-5v6z"
                  fill="url(#bss_g)"
                />
                <path
                  className="bss-swoosh"
                  d="M41 18c7 3 11 8 11 14 0 10-11 18-25 18"
                  fill="none"
                  stroke="url(#bss_g)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  className="bss-swoosh bss-swoosh-2"
                  d="M44 22c4 2 6 5 6 9 0 6-7 11-16 12"
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          )}
        </div>
      </div>

      {showName && (
        <div className="leading-tight">
          <div className="text-white font-extrabold tracking-tight text-base">
            {name}
          </div>
          <div className="text-white/60 text-xs font-semibold tracking-wide uppercase">
            Software • Solutions • Services
          </div>
        </div>
      )}
    </div>
  );
}

