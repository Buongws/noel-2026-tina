import { useEffect } from 'react';
import type { RefObject } from 'react';

/** Trang lộ ra chừng này thì ảnh bắt đầu hiện: đủ sớm để không thấy trang trống, đủ muộn để còn kịp nhìn. */
const SHOWN = 0.3;

/**
 * Lướt tới trang nào thì ảnh trang đó hiện lần lượt, trượt vào theo hướng vuốt. Rời hẳn trang thì đặt lại cho lần sau.
 * Ở đây chỉ gắn `data-in` và hướng, phần chuyển động nằm trong album.css. `pages` đổi thì tìm lại các trang.
 */
export function useReveal(track: RefObject<HTMLElement | null>, pages: number) {
  useEffect(() => {
    const el = track.current!;
    const watch = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio: ratio, boundingClientRect: box } of entries) {
          const page = target as HTMLElement;
          if (ratio >= SHOWN && !page.hasAttribute('data-in')) {
            page.style.setProperty('--from', box.left < 0 ? '-1' : '1');
            page.setAttribute('data-in', '');
          } else if (ratio < 0.01) page.removeAttribute('data-in');
        }
      },
      { root: el, threshold: [0, 0.01, SHOWN] },
    );
    for (const page of el.querySelectorAll('.slide')) watch.observe(page);
    el.setAttribute('data-reveal', '');
    return () => watch.disconnect();
  }, [track, pages]);
}
