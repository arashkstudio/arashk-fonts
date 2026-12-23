import { useState } from 'react';
import { LuArrowLeft, LuFlaskConical } from 'react-icons/lu';
import { FontCard } from '../components/FontCard';
import { Reveal, Specimen } from '../components/common';
import { FONTS } from '../data/fonts';
import { CATEGORIES } from '../data/meta';
import { byId, fa } from '../lib/utils';
import { libraryFilters } from './Library';

const HERO_FACES = ['lalezar', 'arefruqaa', 'reemkufi', 'notonastaliqurdu', 'vazirmatn'];
const FEATURED = ['vazirmatn', 'lalezar', 'amiri', 'marhey', 'arefruqaa', 'alexandria'];

export function Home() {
  const [face, setFace] = useState(HERO_FACES[0]);
  const hero = byId(face)!;
  const styles = FONTS.reduce((n, f) => n + f.weights.length, 0);

  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow" dir="ltr">PERSIAN TYPE, CURATED</p>
          <h1>فونت مناسب،<br /><span className="grad">هویت متفاوت.</span></h1>
          <p className="lead">فونت‌های فارسی را کشف کن، قبل از انتخاب آزمایششان کن و سبک نوشتاری مخصوص خودت را پیدا کن.</p>
          <div className="actions">
            <a className="btn primary lg" href="#library">کشف دنیای فونت‌ها <LuArrowLeft aria-hidden /></a>
            <a className="btn ghost lg" href="#playground"><LuFlaskConical aria-hidden /> آزمایش فونت‌ها</a>
          </div>
        </div>
        <div className="stage">
          <div className="stage-art" aria-hidden="true">
            <Specimen font={hero} className="giant">گ</Specimen>
            <span className="float f1">پ</span><span className="float f2">ژ</span><span className="float f3">چ</span>
            <Specimen font={hero} className="stage-line">هر حرف، یک شخصیت</Specimen>
          </div>
          <div className="chips" role="group" aria-label="قلم نمونهٔ نمایشی">
            {HERO_FACES.map((id) => (
              <button key={id} type="button" dir="ltr" aria-pressed={id === face} onClick={() => setFace(id)}>{byId(id)!.name}</button>
            ))}
          </div>
        </div>
      </section>

      <dl className="stats wrap">
        <div><dt>خانوادهٔ فونت با حروف فارسی بررسی‌شده</dt><dd>{fa(FONTS.length)}</dd></div>
        <div><dt>دسته‌بندی</dt><dd>{fa(CATEGORIES.length)}</dd></div>
        <div><dt>وزن در دسترس</dt><dd>{fa(styles)}</dd></div>
      </dl>

      <section className="wrap section" aria-labelledby="featured">
        <Reveal className="section-head">
          <h2 id="featured">گزیدهٔ آرشک</h2>
          <a href="#library" className="text-link">همهٔ فونت‌ها <LuArrowLeft aria-hidden /></a>
        </Reveal>
        <div className="featured">
          {FEATURED.map((id) => <Reveal key={id}><FontCard font={byId(id)!} /></Reveal>)}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="cats">
        <Reveal className="section-head"><h2 id="cats">از کجا شروع کنیم؟</h2></Reveal>
        <CategoryTiles />
      </section>

      <section className="wrap section philosophy" aria-labelledby="why">
        <Reveal className="philosophy-grid">
          <div>
            <h2 id="why">هر متن، صدای خودش را دارد</h2>
            <p className="lead">ARASHK FONTS برای انتخابِ آگاهانهٔ قلم ساخته شده است: اول ببین، بعد بردار.</p>
          </div>
          <ol>
            <li><h3>ببین، حدس نزن</h3><p>هر قلم را با متن خودت امتحان کن.</p></li>
            <li><h3>اول فارسی</h3><p>حروف، ارقام و اتصال‌های فارسیِ هر خانواده روی فایل فونت بررسی شده است.</p></li>
            <li><h3>حق طراح محفوظ</h3><p>طراح و مجوز هر فونت را کنارش می‌بینی و فایل از صفحهٔ رسمی خانواده دریافت می‌شود.</p></li>
          </ol>
        </Reveal>
      </section>

      <section className="wrap section">
        <Reveal className="banner">
          <p className="banner-type" aria-hidden="true">ی ک گ</p>
          <h2>دنیای فونت‌های فارسی، رایگان برای همه</h2>
          <p>چند قلم را کنار هم بگذار و تفاوت را ببین.</p>
          <a className="btn primary lg" href="#compare">استودیوی مقایسه <LuArrowLeft aria-hidden /></a>
        </Reveal>
      </section>
    </>
  );
}

export function CategoryTiles() {
  return (
    <div className="cat-grid">
      {CATEGORIES.map((c) => (
        <a key={c.id} href="#library" className={`cat cat-${c.id}`} onClick={() => libraryFilters.reset({ category: c.id })}>
          <Specimen font={byId(c.face)!} className="cat-art">{c.specimen}</Specimen>
          <h3>{c.title}</h3>
          <p>{c.blurb}</p>
          <span className="count">{fa(FONTS.filter((f) => f.category === c.id).length)} فونت</span>
        </a>
      ))}
    </div>
  );
}
