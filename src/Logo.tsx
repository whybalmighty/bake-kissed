// BakeKissedLogo.tsx — SVG logo for Bake Kissed by Krister Blauta
// Playful maximalist: pastel rainbow cake with sparkles

export function BakeKissedLogo({ size = 200 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bake Kissed by Krister Blauta logo"
    >
      {/* ── Outer glow ring ── */}
      <circle cx="100" cy="100" r="95" fill="url(#bgGrad)" />
      <circle cx="100" cy="100" r="93" fill="none" stroke="url(#ringGrad)" strokeWidth="2" strokeDasharray="4 3" />

      {/* ── Cake plate ── */}
      <ellipse cx="100" cy="148" rx="52" ry="9" fill="#F0A8C0" opacity="0.5" />

      {/* ── Cake bottom tier ── */}
      <rect x="58" y="120" width="84" height="30" rx="6" fill="#F9D7E3" />
      <rect x="58" y="120" width="84" height="6" rx="3" fill="#F0A8C0" />
      {/* rainbow stripe on bottom tier */}
      <rect x="58" y="128" width="14" height="5" fill="#FFB3C6" />
      <rect x="72" y="128" width="12" height="5" fill="#FFD580" />
      <rect x="84" y="128" width="12" height="5" fill="#B5EAD7" />
      <rect x="96" y="128" width="12" height="5" fill="#C7CEEA" />
      <rect x="108" y="128" width="12" height="5" fill="#FFDAC1" />
      <rect x="120" y="128" width="14" height="5" fill="#FF9AA2" />
      {/* rosette dots bottom */}
      <circle cx="72" cy="137" r="3" fill="#F0A8C0" />
      <circle cx="88" cy="137" r="3" fill="#C49FE0" />
      <circle cx="104" cy="137" r="3" fill="#F0A8C0" />
      <circle cx="120" cy="137" r="3" fill="#C49FE0" />
      <circle cx="136" cy="137" r="3" fill="#F0A8C0" />

      {/* ── Cake top tier ── */}
      <rect x="70" y="88" width="60" height="34" rx="6" fill="#E8D5F5" />
      <rect x="70" y="88" width="60" height="6" rx="3" fill="#C49FE0" />
      {/* rainbow stripe on top tier */}
      <rect x="70" y="96" width="10" height="4" fill="#FFB3C6" />
      <rect x="80" y="96" width="10" height="4" fill="#FFD580" />
      <rect x="90" y="96" width="10" height="4" fill="#B5EAD7" />
      <rect x="100" y="96" width="10" height="4" fill="#C7CEEA" />
      <rect x="110" y="96" width="10" height="4" fill="#FFDAC1" />
      <rect x="120" y="96" width="10" height="4" fill="#FF9AA2" />
      {/* rosette dots top */}
      <circle cx="82" cy="107" r="2.5" fill="#C49FE0" />
      <circle cx="96" cy="107" r="2.5" fill="#F0A8C0" />
      <circle cx="110" cy="107" r="2.5" fill="#C49FE0" />
      <circle cx="124" cy="107" r="2.5" fill="#F0A8C0" />

      {/* ── Candle ── */}
      <rect x="96" y="66" width="8" height="24" rx="4" fill="url(#candleGrad)" />
      {/* flame */}
      <ellipse cx="100" cy="62" rx="4" ry="6" fill="#FFD580" />
      <ellipse cx="100" cy="61" rx="2" ry="3.5" fill="#FFB347" />
      <ellipse cx="100" cy="60" rx="1" ry="2" fill="#fff" opacity="0.7" />

      {/* ── Sparkles ── */}
      {/* top left */}
      <g transform="translate(44,58)">
        <line x1="0" y1="-8" x2="0" y2="8" stroke="#D4A847" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-8" y1="0" x2="8" y2="0" stroke="#D4A847" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-5" y1="-5" x2="5" y2="5" stroke="#D4A847" strokeWidth="1" strokeLinecap="round" />
        <line x1="5" y1="-5" x2="-5" y2="5" stroke="#D4A847" strokeWidth="1" strokeLinecap="round" />
      </g>
      {/* top right */}
      <g transform="translate(158,52)">
        <line x1="0" y1="-6" x2="0" y2="6" stroke="#C49FE0" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-6" y1="0" x2="6" y2="0" stroke="#C49FE0" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-4" y1="-4" x2="4" y2="4" stroke="#C49FE0" strokeWidth="1" strokeLinecap="round" />
        <line x1="4" y1="-4" x2="-4" y2="4" stroke="#C49FE0" strokeWidth="1" strokeLinecap="round" />
      </g>
      {/* bottom right small */}
      <g transform="translate(152,130)">
        <line x1="0" y1="-5" x2="0" y2="5" stroke="#F0A8C0" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="-5" y1="0" x2="5" y2="0" stroke="#F0A8C0" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* small dots scattered */}
      <circle cx="52" cy="100" r="2.5" fill="#FFD580" />
      <circle cx="148" cy="95" r="2" fill="#FFB3C6" />
      <circle cx="62" cy="70" r="1.8" fill="#C49FE0" />
      <circle cx="140" cy="112" r="2" fill="#B5EAD7" />
      <circle cx="45" cy="130" r="1.5" fill="#D4A847" />
      <circle cx="155" cy="68" r="1.5" fill="#F0A8C0" />
      <circle cx="35" cy="85" r="1.2" fill="#FFB3C6" />

      {/* ── Heart accent ── */}
      <path d="M100 80 C100 80 107 73 113 76 C119 79 119 88 100 96 C81 88 81 79 87 76 C93 73 100 80 100 80Z"
        fill="none" stroke="#F0A8C0" strokeWidth="1.5" opacity="0.6" />

      {/* ── Gradients ── */}
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff5f9" />
          <stop offset="100%" stopColor="#f4eafd" />
        </radialGradient>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0A8C0" />
          <stop offset="33%" stopColor="#C49FE0" />
          <stop offset="66%" stopColor="#D4A847" />
          <stop offset="100%" stopColor="#F0A8C0" />
        </linearGradient>
        <linearGradient id="candleGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFB3C6" />
          <stop offset="50%" stopColor="#E8D5F5" />
          <stop offset="100%" stopColor="#FFD580" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// Full lockup: logo mark + wordmark stacked
export function BakeKissedLockup({ size = 200 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <BakeKissedLogo size={size} />
      <div style={{ textAlign: 'center', lineHeight: 1.1 }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: `${size * 0.14}px`,
          color: '#C0606A',
          letterSpacing: '0.02em',
        }}>
          Bake Kissed
        </div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: `${size * 0.065}px`,
          color: '#D4A847',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}>
          by Krister Blauta
        </div>
      </div>
    </div>
  )
}
