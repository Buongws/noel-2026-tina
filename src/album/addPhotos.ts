import { preparePhoto } from './photo';
import type { Store } from './types';
import { isVideo, prepareVideo, VideoError } from './video';

export type AddResult = { added: number; months: number; undated: number; otherYear: number; failed: number; reason: string };

/**
 * Lưu lần lượt từng ảnh để điện thoại không hết bộ nhớ.
 * month = null: tự xếp theo ngày chụp trong ảnh (chỉ dùng cho ảnh, vì video đã chỉnh sửa thường ghi sai ngày).
 */
export async function addPhotos(store: Store, files: File[], month: number | null, onStep: (done: number, total: number, percent?: number) => void): Promise<AddResult> {
  const r: AddResult = { added: 0, months: 0, undated: 0, otherYear: 0, failed: 0, reason: '' };
  const used = new Set<number>();
  for (const [i, file] of files.entries()) {
    onStep(i + 1, files.length);
    try {
      const photo = isVideo(file) ? await prepareVideo(file, (percent) => onStep(i + 1, files.length, percent)) : await preparePhoto(file);
      let m = month;
      if (m === null) {
        if (!photo.takenAt) {
          r.undated++;
          continue;
        }
        if (photo.takenAt.getFullYear() !== 2026) {
          r.otherYear++;
          continue;
        }
        m = photo.takenAt.getMonth() + 1;
      }
      await store.addPhoto(m, photo);
      used.add(m);
      r.added++;
    } catch (error) {
      r.failed++;
      r.reason = explain(error);
    }
  }
  r.months = used.size;
  return r;
}

export function explain(error: unknown): string {
  if (error instanceof VideoError) return error.message;
  const code = (error as { code?: string; name?: string } | null)?.code;
  const name = (error as Error | null)?.name;
  if (code === 'quota_or_state' || code === 'quota_exceeded' || name === 'QuotaExceededError') return 'Kho ảnh đã đầy, bạn xoá bớt vài ảnh rồi thử lại.';
  if (code === 'rate_limited' || code === 'resource_exhausted') return 'Thêm hơi nhanh, bạn đợi một phút rồi thử lại.';
  if (code === 'not_granted' || code === 'upstream_auth' || code === 'revoked') return 'Bạn tải lại trang rồi thử lại.';
  if (code) return 'Mạng đang chập chờn, bạn thử lại nhé.';
  return 'Có ảnh trình duyệt không đọc được, bạn thử thêm từ iPhone hoặc đổi sang JPEG.';
}
