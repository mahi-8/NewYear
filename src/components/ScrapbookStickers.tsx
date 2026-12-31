import { useId, type ReactNode } from 'react';

interface StickerProps {
  className?: string;
  size?: number;
}

/**
 * Custom original die-cut illustrated scrapbook stickers (pure SVG/CSS).
 * Zero Unicode emojis. Every sticker features clean outlines, white die-cut
 * backing border, soft drop shadow, and subtle hand-drawn imperfection.
 */

export function GoldStarSticker({ className = '', size = 48 }: StickerProps) {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8E7B4" />
          <stop offset="55%" stopColor="#DFBA73" />
          <stop offset="100%" stopColor="#B88E45" />
        </linearGradient>
      </defs>
      {/* White die-cut backing */}
      <path
        d="M32 6.5 L39.2 21.8 L56 24.1 L43.8 35.8 L46.8 52.6 L32 44.5 L17.2 52.6 L20.2 35.8 L8 24.1 L24.8 21.8 Z"
        fill="#FFFBF1"
        stroke="#FFFBF1"
        strokeWidth="6.5"
        strokeLinejoin="round"
      />
      {/* Hand-drawn slightly asymmetric star */}
      <path
        d="M32.2 8.2 L38.9 22.3 L54.4 24.4 L43.1 35.3 L45.8 50.8 L32 43.2 L18.2 50.9 L20.9 35.3 L9.6 24.5 L25.1 22.2 Z"
        fill={`url(#${gradId})`}
        stroke="#6B512B"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Inner stitched glint */}
      <path d="M32 16.5 L33.8 21.2" stroke="#FFF9E6" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <circle cx="29" cy="31" r="1.7" fill="#5A4223" />
      <circle cx="35.6" cy="31" r="1.7" fill="#5A4223" />
      <path d="M29.8 35.2 Q32.3 37.8 35 35.2" stroke="#5A4223" strokeWidth="1.7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function SparkleBurstSticker({ className = '', size = 44 }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <path
        d="M31 7 C33 21, 39 27, 54 29 C39 31, 33 37, 31 53 C29 37, 23 31, 8 29 C23 27, 29 21, 31 7 Z"
        fill="#FFFBF1"
        stroke="#FFFBF1"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M31 9.5 C32.8 22, 38.4 27.4, 51.8 29 C38.4 30.6, 32.8 36, 31 49.5 C29.2 36, 23.6 30.6, 10.2 29 C23.6 27.4, 29.2 22, 31 9.5 Z"
        fill="#F0D492"
        stroke="#7D5E2F"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M49 12 C49.6 15, 51.4 16.4, 54.5 17 C51.4 17.6, 49.6 19, 49 22 C48.4 19, 46.6 17.6, 43.5 17 C46.6 16.4, 48.4 15, 49 12 Z"
        fill="#D9A6A0"
        stroke="#7D504B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="46" r="2.6" fill="#D9B879" stroke="#7D5E2F" strokeWidth="1.2" />
    </svg>
  );
}

export function PinkHeartSticker({ className = '', size = 44 }: StickerProps) {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="16" y1="14" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4CFCB" />
          <stop offset="100%" stopColor="#CE8D86" />
        </linearGradient>
      </defs>
      <path
        d="M32 52 C14 40 8 28 11 19 C13.5 11.5 23 10.5 32 20 C41 10.5 50.5 11.5 53 19 C56 28 50 40 32 52 Z"
        fill="#FFFBF1"
        stroke="#FFFBF1"
        strokeWidth="6.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 50 C15.8 39 10.5 28 13.2 20 C15.4 13.5 23.8 12.6 32 21.5 C40.2 12.6 48.6 13.5 50.8 20 C53.5 28 48.2 39 32 50 Z"
        fill={`url(#${gradId})`}
        stroke="#7D4C47"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M21 20.5 C19.5 21.5 18.4 23.5 18.8 26"
        stroke="#FFF7F5"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M32 43.8 C22.5 36.8 18 29.4 19.6 24.4"
        stroke="#FFF7F5"
        strokeWidth="1.1"
        strokeDasharray="3 3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function VintageStampSticker({
  className = '',
  size = 86,
  year = '2026',
  label = 'MEMORY MAIL',
}: StickerProps & { year?: string; label?: string }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.8)}
      viewBox="0 0 110 88"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      {/* Perforated postage border */}
      <path
        d="M6 6 H104 V82 H6 Z"
        fill="#FBF5E6"
        stroke="#FBF5E6"
        strokeWidth="4"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <rect x="6" y="6" width="98" height="76" rx="1.5" fill="#FBF5E6" stroke="#C7B694" strokeWidth="1.2" />
      <rect x="13" y="13" width="84" height="62" fill="#EDE1C6" stroke="#8A7355" strokeWidth="1.4" />
      <rect x="16" y="16" width="78" height="56" stroke="#8A7355" strokeWidth="0.8" strokeDasharray="3 2" />
      {/* Tiny crescent & star emblem */}
      <path
        d="M55 24 L57.2 29.6 L63 30.2 L58.6 34 L59.8 39.8 L55 36.6 L50.2 39.8 L51.4 34 L47 30.2 L52.8 29.6 Z"
        fill="#D9B879"
        stroke="#6B512B"
        strokeWidth="1.2"
      />
      <text
        x="55"
        y="55"
        textAnchor="middle"
        fill="#2A221B"
        fontFamily="Playfair Display, serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="1.5"
      >
        {year}
      </text>
      <text
        x="55"
        y="66.5"
        textAnchor="middle"
        fill="#7A6246"
        fontFamily="DM Sans, sans-serif"
        fontWeight="600"
        fontSize="6.6"
        letterSpacing="1.6"
      >
        {label}
      </text>
    </svg>
  );
}

export function MiniEnvelopeSticker({ className = '', size = 76 }: StickerProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 96 69"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <rect x="4" y="6" width="88" height="57" rx="4" fill="#FFFBF1" stroke="#FFFBF1" strokeWidth="6" />
      <rect x="6" y="8" width="84" height="53" rx="3" fill="#F2E6CC" stroke="#7A6246" strokeWidth="1.8" />
      {/* Bottom flap lines */}
      <path d="M7 59 L40 34 M89 59 L56 34" stroke="#A68B67" strokeWidth="1.3" strokeLinecap="round" />
      {/* Top flap */}
      <path
        d="M7 9 L48 40 L89 9 Z"
        fill="#F8EFE0"
        stroke="#7A6246"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Wax seal */}
      <circle cx="48" cy="36" r="10.2" fill="#C98A82" stroke="#75413C" strokeWidth="1.4" />
      <circle cx="48" cy="36" r="7.2" stroke="#EBC5BE" strokeWidth="0.9" strokeDasharray="2 1.8" />
      <path
        d="M48 39.2 C44.6 36.8 43.4 34.6 44.2 33 C45 31.6 46.8 31.8 48 33.4 C49.2 31.8 51 31.6 51.8 33 C52.6 34.6 51.4 36.8 48 39.2 Z"
        fill="#FFF5F3"
      />
    </svg>
  );
}

export function SmileyDoodleSticker({ className = '', size = 48 }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <circle cx="32" cy="32" r="24" fill="#FFFBF1" />
      <circle cx="32" cy="32" r="20.5" fill="#F2D78F" stroke="#5F4726" strokeWidth="2.1" />
      {/* Rosy cheeks */}
      <ellipse cx="21.5" cy="35" rx="3.8" ry="2.4" fill="#E3A59E" opacity="0.72" />
      <ellipse cx="42.5" cy="35" rx="3.8" ry="2.4" fill="#E3A59E" opacity="0.72" />
      {/* Smiling eyes */}
      <path d="M22.5 27.5 Q25 23.5 27.5 27.5" stroke="#4D391F" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M36.5 27.5 Q39 23.5 41.5 27.5" stroke="#4D391F" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      {/* Happy grin */}
      <path d="M22.5 36 Q32 45.5 41.5 36" stroke="#4D391F" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function PressedFlowerSticker({ className = '', size = 56 }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 68 68"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      {/* Die-cut halo */}
      <circle cx="34" cy="28" r="19" fill="#FFFBF1" />
      <path d="M34 42 Q32 52 29 60" stroke="#FFFBF1" strokeWidth="7" strokeLinecap="round" />
      {/* Stem & leaf */}
      <path d="M34 39 Q32 51 29 59" stroke="#6B7A54" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 49 Q23 47 21 53 Q27 55 32 49 Z" fill="#A5B38D" stroke="#5A6845" strokeWidth="1.4" />
      <path d="M33 47 Q41 44 45 50 Q38 53 33 47 Z" fill="#99A882" stroke="#5A6845" strokeWidth="1.4" />
      {/* Petals */}
      <ellipse cx="34" cy="14.5" rx="6.2" ry="9.5" fill="#F6E9E4" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="34" cy="40.5" rx="6.2" ry="9.2" fill="#F6E9E4" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="21" cy="27.5" rx="9.2" ry="6.2" fill="#F2DBD5" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="47" cy="27.5" rx="9.2" ry="6.2" fill="#F2DBD5" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="24.5" cy="18.2" rx="6" ry="8.8" transform="rotate(-45 24.5 18.2)" fill="#F9EFEA" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="43.5" cy="18.2" rx="6" ry="8.8" transform="rotate(45 43.5 18.2)" fill="#F9EFEA" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="24.5" cy="36.8" rx="6" ry="8.8" transform="rotate(45 24.5 36.8)" fill="#F2DBD5" stroke="#855E58" strokeWidth="1.4" />
      <ellipse cx="43.5" cy="36.8" rx="6" ry="8.8" transform="rotate(-45 43.5 36.8)" fill="#F2DBD5" stroke="#855E58" strokeWidth="1.4" />
      {/* Center pollen */}
      <circle cx="34" cy="27.5" r="6.8" fill="#DFB86C" stroke="#7A5A28" strokeWidth="1.5" />
      <circle cx="32" cy="25.8" r="1.2" fill="#FFF7DC" />
      <circle cx="36" cy="29" r="1" fill="#7A5A28" opacity="0.6" />
    </svg>
  );
}

export function FireworkDoodleSticker({ className = '', size = 56 }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 68 68"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <circle cx="34" cy="34" r="24" fill="#FFFBF1" opacity="0.92" />
      {/* Long gold rays */}
      <g stroke="#B88E45" strokeWidth="2.1" strokeLinecap="round">
        <line x1="34" y1="34" x2="34" y2="11" />
        <line x1="34" y1="34" x2="34" y2="57" />
        <line x1="34" y1="34" x2="11" y2="34" />
        <line x1="34" y1="34" x2="57" y2="34" />
        <line x1="34" y1="34" x2="18" y2="18" />
        <line x1="34" y1="34" x2="50" y2="18" />
        <line x1="34" y1="34" x2="18" y2="50" />
        <line x1="34" y1="34" x2="50" y2="50" />
      </g>
      {/* Accent tips */}
      <circle cx="34" cy="10" r="2.6" fill="#D9A6A0" />
      <circle cx="58" cy="34" r="2.6" fill="#64B5AC" />
      <circle cx="34" cy="58" r="2.6" fill="#D9B879" />
      <circle cx="10" cy="34" r="2.6" fill="#D9A6A0" />
      <circle cx="50" cy="18" r="2.3" fill="#D9B879" />
      <circle cx="18" cy="18" r="2.3" fill="#64B5AC" />
      <circle cx="50" cy="50" r="2.3" fill="#D9A6A0" />
      <circle cx="18" cy="50" r="2.3" fill="#D9B879" />
      <circle cx="34" cy="34" r="4.8" fill="#F2D791" stroke="#6B512B" strokeWidth="1.5" />
    </svg>
  );
}

export function RibbonBowSticker({ className = '', size = 62 }: StickerProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.7)}
      viewBox="0 0 84 58"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      {/* Die-cut white backing */}
      <path
        d="M42 26 C30 8, 8 10, 12 26 C15 36, 29 33, 38 29 L24 51 L33 48 L42 32 L51 48 L60 51 L46 29 C55 33, 69 36, 72 26 C76 10, 54 8, 42 26 Z"
        fill="#FFFBF1"
        stroke="#FFFBF1"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Ribbon tails */}
      <path d="M38 27 L25 50 L33.5 47 L42 30 Z" fill="#D1948D" stroke="#6F413C" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M46 27 L59 50 L50.5 47 L42 30 Z" fill="#C78881" stroke="#6F413C" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Bow loops */}
      <path
        d="M40 24 C29 8, 10 11, 13 24 C15.5 34, 30 31, 40 26 Z"
        fill="#EABDB7"
        stroke="#6F413C"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M44 24 C55 8, 74 11, 71 24 C68.5 34, 54 31, 44 26 Z"
        fill="#E2B0AA"
        stroke="#6F413C"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Knot */}
      <rect x="36.5" y="19.5" width="11" height="11" rx="4" fill="#D69A93" stroke="#6F413C" strokeWidth="1.7" />
    </svg>
  );
}

export function BuntingBannerSticker({ className = '', size = 148 }: StickerProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.28)}
      viewBox="0 0 180 48"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <path d="M4 10 Q90 28 176 10" stroke="#7A6246" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M18 14 L30 34 L42 18 Z" fill="#E9B7B0" stroke="#7A524D" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M48 18 L60 40 L72 20 Z" fill="#F0D492" stroke="#7A602F" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M78 20 L90 42 L102 20 Z" fill="#9EC9C3" stroke="#4D716C" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M108 20 L120 40 L132 18 Z" fill="#F5EBDC" stroke="#7A6246" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M138 18 L150 34 L162 14 Z" fill="#E9B7B0" stroke="#7A524D" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function PaperClipSticker({ className = '', size = 34 }: StickerProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.9)}
      viewBox="0 0 36 68"
      fill="none"
      aria-hidden="true"
      className={`sticker-shadow select-none pointer-events-none ${className}`}
    >
      <path
        d="M23 16 V48 C23 55 18 60 12.5 60 C7 60 4 55 4 49 V16 C4 8.5 9.5 4 16.5 4 C23.5 4 29 8.5 29 16 V44 C29 48.5 26 52 22 52 C18 52 15.5 48.5 15.5 44 V18"
        stroke="#B8934E"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 16 V48 C23 55 18 60 12.5 60 C7 60 4 55 4 49 V16 C4 8.5 9.5 4 16.5 4 C23.5 4 29 8.5 29 16 V44 C29 48.5 26 52 22 52 C18 52 15.5 48.5 15.5 44 V18"
        stroke="#F1D99C"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WashiTape({
  className = '',
  variant = 'gold',
}: {
  className?: string;
  variant?: 'gold' | 'rose' | 'sage' | 'cream';
}) {
  const styles: Record<string, string> = {
    gold: 'bg-[#DFC080]/80 border-[#C5A25C]/40 bg-[repeating-linear-gradient(-45deg,transparent,transparent_6px,rgba(255,250,235,0.38)_6px,rgba(255,250,235,0.38)_10px)]',
    rose: 'bg-[#DFAAA4]/82 border-[#C48B84]/40 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(255,246,244,0.35)_5px,rgba(255,246,244,0.35)_9px)]',
    sage: 'bg-[#A6BFA9]/78 border-[#839D86]/40 bg-[radial-gradient(rgba(255,252,244,0.45)_1.3px,transparent_1.3px)] bg-[length:8px_8px]',
    cream: 'bg-[#EFE5CD]/85 border-[#CAB894]/45',
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none h-5 w-20 shadow-sm border-y backdrop-blur-[0.5px] ${styles[variant]} ${className}`}
      style={{
        clipPath: 'polygon(2% 0%, 98% 2%, 100% 35%, 97% 66%, 99% 98%, 1% 100%, 3% 56%, 0% 25%)',
      }}
    />
  );
}

export function InkStampBadge({
  text,
  subtext,
  className = '',
}: {
  text: string;
  subtext?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none inline-flex flex-col items-center justify-center rounded-full border-2 border-dashed border-[#8A7355]/55 px-3 py-1.5 text-center text-[#7A6246]/80 -rotate-6 ${className}`}
    >
      <span className="font-sans text-[9px] font-semibold tracking-[0.18em] uppercase leading-tight whitespace-nowrap">
        {text}
      </span>
      {subtext && (
        <span className="font-hand text-xs leading-none mt-0.5 text-[#8A7355]">
          {subtext}
        </span>
      )}
    </div>
  );
}

export function StickyNote({
  children,
  variant = 'cream',
  className = '',
  tapeVariant = 'gold',
}: {
  children: ReactNode;
  variant?: 'cream' | 'rose' | 'gold';
  className?: string;
  tapeVariant?: 'gold' | 'rose' | 'sage' | 'cream';
}) {
  const noteClass =
    variant === 'rose'
      ? 'sticky-note-rose'
      : variant === 'gold'
      ? 'sticky-note-gold'
      : 'sticky-note-cream';

  return (
    <div className={`relative rounded-[2px] px-4 py-3.5 ${noteClass} ${className}`}>
      <WashiTape
        variant={tapeVariant}
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 -rotate-2"
      />
      {children}
    </div>
  );
}
