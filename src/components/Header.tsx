import { useEffect, useRef, useState } from 'react';
import { LuHeart, LuMenu, LuMoon, LuSearch, LuSun, LuX } from 'react-icons/lu';
import { Logo } from './Logo';
import { favoritesStore, themeStore } from '../lib/store';
import { FONTS } from '../data/fonts';
import { categoryTitle, fa, matches } from '../lib/utils';
import { navigate } from '../lib/router';

const LINKS = [
  ['home', 'خانه'], ['library', 'کتابخانه'], ['categories', 'دسته‌بندی‌ها'],
  ['playground', 'آزمایشگاه'], ['compare', 'مقایسه'], ['guide', 'راهنمای نصب'],
] as const;

export function Header({ route }: { route: string }) {
  const [theme, setTheme] = themeStore.use();
  const [favorites] = favoritesStore.use();
  const saved = new Set(favorites).size;
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const openSearch = () => { if (!dialog.current?.open) { setQuery(''); dialog.current?.showModal(); } };
  const closeSearch = () => dialog.current?.close();

  useEffect(() => { setMenu(false); closeSearch(); }, [route]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') { e.preventDefault(); openSearch(); }
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = query.trim() ? FONTS.filter((f) => matches(f, query)).slice(0, 8) : [];

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Logo />
        <nav id="nav" className={menu ? 'open' : ''} aria-label="منوی اصلی">
          {LINKS.map(([to, label]) => (
            <a key={to} href={`#${to}`} aria-current={route === to ? 'page' : undefined}>{label}</a>
          ))}
          <a href="#favorites" className="nav-fav" aria-current={route === 'favorites' ? 'page' : undefined}>علاقه‌مندی‌ها</a>
        </nav>
        <div className="tools">
          <button type="button" className="icon-btn" onClick={openSearch} aria-label="جست‌وجوی فونت (Ctrl+K)"><LuSearch aria-hidden /></button>
          <a className="icon-btn" href="#favorites" aria-label={`علاقه‌مندی‌ها: ${fa(saved)} فونت`}>
            <LuHeart aria-hidden />{saved > 0 && <b key={saved} className="badge">{fa(saved)}</b>}
          </a>
          <button type="button" className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'تغییر به پوستهٔ روشن' : 'تغییر به پوستهٔ تیره'}>
            {theme === 'dark' ? <LuSun aria-hidden /> : <LuMoon aria-hidden />}
          </button>
          <button type="button" className="icon-btn menu-btn" aria-expanded={menu} aria-controls="nav" aria-label="منو" onClick={() => setMenu(!menu)}>
            {menu ? <LuX aria-hidden /> : <LuMenu aria-hidden />}
          </button>
        </div>
      </div>

      <dialog ref={dialog} className="search-dialog" aria-label="جست‌وجوی فونت" onClick={(e) => e.target === dialog.current && closeSearch()}>
        <form onSubmit={(e) => { e.preventDefault(); if (results[0]) { closeSearch(); navigate(`font-${results[0].id}`); } }}>
          <LuSearch aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام، دسته یا سبک فونت…" aria-label="عبارت جست‌وجو" autoFocus />
          <button type="button" className="icon-btn" onClick={closeSearch} aria-label="بستن جست‌وجو"><LuX aria-hidden /></button>
        </form>
        <ul>
          {results.map((f) => (
            <li key={f.id}><a href={`#font-${f.id}`} onClick={closeSearch}><bdi>{f.name}</bdi><span>{categoryTitle(f)}</span></a></li>
          ))}
        </ul>
        <p className="hint" role="status">
          {query.trim() ? (results.length ? 'برای باز کردن اولین نتیجه Enter را بزنید.' : 'فونتی با این عبارت پیدا نشد.') : 'مثلاً «نستعلیق»، «تیتر» یا Vazirmatn'}
        </p>
      </dialog>
    </header>
  );
}
