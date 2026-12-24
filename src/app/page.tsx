'use client';

import { useEffect, useState } from 'react';
import { Album } from '../album/Album';
import { setHeicDecoder } from '../album/photo';
import type { Store } from '../album/types';
import { setVideoLibrary } from '../album/video';
import { openBundle } from '../store/bundle';
import { createIndexedDbStore } from '../store/indexeddb';

// Bộ giải mã HEIC nặng khoảng 3 MB nên chỉ tải khi trình duyệt không tự đọc được.
setHeicDecoder(async (file) => {
  const { heicTo } = await import('heic-to/csp');
  return heicTo({ blob: file, type: 'image/jpeg', quality: 0.92 });
});

// Bộ đổi video cũng chỉ tải khi có người thêm video.
setVideoLibrary(() => import('mediabunny'));

export default function Page() {
  const [store, setStore] = useState<Store | null>(null);
  useEffect(() => {
    const bundle = window.KY_NIEM_2026;
    setStore(createIndexedDbStore(bundle ? openBundle(bundle, () => ['/album/']) : undefined));
  }, []);
  return <Album store={store} />;
}
