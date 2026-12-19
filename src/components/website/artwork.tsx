/**
 * Drawn stand-ins for the two photos in the Figma file. To use the originals,
 * export them and replace these with next/image.
 */
export function SunsetYoga({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 211 220" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Silhouette of a yoga pose at sunset">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f7f9c" />
          <stop offset="0.45" stopColor="#c9a3a0" />
          <stop offset="0.72" stopColor="#f0a27c" />
          <stop offset="0.8" stopColor="#7d4b4d" />
          <stop offset="1" stopColor="#2a1c24" />
        </linearGradient>
      </defs>
      <rect width="211" height="220" fill="url(#dusk)" />
      <path d="M0 170h211v50H0z" fill="#1f161d" opacity="0.75" />
      <g fill="none" stroke="#17121a" strokeLinecap="round" strokeLinejoin="round">
        <path d="M112 152 C112 126 128 112 139 92" strokeWidth="22" />
        <path d="M140 92 C156 78 172 66 193 48" strokeWidth="8" />
        <path d="M134 94 C150 70 166 60 186 46" strokeWidth="7" />
        <path d="M110 154 L70 138 L62 180" strokeWidth="14" />
        <path d="M114 156 L160 178 L203 182" strokeWidth="12" />
      </g>
      <circle cx="122" cy="80" r="11" fill="#17121a" />
    </svg>
  );
}

export function PortraitAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 58 58" className={className} role="img" aria-label="Maya Chen">
      <rect width="58" height="58" fill="#c8b3bb" />
      <path d="M12 58c1-11 8-15 17-15s16 4 17 15Z" fill="#8d6f7c" />
      <path d="M24 34h10v11c-3 3-7 3-10 0Z" fill="#d9a98f" />
      <ellipse cx="29" cy="27" rx="10.5" ry="13" fill="#e6b99f" />
      <path d="M17 29C15 14 21 8 29 8s14 6 12 21c-2-5-3-9-5-12-5 2-10 2-14 0-2 3-3 7-5 12Z" fill="#33241f" />
    </svg>
  );
}
