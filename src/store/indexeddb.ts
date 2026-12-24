import { orderOf } from '../album/types';
import type { AlbumData, PreparedPhoto, Store } from '../album/types';

type PhotoRow = { id: string; month: number; blob: Blob; w: number; h: number; order: number; video?: Blob };
type TextRow = { key: string; value: string };
type BackupFile = { app: 'ky-niem-2026'; texts: TextRow[]; photos: (Omit<PhotoRow, 'blob' | 'video'> & { data: string; video?: string })[] };

const wait = <T,>(req: IDBRequest<T>) =>
  new Promise<T>((ok, fail) => {
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });

function open(): Promise<IDBDatabase> {
  const req = indexedDB.open('ky-niem-2026', 1);
  req.onupgradeneeded = () => {
    req.result.createObjectStore('photos', { keyPath: 'id' });
    req.result.createObjectStore('texts', { keyPath: 'key' });
  };
  return wait(req);
}

/** randomUUID không có khi mở qua http trong mạng nhà, nên tự tạo mã. */
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

const toDataUrl = (blob: Blob) =>
  new Promise<string>((ok, fail) => {
    const r = new FileReader();
    r.onload = () => ok(r.result as string);
    r.onerror = () => fail(r.error);
    r.readAsDataURL(blob);
  });

/** Thay đổi trên ảnh có sẵn được ghi ở bảng texts, vì file trong public/ thì không sửa được. */
const HIDE = '_an:';
const ORDER = '_thutu:';

type Ready = Promise<{ data: AlbumData; missing: number } | null>;

/**
 * Lưu ngay trong trình duyệt. Ảnh không rời khỏi máy, và mỗi máy có album riêng.
 * `bundled` là album có sẵn trong public/album: ảnh thêm và lời sửa ở đây nằm chồng lên trên.
 */
export function createIndexedDbStore(bundled: Ready = Promise.resolve(null)): Store {
  const db = open();
  const urls = new Map<string, string>();
  let push: ((d: AlbumData) => void) | null = null;

  const table = async (name: 'photos' | 'texts', mode: IDBTransactionMode) => (await db).transaction(name, mode).objectStore(name);

  async function refresh() {
    const rows = (await wait((await table('photos', 'readonly')).getAll())) as PhotoRow[];
    const texts = (await wait((await table('texts', 'readonly')).getAll())) as TextRow[];
    for (const [key, url] of urls)
      if (!rows.some((r) => key.startsWith(r.id))) {
        URL.revokeObjectURL(url);
        urls.delete(key);
      }
    const urlOf = (key: string, blob: Blob) => {
      if (!urls.has(key)) urls.set(key, URL.createObjectURL(blob));
      return urls.get(key)!;
    };
    const saved = Object.fromEntries(texts.map((t) => [t.key, t.value]));
    const base = (await bundled)?.data;
    const own = rows.map(({ blob, video, ...row }) => ({ ...row, url: urlOf(row.id, blob), video: video && urlOf(`${row.id}:video`, video) }));
    const given = (base?.photos ?? []).filter((p) => !saved[HIDE + p.id]).map((p) => ({ ...p, order: Number(saved[ORDER + p.id]) || p.order }));
    push?.({
      photos: [...given, ...own].sort((a, b) => a.order - b.order),
      stories: base?.stories ?? [],
      texts: { ...base?.texts, ...Object.fromEntries(Object.entries(saved).filter(([k]) => !k.startsWith('_'))) },
    });
  }

  const isGiven = async (id: string) => !!(await bundled)?.data.photos.some((p) => p.id === id);
  const note = async (key: string, value: string) => wait((await table('texts', 'readwrite')).put({ key, value }));

  return {
    subscribe(onData, onStatus) {
      push = onData;
      onStatus('loading', false);
      refresh().then(
        async () => onStatus((await bundled)?.missing ? 'partial' : 'ready', true),
        async () => {
          // Trình duyệt chặn kho riêng (ví dụ cửa sổ ẩn danh) thì vẫn xem được album có sẵn.
          const base = await bundled;
          if (base) onData(base.data);
          onStatus(!base ? 'unavailable' : base.missing ? 'partial' : 'ready', false);
        },
      );
      return () => {
        push = null;
      };
    },
    async addPhoto(month: number, p: PreparedPhoto) {
      navigator.storage?.persist?.().catch(() => {});
      const row: PhotoRow = { id: newId(), month, blob: p.blob, w: p.w, h: p.h, order: orderOf(p), ...(p.video && { video: p.video }) };
      await wait((await table('photos', 'readwrite')).add(row));
      await refresh();
    },
    async removePhoto(id) {
      if (await isGiven(id)) await note(HIDE + id, '1');
      else await wait((await table('photos', 'readwrite')).delete(id));
      await refresh();
    },
    async setOrder(id, order) {
      if (await isGiven(id)) {
        await note(ORDER + id, String(order));
        return refresh();
      }
      const photos = await table('photos', 'readwrite');
      const row = (await wait(photos.get(id))) as PhotoRow | undefined;
      if (row) await wait(photos.put({ ...row, order }));
      await refresh();
    },
    async saveText(key, value) {
      await wait((await table('texts', 'readwrite')).put({ key, value }));
      await refresh();
    },
    backup: {
      async save() {
        const rows = (await wait((await table('photos', 'readonly')).getAll())) as PhotoRow[];
        const texts = (await wait((await table('texts', 'readonly')).getAll())) as TextRow[];
        const photos = [];
        for (const { blob, video, ...row } of rows) photos.push({ ...row, data: await toDataUrl(blob), ...(video && { video: await toDataUrl(video) }) });
        const file: BackupFile = { app: 'ky-niem-2026', texts, photos };
        return new Blob([JSON.stringify(file)], { type: 'application/json' });
      },
      async restore(file) {
        const data = JSON.parse(await file.text()) as BackupFile;
        if (data.app !== 'ky-niem-2026') throw new Error('Không phải file album');
        const toBlob = async (url: string) => (await fetch(url)).blob();
        for (const { data: url, video: clip, ...row } of data.photos) {
          if (!url.startsWith('data:image/jpeg')) continue;
          const blob = await toBlob(url);
          const video = clip?.startsWith('data:video/mp4') ? { video: await toBlob(clip) } : {};
          await wait((await table('photos', 'readwrite')).put({ ...row, blob, ...video }));
        }
        for (const t of data.texts) await wait((await table('texts', 'readwrite')).put(t));
        await refresh();
        return data.photos.length;
      },
    },
  };
}
