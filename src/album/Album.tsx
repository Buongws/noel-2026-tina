import { startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Cover } from './Cover';
import { EditSheet } from './EditSheet';
import { Finale } from './Finale';
import { Gallery } from './Gallery';
import { LightsNav } from './LightsNav';
import { MONTHS } from './months';
import { MonthSlide } from './MonthSlide';
import { CAPTIONS, WORDS } from './options';
import { useReveal } from './reveal';
import { Snow } from './Snow';
import { StorySlide } from './StorySlide';
import type { AlbumData, Photo, Store, StoreStatus } from './types';
import { Viewer } from './Viewer';

const EMPTY: AlbumData = { photos: [], stories: [], texts: {} };
const STORY = MONTHS.length + 1;

/** Tới trang `from` thì tải ảnh đến hết trang `to`: mỗi lần bốn tháng, nhóm cuối kèm luôn Story và trang cuối. */
const BATCHES = [
  { from: 0, to: 4 },
  { from: 3, to: 8 },
  { from: 7, to: STORY + 1 },
];
/** Trong một nhóm, cách nhau chừng này mới tới trang kế: gắn mấy chục ảnh cùng một nhịp thì hiệu ứng bị khựng. */
const STEP = 120;
const loadTo = (page: number) => BATCHES.reduce((to, b) => (page >= b.from ? b.to : to), 0);

type Props = { store: Store | null; startAt?: number; onSlide?: (i: number) => void; corner?: ReactNode };

/** Bìa (0), mười hai tháng (1 đến 12), story (13, nếu có), cây thông (trang cuối). */
export function Album({ store, startAt = 0, onSlide, corner }: Props) {
  const [data, setData] = useState<AlbumData>(EMPTY);
  const [status, setStatus] = useState<StoreStatus>('loading');
  const [canEdit, setCanEdit] = useState(false);
  const [slide, setSlide] = useState(startAt);
  // Trang đã dừng hẳn. Tải ảnh trang bên và phát video theo số này, để giữa lúc đang vuốt máy không phải làm gì thêm.
  const [rested, setRested] = useState(startAt);
  // Ảnh đã được phép tải đến hết trang này. Chỉ tăng, để lùi lại không phải tải nữa.
  const [loaded, setLoaded] = useState(() => loadTo(startAt));
  const goal = loadTo(rested);
  useEffect(() => {
    if (loaded >= goal) return;
    const next = setTimeout(() => startTransition(() => setLoaded(loaded + 1)), STEP);
    return () => clearTimeout(next);
  }, [loaded, goal]);
  const [editing, setEditing] = useState<number | null>(null);
  // Xem lớn: ảnh của một tháng, hoặc story nếu month là STORY.
  const [viewing, setViewing] = useState<{ month: number; index: number } | null>(null);
  const [gallery, setGallery] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const target = useRef(startAt);
  const LAST = data.stories.length ? STORY + 1 : STORY;
  useReveal(track, LAST);

  useEffect(
    () =>
      store?.subscribe(setData, (s, edit) => {
        setStatus(s);
        setCanEdit(edit);
      }),
    [store],
  );

  const byMonth = useMemo(() => {
    const out: Photo[][] = Array.from({ length: 13 }, () => []);
    for (const p of data.photos) out[p.month]?.push(p);
    return out;
  }, [data.photos]);

  const go = useCallback((i: number, smooth = true) => {
    const el = track.current;
    if (!el) return;
    target.current = Math.max(0, Math.min(LAST, i));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Nhảy xa thì chuyển thẳng, khỏi lướt qua cả năm.
    const far = Math.abs(target.current * el.clientWidth - el.scrollLeft) > el.clientWidth * 1.5;
    el.scrollTo({ left: target.current * el.clientWidth, behavior: smooth && !calm && !far ? 'smooth' : 'instant' });
  }, [LAST]);

  // Giữ đúng trang khi mở lại và khi xoay điện thoại.
  useEffect(() => {
    const el = track.current!;
    const keep = new ResizeObserver(() => go(target.current, false));
    keep.observe(el);
    return () => keep.disconnect();
  }, [go]);

  const settle = useRef(0);
  const onScroll = () => {
    const el = track.current!;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== slide) {
      setSlide(i);
      onSlide?.(i);
    }
    clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      target.current = Math.round(el.scrollLeft / el.clientWidth);
      const page = target.current;
      // Vẽ hình trang kề là việc nền: để trình duyệt chen khung hình của hiệu ứng vào giữa.
      startTransition(() => setRested(page));
    }, 140);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey) return;
      const onControl = (e.target as Element).closest?.('button, a, input, textarea, label');
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) go(target.current + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(target.current - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(LAST);
      else return;
      e.preventDefault();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [go, LAST]);

  // Bấm vào chỗ trống trên trang là sang trang kế.
  const onClick = (e: React.MouseEvent) => {
    if ((e.target as Element).closest('button, a, input, textarea, label, claude-share')) return;
    go(target.current + 1);
  };

  // Giữ nguyên các hàm này giữa những lần vẽ để trang không liên quan khỏi phải vẽ lại.
  const openPhoto = useCallback((month: number, index: number) => setViewing({ month, index }), []);
  const editCover = useCallback(() => setEditing(0), []);
  const editEnd = useCallback(() => setEditing(LAST), [LAST]);
  const start = useCallback(() => go(1), [go]);
  const restart = useCallback(() => go(0), [go]);

  const shown = !viewing ? [] : viewing.month === STORY ? data.stories : byMonth[viewing.month];
  const pages = [
    { label: 'Bìa', on: true },
    ...MONTHS.map((m) => ({ label: `Tháng ${m.n}`, on: byMonth[m.n].length > 0 })),
    ...(data.stories.length ? [{ label: 'Story 2026', on: true }] : []),
    { label: 'Trang cuối', on: true },
  ];

  return (
    <main className="album">
      <div className="track" ref={track} onScroll={onScroll} onClick={onClick}>
        <Cover data={data} status={status} canEdit={canEdit} corner={corner} onStart={start} onEdit={editCover} />
        {MONTHS.map((m) => (
          <MonthSlide
            key={m.n}
            month={m}
            photos={byMonth[m.n]}
            text={(WORDS && data.texts[`m${m.n}`]?.trim()) || CAPTIONS[m.n] || ''}
            near={Math.abs(rested - m.n) <= 1}
            load={m.n <= loaded || Math.abs(rested - m.n) <= 1}
            active={slide === m.n && rested === m.n && !viewing && editing === null && gallery === null}
            loading={status === 'loading'}
            canEdit={canEdit}
            onEdit={setEditing}
            onOpen={openPhoto}
            onAll={setGallery}
          />
        ))}
        {data.stories.length > 0 && <StorySlide stories={data.stories} month={STORY} near={Math.abs(rested - STORY) <= 1} load={STORY <= loaded || Math.abs(rested - STORY) <= 1} onOpen={openPhoto} />}
        <Finale byMonth={byMonth} letter={(WORDS && data.texts.letter) || ''} canEdit={canEdit} load={STORY < loaded || rested >= LAST - 1} onMonth={go} onRestart={restart} onEdit={editEnd} />
      </div>
      <Snow light={slide > 0 && slide < LAST} paused={viewing !== null || gallery !== null} />
      <LightsNav slide={slide} pages={pages} onGo={go} />
      {store && canEdit && editing !== null && (
        <EditSheet key={editing} slide={editing} photos={byMonth[editing] ?? []} texts={data.texts} store={store} onClose={() => setEditing(null)} />
      )}
      {gallery !== null && byMonth[gallery].length > 0 && (
        <Gallery photos={byMonth[gallery]} month={gallery} onOpen={(index) => setViewing({ month: gallery, index })} onClose={() => setGallery(null)} />
      )}
      {viewing && shown.length > 0 && (
        <Viewer photos={shown} index={Math.min(viewing.index, shown.length - 1)} name={viewing.month === STORY ? 'story 2026' : `tháng ${viewing.month}`} story={viewing.month === STORY} onIndex={(index) => setViewing({ ...viewing, index })} onClose={() => setViewing(null)} />
      )}
    </main>
  );
}
