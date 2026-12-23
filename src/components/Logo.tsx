/** AF monogram: the F's middle arm doubles as the crossbar of the A. */
export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="afg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C3AED" /><stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#afg)" />
      <path d="M9 31 20 9v22M20 9h12M14 21h15" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="square" />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="#home" className="logo" dir="ltr" aria-label="ARASHK FONTS، صفحهٔ خانه">
      <Mark />
      <span><strong>ARASHK</strong><em>FONTS</em></span>
    </a>
  );
}
