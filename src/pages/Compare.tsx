import { useState } from 'react';
import { LuPlus, LuX } from 'react-icons/lu';
import { DownloadButton, PageHead, Specimen } from '../components/common';
import { FONTS } from '../data/fonts';
import { compareStore } from '../lib/store';
import { byId, closestWeight, fa } from '../lib/utils';
import { DEFAULT_TEXT } from './Playground';
import type { Font } from '../lib/types';

function Column({ font, text, size, removable }: { font: Font; text: string; size: number; removable: boolean }) {
  const [ids, setIds] = compareStore.use();
  const [wanted, setWanted] = useState(400);
  const weight = closestWeight(font, wanted);
  return (
    <article className="column">
      <header>
        <select dir="ltr" aria-label="انتخاب فونت" value={font.id} onChange={(e) => setIds(ids.map((id) => (id === font.id ? e.target.value : id)))}>
          {FONTS.map((f) => <option key={f.id} value={f.id} disabled={f.id !== font.id && ids.includes(f.id)}>{f.name}</option>)}
        </select>
        <button type="button" className="icon-btn" disabled={!removable} aria-label={`حذف ${font.name} از مقایسه`} onClick={() => setIds(ids.filter((id) => id !== font.id))}><LuX aria-hidden /></button>
      </header>
      <Specimen font={font} weight={weight} style={{ fontSize: size }} className="column-text">{text || DEFAULT_TEXT}</Specimen>
      <footer>
        <div className="weight-row" role="group" aria-label={`وزن‌های ${font.name}`}>
          {font.weights.map((w) => <button key={w} type="button" aria-pressed={w === weight} onClick={() => setWanted(w)}>{fa(w)}</button>)}
        </div>
        <a className="text-link" href={`#font-${font.id}`}>جزئیات <bdi>{font.name}</bdi></a>
        <DownloadButton font={font} />
      </footer>
    </article>
  );
}

export function Compare() {
  const [stored, setIds] = compareStore.use();
  const [text, setText] = useState(DEFAULT_TEXT);
  const [size, setSize] = useState(40);
  const fonts = stored.map(byId).filter((f): f is Font => !!f);
  const add = () => {
    const next = FONTS.find((f) => !stored.includes(f.id));
    if (next) setIds([...stored, next.id]);
  };

  return (
    <div className="wrap">
      <PageHead eyebrow="COMPARISON STUDIO" title="استودیوی مقایسه">دو تا چهار قلم، یک متن، تفاوتی که دیده می‌شود.</PageHead>
      <div className="compare-bar">
        <label className="field grow"><span>متن مقایسه</span><input type="text" dir="auto" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <label className="field"><span>اندازه<b className="val">{fa(size)} px</b></span><input type="range" min={18} max={96} value={size} onChange={(e) => setSize(Number(e.target.value))} /></label>
        <button type="button" className="btn primary" onClick={add} disabled={fonts.length >= 4}><LuPlus aria-hidden /> افزودن فونت ({fa(fonts.length)} از ۴)</button>
      </div>
      <h2 className="sr-only">فونت‌های در حال مقایسه</h2>
      <div className={`columns n${fonts.length}`}>
        {fonts.map((f) => <Column key={f.id} font={f} text={text} size={size} removable={fonts.length > 2} />)}
      </div>
    </div>
  );
}
