import { memo } from 'react';
import { DownloadButton, FavoriteButton, Specimen } from './common';
import { categoryTitle, fa } from '../lib/utils';
import type { Font } from '../lib/types';

const SAMPLE = 'گل‌های پژمرده';

export const FontCard = memo(function FontCard({ font, layout = 'grid', sample = SAMPLE }: { font: Font; layout?: 'grid' | 'list'; sample?: string }) {
  return (
    <article className={`card ${layout}`} data-cat={font.category}>
      <div className="card-top">
        <span className="tag">{categoryTitle(font)}</span>
        <FavoriteButton font={font} />
      </div>
      <a href={`#font-${font.id}`} tabIndex={-1} aria-hidden="true" className="card-stage">
        <Specimen font={font}>{sample}</Specimen>
      </a>
      <div className="card-info">
        <h3 dir="ltr">{font.name}</h3>
        <p>{font.description}</p>
        <p className="weights">
          {font.weights.length === 1 ? 'یک وزن (معمولی)' : `${fa(font.weights.length)} وزن · ${fa(font.weights[0])} تا ${fa(font.weights[font.weights.length - 1])}`}
        </p>
      </div>
      <div className="card-actions">
        <a className="btn ghost" href={`#font-${font.id}`} aria-label={`جزئیات ${font.name}`}>جزئیات</a>
        <DownloadButton font={font} />
      </div>
    </article>
  );
});
