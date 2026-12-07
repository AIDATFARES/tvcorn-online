'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * TVCorn mark: a corn-gold television with a play triangle and two antenna strokes on a charcoal rounded square.
 * Same drawing as public/brand/tvcorn-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tc-logo__mark">
      <rect width="64" height="64" rx="14" fill="#2b2620"/>
  <path d="M23 15l9 7 9-7" fill="none" stroke="#f2b01e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  <rect x="11" y="23" width="42" height="29" rx="7" fill="#f2b01e"/>
  <path d="M27 31v13l12-6.5z" fill="#2b2620"/>
    </svg>
  );
}

/** TVCorn logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="tc-logo" aria-label="TVCorn IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="tc-logo__text">
        <span className="tc-logo__name">TV</span>
        <span className="tc-logo__sub">Corn</span>
      </span>
    </Link>
  );
}
