export type Photo = {
  id: string;
  /** 1 đến 12 */
  month: number;
  /** Ảnh, hoặc ảnh bìa nếu là video. */
  url: string;
  /** Các bản nhỏ, dạng srcset. Ảnh thêm trong trình duyệt thì không có. */
  srcSet?: string;
  /** Bản vừa, hiện tạm trong lúc chờ ảnh gốc. */
  mid?: string;
  /** Địa chỉ video MP4. Không có thì đây là ảnh. */
  video?: string;
  w: number;
  h: number;
  /** Số nhỏ đứng trước. Mặc định là thời điểm chụp. */
  order: number;
};

export type AlbumData = {
  photos: Photo[];
  /** Bộ story cả năm, có trang riêng sau tháng 12. */
  stories: Photo[];
  /** Khoá: "m1".."m12" cho từng tháng, "names" ở bìa, "letter" ở trang cuối. */
  texts: Record<string, string>;
};

/** Ảnh đã thu nhỏ, sẵn sàng để lưu. Với video thì blob là ảnh bìa. */
export type PreparedPhoto = { blob: Blob; w: number; h: number; takenAt: Date | null; video?: Blob };

/** Video mặc định đứng sau mọi ảnh của tháng, vì ảnh xếp theo thời điểm chụp. */
export const orderOf = (p: PreparedPhoto) => (p.video ? 1e14 + Date.now() : (p.takenAt?.getTime() ?? Date.now()));

export type StoreStatus = 'loading' | 'ready' | 'stale' | 'partial' | 'unavailable';

/** Nơi lưu ảnh và lời nhắn. Muốn thêm BE sau này thì chỉ cần viết một Store khác. */
export interface Store {
  subscribe(onData: (data: AlbumData) => void, onStatus: (s: StoreStatus, canEdit: boolean) => void): () => void;
  addPhoto(month: number, photo: PreparedPhoto): Promise<void>;
  removePhoto(id: string): Promise<void>;
  setOrder(id: string, order: number): Promise<void>;
  saveText(key: string, value: string): Promise<void>;
  /** Chỉ có ở bản lưu trong trình duyệt: mang album sang máy khác. */
  backup?: { save(): Promise<Blob>; restore(file: Blob): Promise<number> };
}
