import { useState } from 'react';
import type { Photo } from './types';

type Props = { photo: Photo; /** Bề ngang ô ảnh trên màn hình, để trình duyệt chọn bản vừa đủ nét. */ sizes: string; near?: boolean; alt?: string; onLost?: () => void };

/** Ảnh trong album: dùng bản nhỏ vừa với ô. Thiếu bản nhỏ thì tự quay về ảnh gốc. */
export function Pic({ photo, sizes, near, alt = '', onLost }: Props) {
  const [plain, setPlain] = useState(false);
  const small = plain ? undefined : photo.srcSet;
  return (
    <img
      loading={near ? 'eager' : 'lazy'}
      decoding="async"
      sizes={small && sizes}
      srcSet={small}
      src={photo.url}
      alt={alt}
      onError={() => (small ? setPlain(true) : onLost?.())}
    />
  );
}
