import { FontCard } from '../components/FontCard';
import { PageHead } from '../components/common';
import { favoritesStore } from '../lib/store';
import { byId, fa } from '../lib/utils';
import type { Font } from '../lib/types';

export function Favorites() {
  const [ids] = favoritesStore.use();
  const fonts = [...new Set(ids)].map(byId).filter((f): f is Font => !!f);
  return (
    <div className="wrap">
      <PageHead eyebrow="FAVORITES" title="علاقه‌مندی‌ها">
        {fonts.length ? `${fa(fonts.length)} فونت ذخیره‌شده روی همین مرورگر.` : 'مجموعهٔ شخصی شما، بدون ثبت‌نام.'}
      </PageHead>
      <h2 className="sr-only">فونت‌های ذخیره‌شده</h2>
      {fonts.length ? (
        <div className="grid">{fonts.map((f) => <FontCard key={f.id} font={f} />)}</div>
      ) : (
        <div className="empty">
          <p className="empty-art heart" aria-hidden="true">دل</p>
          <h3>هنوز فونتی دلتان را نبرده</h3>
          <p>روی نشان قلب هر فونت بزنید تا اینجا بماند.</p>
          <a className="btn primary" href="#library">گشتن در کتابخانه</a>
        </div>
      )}
    </div>
  );
}
