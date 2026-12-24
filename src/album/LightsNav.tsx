import { useMusic } from './music';

type Props = { slide: number; pages: { label: string; on: boolean }[]; onGo: (i: number) => void };

const COLORS = ['#ffd257', '#ff7a6b', '#8fe0b4', '#9ecbff'];

/** Dây đèn dưới chân trang: mỗi bóng là một trang, tháng có ảnh thì sáng màu. */
export function LightsNav({ slide, pages, onGo }: Props) {
  const total = pages.length;
  const { playing, toggle } = useMusic();
  return (
    <nav className="lights" aria-label="Chuyển trang">
      <button className="arrow" id="prev" disabled={slide === 0} onClick={() => onGo(slide - 1)} aria-label="Trang trước">
        <svg viewBox="0 0 24 24"><path d="M15 5L8 12L15 19" /></svg>
      </button>
      <div className="wire">
        {pages.map(({ label, on }, i) => {
          return (
            <button key={i} className={`bulb ${on ? 'on' : ''}`} style={{ color: COLORS[i % 4] }} aria-label={label} aria-current={i === slide ? 'page' : undefined} onClick={() => onGo(i)}>
              <svg viewBox="0 0 40 60" preserveAspectRatio="none" className="swag"><path d="M0 8Q20 22 40 8" /></svg>
              <svg viewBox="0 0 24 34" className="lamp">
                <rect x="8" y="0" width="8" height="8" rx="2" />
                <path d="M12 7C20 12 21 23 12 33C3 23 4 12 12 7Z" />
              </svg>
            </button>
          );
        })}
      </div>
      <button className="arrow" id="next" disabled={slide === total - 1} onClick={() => onGo(slide + 1)} aria-label="Trang sau">
        <svg viewBox="0 0 24 24"><path d="M9 5L16 12L9 19" /></svg>
      </button>
      <button className="tune" id="music" onClick={toggle} aria-pressed={playing} aria-label="Nhạc nền">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 17.5V6L19 4V15.5" />
          <circle cx="6.5" cy="17.5" r="2.5" />
          <circle cx="16.5" cy="15.5" r="2.5" />
          {!playing && <path d="M3.5 3.5L20.5 20.5" />}
        </svg>
      </button>
    </nav>
  );
}
