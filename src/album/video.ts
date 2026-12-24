import type { PreparedPhoto } from './types';

const MAX_SECONDS = 180;
const MAX_BYTES = 30 * 1024 * 1024;
const WIDTH = 720;

type Library = typeof import('mediabunny');
let load: (() => Promise<Library>) | null = null;
export function setVideoLibrary(fn: () => Promise<Library>) {
  load = fn;
}

export const isVideo = (file: File) => file.type.startsWith('video/') || /\.(mov|mp4|m4v)$/i.test(file.name);

/** Lỗi có sẵn câu giải thích cho người dùng. */
export class VideoError extends Error {}

/**
 * Đổi video của iPhone (.mov, thường là HEVC) sang MP4 H.264 rộng tối đa 720 px và lấy một khung làm ảnh bìa.
 * Mọi việc chạy trong trình duyệt bằng WebCodecs. Vị trí quay không được giữ lại.
 */
export async function prepareVideo(file: File, onProgress: (percent: number) => void): Promise<PreparedPhoto> {
  if (!load || typeof VideoEncoder === 'undefined') throw new VideoError('Trình duyệt này chưa đổi được video, bạn thử trên Safari hoặc Chrome bản mới.');
  const { ALL_FORMATS, BlobSource, BufferTarget, CanvasSink, Conversion, Input, Mp4OutputFormat, Output } = await load();
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  const track = await input.getPrimaryVideoTrack();
  if (!track) throw new VideoError('File này không có hình.');
  const seconds = await input.computeDuration();
  if (seconds > MAX_SECONDS) throw new VideoError('Video dài quá 3 phút, bạn cắt ngắn rồi thêm lại nhé.');
  if (!(await track.canDecode())) throw new VideoError('Trình duyệt này không đọc được video, bạn thêm từ iPhone hoặc Safari nhé.');

  const width = Math.min(WIDTH, await track.getDisplayWidth());
  const bitrate = Math.round(Math.min(2_500_000, (MAX_BYTES * 8 * 0.92) / seconds - 128_000));
  const target = new BufferTarget();
  const conversion = await Conversion.init({
    input,
    output: new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target }),
    tracks: 'primary',
    video: { codec: 'avc', width: width - (width % 2), bitrate, keyFrameInterval: 2, forceTranscode: true },
    audio: { codec: 'aac', bitrate: 128_000 },
    tags: {},
    showWarnings: false,
  });
  if (!conversion.isValid) throw new VideoError('Trình duyệt này chưa đổi được video, bạn thử trên Safari hoặc Chrome bản mới.');
  conversion.onProgress = (p) => onProgress(Math.round(p * 100));
  await conversion.execute();
  const video = new Blob([target.buffer!], { type: 'video/mp4' });
  if (video.size > MAX_BYTES * 1.05) throw new VideoError('Video vẫn còn nặng quá, bạn cắt ngắn rồi thêm lại nhé.');

  const frame = await new CanvasSink(track, { width }).getCanvas((await track.getFirstTimestamp()) + Math.min(1, seconds / 2));
  if (!frame) throw new VideoError('Chưa lấy được ảnh bìa của video.');
  const { canvas } = frame;
  const blob =
    'convertToBlob' in canvas
      ? await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.86 })
      : await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/jpeg', 0.86));
  if (!blob) throw new VideoError('Chưa lấy được ảnh bìa của video.');
  return { blob, w: canvas.width, h: canvas.height, takenAt: null, video };
}
