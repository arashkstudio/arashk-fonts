import { useState } from 'react';
import { LuArrowRight, LuColumns2, LuFlaskConical } from 'react-icons/lu';
import { FontCard } from '../components/FontCard';
import { DownloadButton, FavoriteButton, Specimen } from '../components/common';
import { STYLES, TRAITS, WEIGHT_NAMES } from '../data/meta';
import { loadFont } from '../lib/fontLoader';
import { compareStore } from '../lib/store';
import { navigate } from '../lib/router';
import { categoryTitle, fa, similar } from '../lib/utils';
import { DEFAULT_TEXT, playgroundStore } from './Playground';
import type { Font, TraitId } from '../lib/types';

export function Detail({ font }: { font: Font }) {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [weight, setWeight] = useState(400);
  loadFont(font, font.weights).catch(() => { /* each specimen reports its own failure */ });

  const toPlayground = () => { playgroundStore.set((s) => ({ ...s, font: font.id, weight })); navigate('playground'); };
  const toCompare = () => {
    compareStore.set((ids) => (ids.includes(font.id) ? ids : [...ids.slice(0, 3), font.id]));
    navigate('compare');
  };

  return (
    <div className="wrap detail">
      <a className="text-link back" href="#library"><LuArrowRight aria-hidden /> کتابخانه</a>
      <header className="detail-head">
        <div>
          <p className="eyebrow">{categoryTitle(font)}</p>
          <h1 dir="ltr">{font.name}</h1>
          <p className="lead">{font.description}</p>
          <div className="actions">
            <DownloadButton font={font} className="btn primary lg" />
            <button type="button" className="btn ghost" onClick={toPlayground}><LuFlaskConical aria-hidden /> آزمایش</button>
            <button type="button" className="btn ghost" onClick={toCompare}><LuColumns2 aria-hidden /> مقایسه</button>
            <FavoriteButton font={font} />
          </div>
        </div>
        <Specimen font={font} weight={weight} className="hero-glyph">گچ</Specimen>
      </header>

      <section aria-label="پیش‌نمایش متن دلخواه" className="block">
        <div className="weight-row" role="group" aria-label="وزن">
          {font.weights.map((w) => <button key={w} type="button" aria-pressed={w === weight} onClick={() => setWeight(w)}>{fa(w)} <small>{WEIGHT_NAMES[w]}</small></button>)}
        </div>
        <label className="field"><span>متن دلخواه</span><input type="text" dir="auto" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <Specimen font={font} weight={weight} className="big-preview">{text || DEFAULT_TEXT}</Specimen>
      </section>

      <div className="two">
        <section className="block">
          <h2>الفبا</h2>
          <Specimen font={font} weight={weight} className="alphabet">ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی</Specimen>
        </section>
        <section className="block">
          <h2>ارقام و نشانه‌ها</h2>
          <Specimen font={font} weight={weight} className="alphabet">۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹<br />«؟» ، ؛ ! %</Specimen>
        </section>
      </div>

      <section className="block">
        <h2>مشخصات</h2>
        <dl className="specs">
          <div><dt>سبک</dt><dd>{STYLES[font.style]}</dd></div>
          <div><dt>ویژگی‌ها</dt><dd>{font.traits.map((t) => TRAITS[t as TraitId]).join('، ')}</dd></div>
          <div><dt>وزن‌ها</dt><dd>{font.weights.map(fa).join('، ')}</dd></div>
          <div><dt>طراح (طبق فرادادهٔ منبع)</dt><dd dir="auto">{font.designer}</dd></div>
          <div><dt>مجوز</dt><dd>{font.license === 'OFL' ? <bdi>SIL Open Font License</bdi> : font.license}</dd></div>
          <div><dt>تاریخ افزوده‌شدن در منبع</dt><dd>{new Date(font.added).toLocaleDateString('fa-IR')}</dd></div>
        </dl>
        <p className="note">پیش از استفادهٔ تجاری، متن مجوز همراه فایل دانلودی را بخوانید.</p>
      </section>

      <section className="block">
        <h2>فونت‌های مشابه</h2>
        <div className="grid">{similar(font).map((f) => <FontCard key={f.id} font={f} />)}</div>
      </section>
    </div>
  );
}
