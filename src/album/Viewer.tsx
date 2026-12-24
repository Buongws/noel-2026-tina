import { useEffect, useRef, useState } from 'react';
import { Clip } from './Clip';
import { Dialog } from './Dialog';
import type { Photo } from './types';

type Props = { photos: Photo[]; index: number; /** Tên bộ ảnh, dùng cho trình đọc màn hình. */
  name: string;
  /** Kiểu story: vạch tiến độ ở trên, dưới chỉ ghi tháng. */
  story?: boolean;
  onIndex: (i: number) => void; onClose: () => void };

/** Xem ảnh, video lớn. Bấm nửa phải để tới ảnh sau, nửa trái để lùi lại. */
export function Viewer({ photos, index, name, story, onIndex, onClose }: Props) {
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const [loud, setLoud] = useState(false);
  const step = (d: number) => {
    setLoud(false);
    const next = index + d;
    if (next >= photos.length) onClose();
    else if (next >= 0) onIndex(next);
  };
  const latest = useRef(step);
  latest.current = step;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); // không để phím này cuộn trang phía sau
      latest.current(e.key === 'ArrowRight' ? 1 : -1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const now = photos[index];
  // Tải sẵn ảnh hai bên để vuốt tới hay lui đều có ngay. Với video thì tải ảnh bìa.
  const beside = [photos[index + 1], photos[index - 1]].filter(Boolean);
  return (
    <Dialog className={story ? 'viewer as-story' : 'viewer'} label={name} onClose={onClose}>
      <div
        className="stage"
        onTouchStart={(e) => {
          startX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
          swiped.current = false;
        }}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) < 45) return;
          swiped.current = true;
          step(dx < 0 ? 1 : -1);
        }}
        onClick={(e) => {
          if (swiped.current) return void (swiped.current = false);
          step(e.clientX < innerWidth * 0.35 ? -1 : 1);
        }}
      >
        {!now.video && <img key={now.id} src={now.url} alt={`Ảnh ${index + 1}, ${name}`} decoding="async" style={now.mid ? { backgroundImage: `url("${now.mid}")` } : undefined} />}
      </div>
      {now.video && (
        <div className="clip-big">
          <Clip key={now.id} photo={now} playing loud={loud} onLoud={setLoud} label={`video ${index + 1}, ${name}`} />
        </div>
      )}
      {beside.map((p) => (
        <link key={p.id} rel="preload" as="image" href={p.video ? (p.mid ?? p.url) : p.url} />
      ))}
      {story && (
        <div className="ticks" aria-hidden="true">
          {photos.map((p, i) => (
            <i key={p.id} className={i <= index ? 'seen' : ''} />
          ))}
        </div>
      )}
      <p className={story ? 'big' : ''}>
        Tháng {now.month}
        {!story && `, ${now.video ? 'video' : 'ảnh'} ${index + 1}/${photos.length}`}
      </p>
      <button className="btn small close" onClick={onClose}>
        Đóng
      </button>
    </Dialog>
  );
}
