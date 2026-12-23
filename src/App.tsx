import { useEffect, useRef, type ReactNode } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useRoute } from './lib/router';
import { themeStore } from './lib/store';
import { byId } from './lib/utils';
import { Home } from './pages/Home';
import { Library } from './pages/Library';
import { Categories } from './pages/Categories';
import { Playground } from './pages/Playground';
import { Compare } from './pages/Compare';
import { Detail } from './pages/Detail';
import { Favorites } from './pages/Favorites';
import { Guide } from './pages/Guide';

const PAGES: Record<string, { title: string; description: string; el: () => ReactNode }> = {
  home: { title: 'فونت مناسب، هویت متفاوت', description: 'کشف، پیش‌نمایش و مقایسهٔ فونت‌های فارسی رایگان.', el: () => <Home /> },
  library: { title: 'کتابخانهٔ فونت', description: 'جست‌وجو و فیلتر فونت‌های فارسی بر اساس دسته، سبک و وزن.', el: () => <Library /> },
  categories: { title: 'دسته‌بندی‌ها', description: 'فونت‌های فارسی آموزشی، تیتر، فانتزی، دست‌نویس، مدرن و رسمی.', el: () => <Categories /> },
  playground: { title: 'آزمایشگاه قلم', description: 'متن فارسی خود را با وزن، اندازه و رنگ دلخواه پیش‌نمایش کنید.', el: () => <Playground /> },
  compare: { title: 'مقایسهٔ فونت', description: 'دو تا چهار فونت فارسی را کنار هم مقایسه کنید.', el: () => <Compare /> },
  favorites: { title: 'علاقه‌مندی‌ها', description: 'فونت‌های ذخیره‌شدهٔ شما.', el: () => <Favorites /> },
  guide: { title: 'راهنمای نصب فونت', description: 'نصب فونت فارسی در ویندوز، اندروید، آیفون، فتوشاپ، پریمیر و کپ‌کات.', el: () => <Guide /> },
};

export function App() {
  const route = useRoute();
  const [theme] = themeStore.use();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const font = route.startsWith('font-') ? byId(route.slice(5)) : undefined;
  const page = font ? { title: font.name, description: font.description, el: () => <Detail key={font.id} font={font} /> } : PAGES[route];

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    document.title = `${page?.title ?? 'صفحه پیدا نشد'} | ARASHK FONTS`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page?.description ?? '');
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [route]);

  return (
    <>
      <button type="button" className="skip" onClick={() => main.current?.focus()}>پرش به محتوا</button>
      <Header route={route} />
      <main ref={main} tabIndex={-1} key={route} className="page">
        {page ? page.el() : (
          <div className="wrap empty">
            <p className="empty-art" aria-hidden="true">۴۰۴</p>
            <h1>این صفحه پیدا نشد</h1>
            <a className="btn primary" href="#home">بازگشت به خانه</a>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
