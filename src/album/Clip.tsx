import { useEffect, useRef, useState } from 'react';
import { hushMusic } from './music';
import type { Photo } from './types';

type Props = { photo: Photo; playing: boolean; loud: boolean; onLoud: (on: boolean) => void; label: string };

/**
 * Một video: tự phát không tiếng và lặp lại khi `playing`, dừng hẳn khi không.
 * iPhone chỉ cho tự phát khi video đang tắt tiếng, nên tiếng luôn do người xem bật.
 */
export function Clip({ photo, playing, loud, onLoud, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(photo.video!);
  const [stuck, setStuck] = useState(false);
  const [broken, setBroken] = useState(false);
  const local = useRef('');

  useEffect(() => () => URL.revokeObjectURL(local.current), []);

  const play = () => {
    const el = ref.current;
    if (!el) return;
    el.play().then(
      () => setStuck(false),
      // AbortError: vừa phát đã chuyển trang, không phải lỗi. Còn lại thường là chế độ tiết kiệm pin.
      (e: Error) => e.name === 'NotAllowedError' && setStuck(true),
    );
  };

  useEffect(() => {
    const el = ref.current!;
    el.muted = !loud;
    if (playing) play();
    else {
      el.pause();
      setStuck(false);
    }
  }, [playing, loud, src]);

  // Video bật tiếng thì nhạc nền nhường, tắt tiếng hoặc đóng video thì nhạc phát tiếp.
  useEffect(() => (playing && loud && !broken ? hushMusic() : undefined), [playing, loud, broken]);

  // Khoá máy hoặc sang app khác thì dừng, quay lại thì phát tiếp.
  useEffect(() => {
    if (!playing) return;
    const onHide = () => (document.hidden ? ref.current?.pause() : play());
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [playing]);

  // Nếu nơi lưu không cho phát trực tiếp thì tải cả video về rồi phát.
  async function onError() {
    if (local.current || src.startsWith('blob:')) return setBroken(true);
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(String(res.status));
      local.current = URL.createObjectURL(await res.blob());
      setSrc(local.current);
    } catch {
      setBroken(true);
    }
  }

  function toggle() {
    const el = ref.current!;
    el.muted = loud;
    play();
    onLoud(!loud);
  }

  return (
    <>
      <video ref={ref} src={src} poster={photo.mid ?? photo.url} muted loop playsInline preload={playing ? 'auto' : 'metadata'} onError={onError} aria-hidden="true" />
      {broken ? (
        <span className="clip-note">Không phát được video này</span>
      ) : (
        <>
          {stuck && (
            <button className="clip-play" onClick={play} aria-label={`Phát ${label}`}>
              <svg viewBox="0 0 24 24"><path d="M8 5L19 12L8 19Z" /></svg>
            </button>
          )}
          <button className="clip-sound" onClick={toggle} aria-pressed={loud} aria-label={`${loud ? 'Tắt tiếng' : 'Bật tiếng'} ${label}`}>
            <svg viewBox="0 0 24 24">
              <path className="cone" d="M4 9.5H7.5L12 5.5V18.5L7.5 14.5H4Z" />
              <path d={loud ? 'M15 9Q17 12 15 15M17.6 6.6Q21.6 12 17.6 17.4' : 'M15.5 9.5L20.5 14.5M20.5 9.5L15.5 14.5'} />
            </svg>
            <span>{loud ? 'Tắt tiếng' : 'Bật tiếng'}</span>
          </button>
        </>
      )}
    </>
  );
}
