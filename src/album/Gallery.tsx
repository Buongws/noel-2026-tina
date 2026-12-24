import { Dialog } from './Dialog';
import { Pic } from './Pic';
import type { Photo } from './types';

type Props = { photos: Photo[]; month: number; onOpen: (index: number) => void; onClose: () => void };

/** Toàn bộ ảnh và video của một tháng, mở từ dấu "+n". Chạm một ô để xem lớn. */
export function Gallery({ photos, month, onOpen, onClose }: Props) {
  const clips = photos.filter((p) => p.video).length;
  return (
    <Dialog className="gallery" label={`Tất cả ảnh tháng ${month}`} onClose={onClose}>
      <header>
        <h2>Tháng {month}</h2>
        <p>
          {photos.length - clips} ảnh{clips > 0 && `, ${clips} video`}
        </p>
        <button className="btn small" id="gallery-close" onClick={onClose}>
          Đóng
        </button>
      </header>
      <ul>
        {photos.map((p, i) => (
          <li key={p.id}>
            <button onClick={() => onOpen(i)} aria-label={`Xem ${p.video ? 'video' : 'ảnh'} ${i + 1}`}>
              <Pic photo={p} sizes="max(140px, 17vw)" />
              {p.video && (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" />
                  <path d="M9.5 7.5L17 12L9.5 16.5Z" />
                </svg>
              )}
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
