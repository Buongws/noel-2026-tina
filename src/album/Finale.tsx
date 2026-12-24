import { memo } from 'react';
import type { CSSProperties } from 'react';
import { Flower } from './Flower';
import { MONTHS } from './months';
import { NightSky } from './NightSky';
import { LETTER, WORDS } from './options';
import { Pic } from './Pic';
import type { Photo } from './types';

/** Chỗ treo quả châu trên khung 400 x 520, đi từ gốc lên ngọn. */
const SPOTS = [[118, 424], [200, 438], [282, 424], [92, 340], [164, 356], [236, 356], [308, 340], [140, 268], [200, 280], [260, 268], [164, 192], [226, 178]];

type Props = { byMonth: Photo[][]; letter: string; canEdit: boolean; load: boolean; onMonth: (n: number) => void; onRestart: () => void; onEdit: () => void };

function Tree() {
  return (
    <svg viewBox="0 0 400 520" aria-hidden="true">
      <ellipse cx="200" cy="500" rx="190" ry="16" fill="#b9cbd3" />
      <path d="M178 456H222V498Q200 506 178 498Z" fill="#6d4128" />
      <path d="M204 456H222V498Q214 502 204 503Z" fill="#4f2d1a" />
      {[
        { y: 300, w: 178, h: 172, c: '#17614a', d: '#0f4a38' },
        { y: 204, w: 144, h: 160, c: '#1d7257', d: '#135a43' },
        { y: 122, w: 106, h: 146, c: '#258566', d: '#196b50' },
        { y: 62, w: 66, h: 118, c: '#2f9874', d: '#207c5d' },
      ].map(({ y, w, h, c, d }) => {
        const L = 200 - w;
        const R = 200 + w;
        const B = y + h;
        const hem = `Q${R - w * 0.17} ${B + 20} ${R - w * 0.4} ${B - 2}Q${200 + w * 0.36} ${B + 26} 200 ${B + 4}`;
        return (
          <g key={y}>
            <path d={`M200 ${y}C${200 + w * 0.2} ${y + h * 0.45} ${200 + w * 0.6} ${y + h * 0.8} ${R} ${B - 12}${hem}Q${200 - w * 0.36} ${B + 26} ${L + w * 0.4} ${B - 2}Q${L + w * 0.17} ${B + 20} ${L} ${B - 12}C${200 - w * 0.6} ${y + h * 0.8} ${200 - w * 0.2} ${y + h * 0.45} 200 ${y}Z`} fill={c} />
            <path d={`M200 ${y}C${200 + w * 0.2} ${y + h * 0.45} ${200 + w * 0.6} ${y + h * 0.8} ${R} ${B - 12}${hem}C${200 + w * 0.3} ${B - h * 0.3} ${200 + w * 0.1} ${y + h * 0.4} 200 ${y}Z`} fill={d} />
          </g>
        );
      })}
      <g fill="none" stroke="#ffd257" strokeWidth="4" strokeLinecap="round">
        <path d="M158 150Q196 176 246 138" />
        <path d="M112 236Q196 274 294 226" />
        <path d="M78 318Q200 366 326 308" />
        <path d="M44 404Q200 446 360 394" />
      </g>
      <path d="M200 14L212 44L244 46L219 66L228 97L200 79L172 97L181 66L156 46L188 44Z" fill="#ffd257" />
      <path d="M200 14L212 44L244 46L219 66L228 97L200 79Z" fill="#f2b02e" />
    </svg>
  );
}

export const Finale = memo(function Finale({ byMonth, letter, canEdit, load, onMonth, onRestart, onEdit }: Props) {
  return (
    <section className="slide finale" aria-label="Trang cuối">
      <NightSky />
      <div className="hill" />
      <div className="tree">
        <Tree />
        {MONTHS.map((m, i) => {
          const photo = byMonth[m.n][0];
          return (
            <button key={m.n} className="ball" style={{ left: `${SPOTS[i][0] / 4}%`, top: `${SPOTS[i][1] / 5.2}%`, background: m.ground, '--i': i } as CSSProperties} onClick={() => onMonth(m.n)} aria-label={`Xem lại tháng ${m.n}`}>
              {photo ? <Pic photo={photo} sizes="150px" load={load} /> : <Flower spec={m.flower} />}
              <i>{m.n}</i>
            </button>
          );
        })}
      </div>
      <div className="wish">
        <h2>Giáng sinh an lành</h2>
        <p className="memory">
          {(letter.trim() || LETTER).split('\n').map((line, i) => (
            <span key={i} style={{ '--i': i } as CSSProperties}>
              {line}
            </span>
          ))}
        </p>
        <p className="hint">Chạm vào quả châu để xem lại một tháng.</p>
        <div className="actions">
          <button className="btn main" id="restart" onClick={onRestart}>
            Xem lại từ đầu
          </button>
          {WORDS && canEdit && (
            <button className="btn" id="edit-letter" onClick={onEdit}>
              {letter.trim() ? 'Sửa lời nhắn' : 'Viết lời nhắn'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
});
