import { memo, useEffect, useRef } from 'react';
import { Couple } from './Couple';
import { PetsPlaying, PetsRunning } from './Pets';
import { forest, pine, PINE_H, PINE_W } from './pine';
import type { Pine } from './pine';

const BULBS = ['#ffd257', '#ff8a6b', '#fff1cf', '#8fe0b4'];
const LEAF = ['#0c3029', '#0e382f', '#114136', '#144a3c', '#185443', '#1c5e4a', '#216851'];

// Tính một lần khi tải trang, không tính lại khi React vẽ lại.
const FAR = forest(11, 30, 1600, 330, [90, 210]);
const MID = forest(29, 21, 1600, 330, [120, 270]);
const BIG = pine(7);
const SMALL = pine(41);

/** Bóng đèn chia ba nhóm, mỗi nhóm là một lớp riêng chỉ đổi độ mờ nên GPU tự lo, không phải vẽ lại cây. */
function PineTree({ shape, className }: { shape: Pine; className: string }) {
  const box = `0 0 ${PINE_W} ${PINE_H}`;
  return (
    <div className={`layer pine ${className}`}>
      <svg viewBox={box}>
        <path d="M184 560H216L222 640H178Z" fill="#3a1a18" />
        {shape.tiers.map((t, i) => (
          <g key={i}>
            <path d={t.snow} fill="none" stroke="#f7dedd" strokeWidth="9" strokeLinecap="round" />
            <path d={t.leaf} fill={LEAF[i]} />
            <path d={t.lit} fill="#3f9272" opacity=".2" />
            <path d={t.drifts} fill="#fdeeec" />
            <path d={t.wire} fill="none" stroke="#c79a4a" strokeWidth="1.4" opacity=".7" />
          </g>
        ))}
        {shape.bulbs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r="3.6" fill={BULBS[b.color]} opacity=".75" />
        ))}
      </svg>
      {[0, 1, 2].map((group) => (
        <svg key={group} viewBox={box} className="glow">
          {shape.bulbs.map((b, i) =>
            i % 3 === group ? (
              <g key={i}>
                <circle cx={b.x} cy={b.y} r="21" fill={`url(#bulb-${b.color})`} />
                <circle cx={b.x} cy={b.y} r="4" fill="#fffaf0" />
              </g>
            ) : null,
          )}
        </svg>
      ))}
      <svg viewBox="-100 -100 200 200" className="star">
        <circle r="96" fill="url(#bulb-0)" />
        <path d="M0 -40L10 -13L38 -12L16 6L24 33L0 17L-24 33L-16 6L-38 -12L-10 -13Z" fill="#ffd257" />
        <path d="M0 -40L10 -13L38 -12L16 6L24 33L0 17Z" fill="#ffe9a6" />
      </svg>
    </div>
  );
}

/** Cảnh Noel sau trang bìa: trời đỏ lúc chạng vạng, rừng thông nhiều lớp, hai cây thông giăng đèn và tuyết. */
export const CoverScene = memo(function CoverScene() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scene.current!;
    const slide = el.parentElement!;
    // Sang trang khác thì đèn ngừng nháy, dành sức cho ảnh và video.
    const watch = new IntersectionObserver(([e]) => el.classList.toggle('resting', !e.isIntersecting));
    watch.observe(el);
    // Di chuột: chỉ ghi hai biến, phần chuyển động mượt do CSS transition lo.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      el.style.setProperty('--px', (0.5 - e.clientX / innerWidth).toFixed(3));
      el.style.setProperty('--py', (0.5 - e.clientY / innerHeight).toFixed(3));
    };
    slide.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      watch.disconnect();
      slide.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className="scene" ref={scene} aria-hidden="true">
      <svg width="0" height="0" className="defs">
        <defs>
          {BULBS.map((c, i) => (
            <radialGradient key={c} id={`bulb-${i}`}>
              <stop offset="0" stopColor={c} stopOpacity=".85" />
              <stop offset=".35" stopColor={c} stopOpacity=".28" />
              <stop offset="1" stopColor={c} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
      </svg>
      <div className="layer far">
        <svg viewBox="0 0 1600 390" preserveAspectRatio="xMidYMax slice">
          <path d={FAR} fill="#8f2338" />
        </svg>
      </div>
      <div className="layer mid">
        <svg viewBox="0 0 1600 390" preserveAspectRatio="xMidYMax slice">
          <path d={MID} fill="#4d1429" />
        </svg>
      </div>
      <PineTree shape={SMALL} className="right" />
      <PineTree shape={BIG} className="left" />
      <div className="layer ground">
        <svg viewBox="0 0 1600 200" preserveAspectRatio="none">
          <path d="M0 70C260 10 520 30 800 74S1330 96 1600 34V200H0Z" fill="#e9b9bd" />
          <path d="M0 96C300 40 560 84 860 112S1380 104 1600 76V200H0Z" fill="#fbe9e6" />
        </svg>
      </div>
      <PetsPlaying />
      <Couple />
      <PetsRunning />
    </div>
  );
});
