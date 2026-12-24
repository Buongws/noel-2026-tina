import { useEffect, useSyncExternalStore } from 'react';

/** Muốn đổi bài thì thay file này. Độ nhỏ nằm sẵn trong file, vì iPhone không cho trang web chỉnh âm lượng. */
const SONG = '/nhac/giang-sinh.m4a';
const MEMORY = 'ky-niem-2026:nhac';

let audio: HTMLAudioElement | null = null;
let on = false;
/** Người xem đã tự bật hoặc tắt, hoặc file nhạc hỏng: không tự phát nữa. */
let decided = false;
/** Số video đang mở tiếng. Còn video có tiếng thì nhạc nhường. */
let talking = 0;
const watchers = new Set<() => void>();

function set(next: boolean) {
  on = next;
  sync();
  for (const tell of watchers) tell();
}

function sync() {
  if (!on || talking || document.hidden) return audio?.pause();
  if (!audio) {
    audio = new Audio(SONG);
    audio.loop = true;
  }
  audio.play().catch((e: Error) => {
    if (e.name === 'AbortError') return; // vừa phát đã dừng, không phải lỗi
    // NotAllowedError: trình duyệt chưa coi đây là một lần chạm, chờ lần sau.
    if (e.name !== 'NotAllowedError') decided = true;
    set(false);
  });
}

/** Cửa sổ ẩn danh có thể chặn localStorage. Khi đó chỉ là không nhớ lựa chọn. */
function remember(value: string) {
  try {
    localStorage.setItem(MEMORY, value);
  } catch {}
}
function turnedOffBefore() {
  try {
    return localStorage.getItem(MEMORY) === 'tat';
  } catch {
    return false;
  }
}

function toggle() {
  decided = true;
  set(!on);
  remember(on ? 'bat' : 'tat');
}

/** Tạm dừng nhạc khi một video bật tiếng. Gọi hàm trả về để nhạc phát tiếp. */
export function hushMusic() {
  talking++;
  sync();
  return () => {
    talking--;
    sync();
  };
}

const watch = (tell: () => void) => {
  watchers.add(tell);
  return () => void watchers.delete(tell);
};

/** Trình duyệt cấm tự phát tiếng, nên nhạc bắt đầu ở lần chạm đầu tiên, trừ khi lần trước người xem đã tắt. */
export function useMusic() {
  const playing = useSyncExternalStore(watch, () => on, () => false);
  useEffect(() => {
    decided ||= turnedOffBefore();
    const begin = (e: Event) => {
      if (on || decided || (e.target as Element).closest?.('#music')) return;
      set(true);
    };
    const gestures = ['click', 'touchend', 'keydown'] as const;
    for (const g of gestures) addEventListener(g, begin, { passive: true });
    document.addEventListener('visibilitychange', sync);
    return () => {
      for (const g of gestures) removeEventListener(g, begin);
      document.removeEventListener('visibilitychange', sync);
      audio?.pause();
    };
  }, []);
  return { playing, toggle };
}
