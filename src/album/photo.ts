import type { PreparedPhoto } from './types';

const MAX_EDGE = 1800;
const QUALITY = 0.86;

let decodeHeic: ((file: Blob) => Promise<Blob>) | null = null;
export function setHeicDecoder(fn: (file: Blob) => Promise<Blob>) {
  decodeHeic = fn;
}

/** Đọc ngày chụp trong EXIF (JPEG và HEIC). Không có thì trả về null. */
export function readTakenAt(buffer: ArrayBuffer): Date | null {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  for (let i = 0; i < bytes.length - 20; i++) {
    // "Exif\0\0"
    if (bytes[i] !== 0x45 || bytes[i + 1] !== 0x78 || bytes[i + 2] !== 0x69 || bytes[i + 3] !== 0x66 || bytes[i + 4] || bytes[i + 5]) continue;
    const tiff = i + 6;
    const mark = view.getUint16(tiff);
    if (mark !== 0x4949 && mark !== 0x4d4d) continue;
    const le = mark === 0x4949;
    if (view.getUint16(tiff + 2, le) !== 42) continue;
    try {
      const find = (dir: number, tag: number) => {
        const count = view.getUint16(dir, le);
        for (let k = 0; k < count; k++) {
          const entry = dir + 2 + k * 12;
          if (view.getUint16(entry, le) === tag) return tiff + view.getUint32(entry + 8, le);
        }
        return 0;
      };
      const exif = find(tiff + view.getUint32(tiff + 4, le), 0x8769);
      const at = exif && (find(exif, 0x9003) || find(exif, 0x9004));
      if (!at) return null;
      const text = String.fromCharCode(...bytes.subarray(at, at + 19));
      const m = /^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)$/.exec(text);
      if (!m || +m[1] < 1990 || +m[2] < 1 || +m[2] > 12) return null;
      return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
    } catch {
      return null;
    }
  }
  return null;
}

type Drawable = { source: CanvasImageSource; w: number; h: number; done: () => void };

async function decode(blob: Blob): Promise<Drawable> {
  try {
    const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
    return { source: bitmap, w: bitmap.width, h: bitmap.height, done: () => bitmap.close() };
  } catch {
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return { source: img, w: img.naturalWidth, h: img.naturalHeight, done: () => URL.revokeObjectURL(url) };
    } catch (error) {
      URL.revokeObjectURL(url);
      throw error;
    }
  }
}

function looksHeic(head: Uint8Array) {
  const brand = String.fromCharCode(...head.subarray(4, 12));
  return /^ftyp(heic|heix|hevc|heim|heis|mif1|msf1)/.test(brand);
}

/** Thu nhỏ ảnh về tối đa 1800 px và đổi sang JPEG. Vị trí chụp trong ảnh gốc không được giữ lại. */
export async function preparePhoto(file: File): Promise<PreparedPhoto> {
  const buffer = await file.arrayBuffer();
  const takenAt = readTakenAt(buffer);
  let image: Drawable;
  try {
    image = await decode(file);
  } catch (error) {
    if (!decodeHeic || !looksHeic(new Uint8Array(buffer, 0, Math.min(12, buffer.byteLength)))) throw error;
    image = await decode(await decodeHeic(file));
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(image.w, image.h));
  const w = Math.max(1, Math.round(image.w * scale));
  const h = Math.max(1, Math.round(image.h * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image.source, 0, 0, w, h);
  image.done();
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/jpeg', QUALITY));
  canvas.width = canvas.height = 0; // trả bộ nhớ sớm cho iPhone
  if (!blob) throw new Error('Không nén được ảnh');
  return { blob, w, h, takenAt };
}
