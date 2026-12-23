import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { LuDownload, LuHeart } from 'react-icons/lu';
import { favoritesStore, toggleFavorite } from '../lib/store';
import { useFont } from '../lib/fontLoader';
import { downloadUrl } from '../lib/utils';
import type { Font } from '../lib/types';

export function FavoriteButton({ font }: { font: Font }) {
  const [favorites] = favoritesStore.use();
  const on = favorites.includes(font.id);
  return (
    <button type="button" className={`icon-btn fav${on ? ' on' : ''}`} aria-pressed={on}
      aria-label={`علاقه‌مندی: ${font.name}`} onClick={() => toggleFavorite(font.id)}>
      <LuHeart aria-hidden />
    </button>
  );
}

export function DownloadButton({ font, className = 'btn primary' }: { font: Font; className?: string }) {
  return (
    <a className={className} href={downloadUrl(font)} target="_blank" rel="noopener noreferrer"
      aria-label={`دانلود رایگان ${font.name} (در زبانهٔ جدید)`}>
      <LuDownload aria-hidden /> دانلود رایگان
    </a>
  );
}

interface SpecimenProps {
  font: Font;
  weight?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Text rendered in a family; never silently shows a fallback face as if it were the real one. */
export function Specimen({ font, weight = 400, className = '', style, children }: SpecimenProps) {
  const { ref, status, family } = useFont(font, [weight]);
  return (
    <div ref={ref} className={`specimen ${status} ${className}`} style={{ ...style, fontFamily: family, fontWeight: weight }}>
      <div className="specimen-text" dir="auto">{children}</div>
      {status === 'error' && <small className="font-error" role="status">پیش‌نمایش این فونت بارگذاری نشد؛ متن با قلم جایگزین دیده می‌شود.</small>}
    </div>
  );
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('pre');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove('pre'); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function PageHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <p className="eyebrow" dir="ltr">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}
