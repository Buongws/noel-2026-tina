import { useState } from 'react';
import type { Photo } from './types';

type Props = { photo: Photo; /** Bề ngang ô ảnh trên màn hình, để trình duyệt chọn bản vừa đủ nét. */ sizes: string; /** Tải ngay, không đợi ô ảnh tới gần màn hình. */ load?: boolean; /** Tải trước các ảnh khác. */ first?: boolean; alt?: string; onLost?: () => void };

/** Ảnh trong album: dùng bản nhỏ vừa với ô. Thiếu bản nhỏ thì tự quay về ảnh gốc. */
export function Pic({ photo, sizes, load, first, alt = '', onLost }: Props) {
  const [plain, setPlain] = useState(false);
  const small = plain ? undefined : photo.srcSet;
  return (
    <img
      loading={load ? 'eager' : 'lazy'}
      fetchPriority={load && !first ? 'low' : 'auto'}
      decoding="async"
      sizes={small && sizes}
      srcSet={small}
      src={photo.url}
      alt={alt}
      // Ảnh tới muộn thì hiện dần (xem `data-got` trong album.css) thay vì bật ra giữa chừng.
      onLoad={(e) => e.currentTarget.setAttribute('data-got', '')}
      onError={() => (small ? setPlain(true) : onLost?.())}
    />
  );
}
