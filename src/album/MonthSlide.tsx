import { memo, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CHIBI } from './chibi/months';
import { Clip } from './Clip';
import { layoutCollage } from './collage';
import { Flower } from './Flower';
import type { Month } from './months';
import { Pic } from './Pic';
import type { Photo } from './types';

const MAX_SHOWN = 8;
const MAX_CLIPS = 2;

/** Tháng nhiều hơn 8 mục: giữ chỗ cho hai video, phần dư nằm sau dấu "+n" ở tấm ảnh cuối. */
function pick(all: Photo[]) {
  if (all.length <= MAX_SHOWN) return { shown: all, moreAt: '' };
  const clips = all.filter((p) => p.video).slice(0, MAX_CLIPS);
  const stills = all.filter((p) => !clips.includes(p)).slice(0, MAX_SHOWN - clips.length);
  return { shown: all.filter((p) => clips.includes(p) || stills.includes(p)), moreAt: stills[stills.length - 1].id };
}

const TILT = [-1.6, 1.3, -0.8, 1.8, -1.2, 0.9];

type Props = {
  month: Month;
  photos: Photo[];
  text: string;
  /** Trang đang xem hoặc trang kề: có hình chibi và video. */
  near: boolean;
  /** Tới lượt tải ảnh của trang này. */
  load: boolean;
  /** Đang ở trang này và không mở bảng nào: video được phát. */
  active: boolean;
  loading: boolean;
  canEdit: boolean;
  onEdit: (month: number) => void;
  onOpen: (month: number, index: number) => void;
  onAll: (month: number) => void;
};

type CollageProps = { photos: Photo[]; month: number; near: boolean; load: boolean; active: boolean; onOpen: (month: number, i: number) => void; onAll: (month: number) => void };

function Collage({ photos, month, near, load, active, onOpen, onAll }: CollageProps) {
  const [loud, setLoud] = useState('');
  const [lost, setLost] = useState<string[]>([]);
  useEffect(() => {
    if (!active) setLoud('');
  }, [active]);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);
  const { shown, moreAt } = useMemo(() => pick(photos), [photos]);
  const more = photos.length - shown.length;
  const shape = shown.map((p) => (p.w / p.h).toFixed(3)).join();
  const placed = useMemo(() => layoutCollage(shape.split(',').map(Number), size.w, size.h), [shape, size]);
  return (
    <div className="collage" ref={box}>
      {placed.map(({ index, x, y, w, h }, order) => {
        const p = shown[index];
        const last = p.id === moreAt;
        const full = photos.indexOf(p);
        const what = `${p.video ? 'video' : 'ảnh'} ${full + 1} trong ${photos.length} của tháng ${month}`;
        const clip = p.video && !last && near;
        return (
          <div key={p.id} className={lost.includes(p.id) ? 'print lost' : 'print'} style={{ left: x, top: y, width: w, height: h, rotate: `${TILT[(index + month) % TILT.length]}deg`, '--i': order } as CSSProperties}>
            {clip ? (
              <Clip photo={p} playing={active} loud={loud === p.id && active} onLoud={(on) => setLoud(on ? p.id : '')} label={what} />
            ) : (
              <Pic photo={p} sizes={`${Math.round(w)}px`} load={load} first={near} onLost={() => setLost((all) => [...all, p.id])} />
            )}
            {last && <span className="more">+{more}</span>}
            <button className="open" onClick={() => (last ? onAll(month) : onOpen(month, full))} aria-label={last ? `Xem tất cả ${photos.length} mục của tháng ${month}` : `Xem ${what}`} />
          </div>
        );
      })}
    </div>
  );
}

export const MonthSlide = memo(function MonthSlide({ month, photos, text, near, load, active, loading, canEdit, onEdit, onOpen, onAll }: Props) {
  const { n, flower } = month;
  const Chibi = CHIBI[n];
  return (
    <section className={`slide month ${photos.length ? 'has' : 'none'}`} aria-label={`Tháng ${n}`} style={{ '--ground': month.ground, '--deep': month.deep } as CSSProperties}>
      <Flower spec={flower} className="bloom a" />
      <Flower spec={flower} className="bloom b" />
      <Flower spec={flower} className="bloom c" />
      <header>
        <h2>
          <span>Tháng</span> <b>{n}</b>
        </h2>
      </header>
      {photos.length > 0 ? (
        <Collage photos={photos} month={n} near={near} load={load} active={active} onOpen={onOpen} onAll={onAll} />
      ) : (
        <div className="collage empty">
          {canEdit ? (
            <button className="blank" id={`add-${n}`} onClick={() => onEdit(n)}>
              <Flower spec={flower} />
              <span>Thêm ảnh tháng {n}</span>
            </button>
          ) : (
            <div className="blank">
              <Flower spec={flower} />
              <span>{loading ? 'Đang mở ảnh' : `Tháng ${n} chưa có ảnh`}</span>
            </div>
          )}
        </div>
      )}
      {(Chibi || text.trim()) && (
        <div className="note">
          {/* Hình có cả trăm nét vẽ: chỉ vẽ ở trang đang xem và hai trang kề để lướt không khựng. */}
          {Chibi && (near ? <Chibi /> : <div className="chibi" />)}
          {text.trim() && <p className="memory">{text}</p>}
        </div>
      )}
    </section>
  );
});
