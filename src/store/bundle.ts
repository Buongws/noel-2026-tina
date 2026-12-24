import type { AlbumData, Photo, Store } from '../album/types';

type BundleItem = { id: string; part: number; month: number; file: string; video?: string; w: number; h: number; order: number };

/** Nội dung của public/album/album.js: ảnh, video và story đi kèm sẵn trong bộ tải về. */
export type Bundle = {
  /** Số phần của bộ tải về. Phần 1 nằm ngay trong public/album. */
  parts: number;
  /** Cạnh dài của các bản nhỏ trong nho-<cỡ>/, do `npm run anh` tạo. */
  sizes?: number[];
  photos: BundleItem[];
  stories?: BundleItem[];
  texts: Record<string, string>;
};

declare global {
  interface Window {
    KY_NIEM_2026?: Bundle;
  }
}

const opens = (url: string) =>
  new Promise<boolean>((ok) => {
    const img = new Image();
    img.onload = () => ok(true);
    img.onerror = () => ok(false);
    img.src = url;
  });

/** Ảnh gốc và các bản nhỏ của nó, kèm bề ngang thật để trình duyệt tự chọn. */
function smaller(base: string, { file, w, h }: BundleItem, sizes: number[]) {
  const long = Math.max(w, h);
  const made = sizes.filter((s) => s < long).map((s) => ({ url: `${base}nho-${s}/${file.replace(/\.\w+$/, '.webp')}`, w: Math.round((w * s) / long) }));
  if (!made.length) return {};
  return { srcSet: [...made, { url: base + file, w }].map((v) => `${v.url} ${v.w}w`).join(', '), mid: made[made.length - 1].url };
}

/**
 * Đổi tên file thành địa chỉ. `places(n)` liệt kê những chỗ phần n có thể nằm,
 * chỗ nào mở được ảnh đầu tiên của phần đó thì dùng. Phần không thấy thì bỏ ra và đếm vào `missing`.
 */
export async function openBundle(bundle: Bundle, places: (part: number) => string[]): Promise<{ data: AlbumData; missing: number }> {
  const bases = new Map<number, string>();
  await Promise.all(
    Array.from({ length: bundle.parts }, async (_, i) => {
      const probe = [...bundle.photos, ...(bundle.stories ?? [])].find((p) => p.part === i + 1);
      const all = probe ? places(i + 1) : [];
      // Chỉ có một chỗ thì khỏi dò, đỡ phải tải một ảnh gốc trước khi album hiện ra.
      if (all.length === 1) {
        bases.set(i + 1, all[0]);
        return;
      }
      for (const base of all)
        if (await opens(base + probe!.file)) {
          bases.set(i + 1, base);
          return;
        }
    }),
  );
  const place = (items: BundleItem[]): Photo[] =>
    items
      .filter((p) => bases.has(p.part))
      .map((item) => {
        const { part, file, video, ...p } = item;
        const base = bases.get(part)!;
        return { ...p, ...smaller(base, item, bundle.sizes ?? []), url: base + file, video: video && base + video };
      })
      .sort((a, b) => a.order - b.order);
  return { data: { photos: place(bundle.photos), stories: place(bundle.stories ?? []), texts: bundle.texts }, missing: bundle.parts - bases.size };
}

/** Bản mở thẳng bằng Mo-album.html: chỉ xem. */
export function createReadOnlyStore(ready: ReturnType<typeof openBundle>): Store {
  const no = () => Promise.reject(new Error('Bản này chỉ để xem'));
  return {
    subscribe(onData, onStatus) {
      onStatus('loading', false);
      ready.then(({ data, missing }) => {
        onData(data);
        onStatus(missing ? 'partial' : 'ready', false);
      });
      return () => {};
    },
    addPhoto: no,
    removePhoto: no,
    setOrder: no,
    saveText: no,
  };
}
