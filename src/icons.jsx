// Neutral gray SVG icons. Each one is 48x48 with a soft tinted tile.
const Tile = ({ bg, children, size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
    <rect width="48" height="48" rx="14" fill={bg} />
    {children}
  </svg>
)

export const IconPin = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M24 9c-6 0-10.5 4.6-10.5 10.4C13.5 27 24 39 24 39s10.5-12 10.5-19.6C34.5 13.6 30 9 24 9z" fill="#4b5563" />
    <circle cx="24" cy="19.5" r="4.2" fill="#fff" />
  </Tile>
)
export const IconPhone = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M15 10h5l2 6-3 2c1.6 3.4 4.2 6 7.6 7.6l2-3 6 2v5c0 1.6-1.4 3-3 3C22 33 13 24 13 13c0-1.6 0.8-3 2-3z" fill="#4b5563" />
  </Tile>
)
export const IconMail = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="10" y="14" width="28" height="20" rx="3.5" fill="#4b5563" />
    <path d="M12 17l12 9 12-9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </Tile>
)
export const IconClock = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="24" cy="24" r="13" fill="#4b5563" />
    <path d="M24 16.5V24l5 3" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </Tile>
)
export const IconParking = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="11" y="11" width="26" height="26" rx="6" fill="#4b5563" />
    <path d="M20 32V16h6.2a5 5 0 010 10H20" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Tile>
)
export const IconBath = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M12 25h24v3a8 8 0 01-8 8h-8a8 8 0 01-8-8v-3z" fill="#4b5563" />
    <path d="M16 25v-9a4 4 0 018 0" fill="none" stroke="#4b5563" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="18" cy="12" r="1.5" fill="#d1d5db" />
    <rect x="15" y="36" width="3" height="3" rx="1" fill="#4b5563" />
    <rect x="30" y="36" width="3" height="3" rx="1" fill="#4b5563" />
  </Tile>
)
export const IconBed = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="10" y="17" width="3.5" height="16" rx="1.5" fill="#4b5563" />
    <rect x="10" y="26" width="28" height="7" rx="2" fill="#6b7280" />
    <rect x="14" y="19" width="10" height="7" rx="2.5" fill="#fff" />
    <path d="M26 26v-3a3 3 0 013-3h6a3 3 0 013 3v3z" fill="#d1d5db" />
    <rect x="34.5" y="26" width="3.5" height="9" rx="1.5" fill="#4b5563" />
  </Tile>
)
export const IconFridge = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="14" y="9" width="20" height="30" rx="4" fill="#6b7280" />
    <path d="M14 22h20" stroke="#fff" strokeWidth="2" />
    <rect x="18" y="14" width="2.5" height="5" rx="1.2" fill="#fff" />
    <rect x="18" y="26" width="2.5" height="7" rx="1.2" fill="#fff" />
  </Tile>
)
export const IconSofa = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="13" y="14" width="22" height="12" rx="4" fill="#6b7280" />
    <rect x="9" y="21" width="30" height="12" rx="5" fill="#4b5563" />
    <rect x="13" y="33" width="3" height="4" rx="1" fill="#4b5563" />
    <rect x="32" y="33" width="3" height="4" rx="1" fill="#4b5563" />
  </Tile>
)
export const IconTv = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="9" y="12" width="30" height="20" rx="4" fill="#4b5563" />
    <rect x="12" y="15" width="24" height="14" rx="2" fill="#d1d5db" />
    <path d="M18 36h12" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
  </Tile>
)
export const IconWifi = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M10 21c8-7.5 20-7.5 28 0" fill="none" stroke="#d1d5db" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M15 26.5c5.4-5 12.6-5 18 0" fill="none" stroke="#4b5563" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M20 32c2.4-2.2 5.6-2.2 8 0" fill="none" stroke="#4b5563" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="24" cy="37" r="2.4" fill="#374151" />
  </Tile>
)
export const IconShield = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M24 9l12 4.5V23c0 7-5 12.5-12 15-7-2.500-12-8-12-15v-9.500L24 9z" fill="#4b5563" />
    <path d="M18.500 24l4 4 7.500-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Tile>
)
export const IconFork = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M17 10v9a3 3 0 006 0v-9M20 10v28" fill="none" stroke="#4b5563" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M32 38V10c-4 2-5.500 7-5.500 12 0 2 1.500 3.500 3.500 3.500H32" fill="#4b5563" stroke="#4b5563" strokeWidth="2" strokeLinejoin="round" />
  </Tile>
)
export const IconPlane = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M38 10L10 22l8 3 3 8 4-5 6 5 7-23z" fill="#4b5563" />
    <path d="M18 25l20-15-13 18" fill="#d1d5db" />
  </Tile>
)
export const IconBeach = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M10 22a14 11 0 0128 0H10z" fill="#4b5563" />
    <path d="M17 22a7 11 0 0114 0" fill="#fff" opacity=".55" />
    <path d="M24 22v15" stroke="#374151" strokeWidth="2.800" strokeLinecap="round" />
    <path d="M8 38c4-3 8 3 12 0s8 3 12 0 6 1 8 0" fill="none" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
  </Tile>
)
export const IconTree = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="24" cy="19" r="10" fill="#6b7280" />
    <circle cx="18" cy="23" r="6" fill="#4b5563" />
    <circle cx="30" cy="23" r="6" fill="#4b5563" />
    <rect x="22" y="26" width="4" height="12" rx="1.5" fill="#374151" />
  </Tile>
)
export const IconAccess = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="22" cy="13" r="3.200" fill="#4b5563" />
    <path d="M22 18v10h8l4 8" fill="none" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 22h8" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
    <path d="M18 24a8.500 8.500 0 109 11" fill="none" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
  </Tile>
)
export const IconSnow = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <g stroke="#6b7280" strokeWidth="2.800" strokeLinecap="round">
      <path d="M24 10v28M12 17l24 14M12 31l24-14" />
    </g>
    <circle cx="24" cy="24" r="3" fill="#4b5563" />
  </Tile>
)
export const IconNoSmoke = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="24" cy="24" r="13" fill="none" stroke="#4b5563" strokeWidth="3" />
    <path d="M15 33L33 15" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
    <rect x="17" y="22" width="12" height="4" rx="1.500" fill="#4b5563" />
  </Tile>
)
export const IconBroom = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <path d="M30 9l-8 14" stroke="#4b5563" strokeWidth="3.200" strokeLinecap="round" />
    <path d="M16 24h13l4 14H12z" fill="#6b7280" />
    <path d="M18 30l-1 8M23 30v8M28 30l1 8" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" />
  </Tile>
)
export const IconCamera = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="9" y="15" width="30" height="20" rx="4" fill="#4b5563" />
    <path d="M17 15l2-4h10l2 4" fill="#4b5563" />
    <circle cx="24" cy="25" r="6" fill="#d1d5db" />
    <circle cx="24" cy="25" r="3" fill="#6b7280" />
  </Tile>
)
export const IconGlobe = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="24" cy="24" r="13" fill="#4b5563" />
    <path d="M11 24h26M24 11c-6 6-6 20 0 26M24 11c6 6 6 20 0 26" fill="none" stroke="#fff" strokeWidth="2" />
  </Tile>
)
export const IconKey = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="19" cy="24" r="7" fill="#4b5563" />
    <circle cx="19" cy="24" r="2.600" fill="#d1d5db" />
    <path d="M26 24h13M34 24v5M39 24v4" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
  </Tile>
)
export const IconPeople = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <circle cx="19" cy="18" r="5" fill="#6b7280" />
    <circle cx="31" cy="20" r="4" fill="#6b7280" />
    <path d="M9 36c0-6 4.500-10 10-10s10 4 10 10z" fill="#4b5563" />
    <path d="M28 27c5 0 10 3 10 9h-8" fill="#d1d5db" />
  </Tile>
)
export const IconRuler = (p) => (
  <Tile bg="#f3f4f6" {...p}>
    <rect x="9" y="17" width="30" height="14" rx="3" fill="#6b7280" transform="rotate(-20 24 24)" />
    <g stroke="#fff" strokeWidth="2" strokeLinecap="round" transform="rotate(-20 24 24)">
      <path d="M15 17v5M21 17v7M27 17v5M33 17v7" />
    </g>
  </Tile>
)
export const IconCheck = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#d1d5db" />
    <path d="M7 12.500l3.500 3.500L17 9" fill="none" stroke="#4b5563" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
