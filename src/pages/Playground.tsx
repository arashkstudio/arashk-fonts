import { useState } from 'react';
import { LuAlignCenter, LuAlignJustify, LuAlignLeft, LuAlignRight, LuRotateCcw } from 'react-icons/lu';
import { DownloadButton, FavoriteButton, PageHead } from '../components/common';
import { FONTS } from '../data/fonts';
import { WEIGHT_NAMES } from '../data/meta';
import { useFont } from '../lib/fontLoader';
import { createStore } from '../lib/store';
import { byId, closestWeight, fa } from '../lib/utils';

export const DEFAULT_TEXT = 'زیبایی در جزئیات نهفته است.';

const DEFAULTS = { text: DEFAULT_TEXT, font: 'vazirmatn', weight: 400, size: 56, color: '', background: '', align: 'right', spacing: 0, leading: 1.7 };
type Settings = typeof DEFAULTS;

export const playgroundStore = createStore<Settings>('arashk:playground', DEFAULTS, (v) => {
  const s = v as Settings;
  return !!s && Object.entries(DEFAULTS).every(([k, d]) => typeof s[k as keyof Settings] === typeof d) && !!byId(s.font);
});

const ALIGNS = [['right', 'راست‌چین', LuAlignRight], ['center', 'وسط‌چین', LuAlignCenter], ['left', 'چپ‌چین', LuAlignLeft], ['justify', 'تراز دوطرفه', LuAlignJustify]] as const;

export function Playground() {
  const [s, setSettings] = playgroundStore.use();
  const [copied, setCopied] = useState('');
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => setSettings((p) => ({ ...p, [k]: v }));
  const font = byId(s.font)!;
  const weight = closestWeight(font, s.weight);
  const { ref, status, family } = useFont(font, font.weights);

  const css = `font-family: "${font.name}";\nfont-weight: ${weight};\nfont-size: ${s.size}px;\nline-height: ${s.leading};\nletter-spacing: ${s.spacing}px;`;
  const copy = () => {
    const done = () => setCopied('کپی شد');
    const fail = () => setCopied('کپی در این مرورگر ممکن نشد');
    navigator.clipboard ? navigator.clipboard.writeText(css).then(done, fail) : fail();
  };

  const range = (k: 'size' | 'spacing' | 'leading', label: string, min: number, max: number, step: number, unit: string) => (
    <label className="field">
      <span>{label}<b className="val">{s[k].toLocaleString('fa-IR')} {unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={s[k]} onChange={(e) => set(k, Number(e.target.value))} />
    </label>
  );
  const color = (k: 'color' | 'background', label: string, fallback: string) => (
    <label className="field color">
      <span>{label}</span>
      <input type="color" value={s[k] || fallback} onChange={(e) => set(k, e.target.value)} />
    </label>
  );

  return (
    <div className="wrap">
      <PageHead eyebrow="FONT PLAYGROUND" title="آزمایشگاه قلم">متن خودتان را بنویسید و هر جزئیات را زنده تنظیم کنید.</PageHead>
      <div className="lab">
        <section className="canvas" aria-label="پیش‌نمایش" style={{ background: s.background || undefined }}>
          <div className="canvas-head">
            <bdi>{font.name}</bdi><span>{fa(weight)} · {fa(s.size)} پیکسل</span><FavoriteButton font={font} />
          </div>
          <div ref={ref} className={`specimen canvas-text ${status}`}
            style={{ fontFamily: family, fontWeight: weight, fontSize: s.size, lineHeight: s.leading, letterSpacing: s.spacing || undefined, textAlign: s.align as 'right', color: s.color || undefined }}>
            <div className="specimen-text" dir="auto">{s.text || 'متنی بنویسید…'}</div>
          </div>
          {status === 'error' && <p className="font-error" role="status">این فونت بارگذاری نشد. اتصال اینترنت را بررسی کنید.</p>}
          {font.traits.includes('color') && <p className="note">این قلم رنگی است و ممکن است رنگ انتخابی را نادیده بگیرد.</p>}
        </section>

        <form className="panel" onSubmit={(e) => e.preventDefault()} aria-label="تنظیمات">
          <label className="field wide">
            <span>متن شما</span>
            <textarea rows={3} dir="auto" value={s.text} onChange={(e) => set('text', e.target.value)} />
          </label>
          <label className="field">
            <span>فونت</span>
            <select dir="ltr" value={s.font} onChange={(e) => set('font', e.target.value)}>
              {FONTS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>وزن</span>
            <select value={weight} onChange={(e) => set('weight', Number(e.target.value))}>
              {font.weights.map((w) => <option key={w} value={w}>{fa(w)} · {WEIGHT_NAMES[w]}</option>)}
            </select>
          </label>
          {range('size', 'اندازه', 14, 160, 1, 'px')}
          {range('leading', 'فاصلهٔ سطرها', 1, 3.2, 0.1, '')}
          {range('spacing', 'فاصلهٔ حروف', -3, 12, 0.5, 'px')}
          <p className="note">فاصلهٔ حروف غیرصفر می‌تواند اتصال حروف فارسی را از هم باز کند.</p>
          {color('color', 'رنگ متن', '#8b5cf6')}
          {color('background', 'رنگ زمینه', '#151522')}
          <div className="field">
            <span>تراز متن</span>
            <div className="segment" role="group" aria-label="تراز متن">
              {ALIGNS.map(([v, label, Icon]) => (
                <button key={v} type="button" aria-label={label} aria-pressed={s.align === v} onClick={() => set('align', v)}><Icon aria-hidden /></button>
              ))}
            </div>
          </div>
          <div className="wide actions">
            <button type="button" className="btn ghost" onClick={() => { setSettings(DEFAULTS); setCopied(''); }}><LuRotateCcw aria-hidden /> بازنشانی</button>
            <button type="button" className="btn ghost" onClick={copy}>کپی CSS</button>
            <DownloadButton font={font} />
            <span role="status">{copied}</span>
          </div>
        </form>
      </div>
    </div>
  );
}
