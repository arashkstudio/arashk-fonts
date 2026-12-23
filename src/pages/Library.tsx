import { useEffect, useMemo, useState } from 'react';
import { LuLayoutGrid, LuList, LuSearch, LuSlidersHorizontal } from 'react-icons/lu';
import { FontCard } from '../components/FontCard';
import { PageHead } from '../components/common';
import { FONTS } from '../data/fonts';
import { CATEGORIES, STYLES, TRAITS, WEIGHT_NAMES } from '../data/meta';
import { viewStore } from '../lib/store';
import { fa, matches } from '../lib/utils';

const EMPTY = { query: '', category: '', style: '', weight: '', trait: '', sort: 'name' };
type Filters = typeof EMPTY;

/** Kept outside the component so filters survive a visit to a detail page. */
let saved: Filters = EMPTY;
export const libraryFilters = { reset: (patch: Partial<Filters> = {}) => { saved = { ...EMPTY, ...patch }; } };

const PAGE = 12;
const ALL_WEIGHTS = [...new Set(FONTS.flatMap((f) => f.weights))].sort((a, b) => a - b);
const categoryRank = (id: string) => CATEGORIES.findIndex((c) => c.id === id);

export function Library() {
  const [filters, setFilters] = useState(saved);
  const [view, setView] = viewStore.use();
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState(false);
  const set = (key: keyof Filters, value: string) => { setFilters((f) => ({ ...f, [key]: value })); setLimit(PAGE); };
  useEffect(() => { saved = filters; }, [filters]);

  const list = useMemo(() => {
    const { query, category, style, weight, trait, sort } = filters;
    return FONTS.filter((f) =>
      (!query.trim() || matches(f, query)) &&
      (!category || f.category === category) &&
      (!style || f.style === style) &&
      (!weight || f.weights.includes(Number(weight))) &&
      (!trait || f.traits.includes(trait)),
    ).sort((a, b) => {
      const name = a.name.localeCompare(b.name);
      if (sort === 'recent') return b.added.localeCompare(a.added) || name;
      if (sort === 'category') return categoryRank(a.category) - categoryRank(b.category) || name;
      if (sort === 'styles') return b.weights.length - a.weights.length || name;
      return name;
    });
  }, [filters]);

  const select = (key: keyof Filters, label: string, options: [string, string][]) => (
    <label className="field">
      <span>{label}</span>
      <select value={filters[key]} onChange={(e) => set(key, e.target.value)}>
        {key !== 'sort' && <option value="">همه</option>}
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
  const active = [filters.category, filters.style, filters.weight, filters.trait].filter(Boolean).length;

  return (
    <div className="wrap">
      <PageHead eyebrow="FONT LIBRARY" title="کتابخانهٔ فونت">
        {fa(FONTS.length)} خانوادهٔ فونت که حروف «گ چ پ ژ ی ک» و ارقام فارسی را دارند.
      </PageHead>

      <div className="toolbar">
        <div className="search-field">
          <LuSearch aria-hidden />
          <input type="search" value={filters.query} onChange={(e) => set('query', e.target.value)} placeholder="جست‌وجو در نام، دسته، سبک یا توضیح…" aria-label="جست‌وجو در کتابخانه" />
        </div>
        <button type="button" className="btn ghost filter-toggle" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
          <LuSlidersHorizontal aria-hidden /> فیلترها {active > 0 && `(${fa(active)})`}
        </button>
        <div className="segment" role="group" aria-label="نوع نمایش">
          <button type="button" aria-pressed={view === 'grid'} aria-label="نمایش شبکه‌ای" onClick={() => setView('grid')}><LuLayoutGrid aria-hidden /></button>
          <button type="button" aria-pressed={view === 'list'} aria-label="نمایش فهرستی" onClick={() => setView('list')}><LuList aria-hidden /></button>
        </div>
      </div>

      <div id="filters" className={`filters${open ? ' open' : ''}`}>
        {select('category', 'دسته', CATEGORIES.map((c) => [c.id, c.title]))}
        {select('style', 'سبک', Object.entries(STYLES))}
        {select('weight', 'وزن', ALL_WEIGHTS.map((w) => [String(w), `${fa(w)} · ${WEIGHT_NAMES[w]}`]))}
        {select('trait', 'ویژگی بصری', Object.entries(TRAITS))}
        {select('sort', 'مرتب‌سازی', [['name', 'الفبایی'], ['recent', 'تازه‌افزوده در منبع'], ['category', 'دسته'], ['styles', 'تعداد وزن']])}
      </div>

      <h2 className="result-count" role="status">{fa(list.length)} فونت</h2>

      {list.length ? (
        <>
          <div className={view === 'grid' ? 'grid' : 'list'}>
            {list.slice(0, limit).map((f) => <FontCard key={f.id} font={f} layout={view} />)}
          </div>
          {limit < list.length && (
            <div className="center"><button type="button" className="btn ghost lg" onClick={() => setLimit(limit + PAGE)}>نمایش فونت‌های بیشتر ({fa(list.length - limit)})</button></div>
          )}
        </>
      ) : (
        <div className="empty">
          <p className="empty-art" aria-hidden="true">؟</p>
          <h3>فونتی با این شرایط پیدا نشد</h3>
          <p>عبارت دیگری بنویسید یا فیلترها را پاک کنید.</p>
          <button type="button" className="btn primary" onClick={() => { setFilters(EMPTY); setLimit(PAGE); }}>پاک کردن فیلترها</button>
        </div>
      )}
    </div>
  );
}
