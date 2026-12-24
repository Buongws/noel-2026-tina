import { memo } from 'react';
import type { ReactNode } from 'react';
import { CoverScene } from './CoverScene';
import { FlowerShape } from './Flower';
import { MONTHS } from './months';
import { NAMES, WORDS } from './options';
import type { AlbumData, StoreStatus } from './types';

type Props = {
  data: AlbumData;
  status: StoreStatus;
  canEdit: boolean;
  corner?: ReactNode;
  onStart: () => void;
  onEdit: () => void;
};

/** Vòng hoa Giáng sinh kết từ mười hai loài hoa của mười hai tháng. */
function Wreath() {
  const leaves = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden="true">
      {leaves.map((i) => (
        <path
          key={i}
          d="M0 0C-17 -24 -15 -66 0 -92C15 -66 17 -24 0 0Z"
          fill={['#1c5a43', '#2b7a58', '#124434'][i % 3]}
          transform={`rotate(${i * 6}) translate(0 ${i % 2 ? -196 : -224}) rotate(${i % 2 ? 128 : 52})`}
        />
      ))}
      {leaves.filter((i) => i % 5 === 2).map((i) => (
        <circle key={i} r="9" fill="#ffd257" transform={`rotate(${i * 6 + 3}) translate(0 -252)`} />
      ))}
      {MONTHS.map((m) => (
        <g key={m.n} transform={`rotate(${(m.n - 1) * 30}) translate(0 -214) rotate(${-(m.n - 1) * 30}) scale(${m.n % 2 ? 0.56 : 0.48})`}>
          <FlowerShape spec={m.flower} />
        </g>
      ))}
    </svg>
  );
}

export const Cover = memo(function Cover({ data, status, canEdit, corner, onStart, onEdit }: Props) {
  const names = (WORDS && data.texts.names?.trim()) || NAMES;

  const problem =
    status === 'unavailable'
      ? 'Chưa mở được kho ảnh. Bạn hãy đăng nhập Claude rồi tải lại trang.'
      : status === 'stale'
        ? 'Mạng đang chậm, ảnh và lời nhắn có thể chưa đủ.'
        : status === 'partial'
          ? 'Còn thiếu ảnh. Bạn giải nén đủ các phần vào cùng một chỗ rồi mở lại nhé.'
        : '';

  return (
    <section className="slide cover" aria-label="Trang bìa">
      <CoverScene />
      <div className="corner">{corner}</div>
      <div className="wreath">
        <Wreath />
        <h1>
          <span>Năm</span>
          <b>2026</b>
          <span>của chúng mình</span>
          <span className="names">
            {names}
            <svg viewBox="-16 -16 32 28" aria-hidden="true">
              <path d="M0 10C-18 -2 -11 -16 0 -7C11 -16 18 -2 0 10Z" />
            </svg>
          </span>
        </h1>
      </div>
      <div className="cover-foot">
        <div className="actions">
          <button className="btn main" id="start" onClick={onStart}>
            Mở album
          </button>
          {WORDS && canEdit && (
            <button className="btn" id="edit-names" onClick={onEdit}>
              Sửa tên
            </button>
          )}
        </div>
        <p className="hint" role="status">
          {problem || 'Chạm vào chỗ trống hoặc vuốt để sang trang.'}
        </p>
      </div>
    </section>
  );
});
