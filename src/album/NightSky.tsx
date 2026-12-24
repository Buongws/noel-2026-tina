import { memo } from 'react';

const GOLD = '#ffd257';

/** Sao bốn cánh, xếp đều theo tỉ lệ vàng để không chụm lại một chỗ. */
const STARS = Array.from({ length: 34 }, (_, i) => ({ x: (i * 618.034) % 1000, y: 14 + ((i * 381.966) % 430), r: 3 + ((i * 7) % 5) * 1.3 }));
const stars = (group: number) =>
  STARS.filter((_, i) => i % 3 === group)
    .map(({ x, y, r }) => `M${x.toFixed(1)} ${(y - r).toFixed(1)}q${r * 0.18} ${r * 0.82} ${r} ${r}q${-r * 0.82} ${r * 0.18} ${-r} ${r}q${-r * 0.18} ${-r * 0.82} ${-r} ${-r}q${r * 0.82} ${-r * 0.18} ${r} ${-r}Z`)
    .join('');

const DEER: [number, number][] = [[205, 10], [303, 5], [401, 0]];
const GALLOP = {
  out: 'M58 90L84 98M50 92L74 108M26 90L2 98M34 92L10 108',
  in: 'M58 90L46 109M50 92L60 111M26 90L38 109M34 92L24 111',
};

function Deer({ x, y, lead }: { x: number; y: number; lead: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="13" cy="74" r="6" fill="#fff3e2" />
      <ellipse cx="41" cy="82" rx="28" ry="15" fill="#c08350" />
      <path d="M22 91Q41 101 60 91Q41 95 22 91Z" fill="#f2dcbd" />
      <path d="M59 78L73 54" stroke="#c08350" strokeWidth="16" strokeLinecap="round" />
      <path d="M76 38Q72 22 61 17M72 27L60 31M83 37Q86 20 97 14M86 26L98 27" fill="none" stroke="#ecd0a0" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="66" cy="43" rx="8" ry="4.500" transform="rotate(20 66 43)" fill="#a96f40" />
      <ellipse cx="81" cy="48" rx="16" ry="13" fill="#c98d5a" />
      <ellipse cx="91" cy="53" rx="9.500" ry="7.500" fill="#f2dcbd" />
      <circle cx="83" cy="45" r="3" fill="#2c1e22" />
      <circle cx="84" cy="44" r="1.100" fill="#fff" />
      {lead && <circle cx="99" cy="50" r="12" fill="#ff5a52" opacity=".35" />}
      <circle cx="99" cy="50" r={lead ? 6 : 4} fill={lead ? '#ff4a45' : '#4a2f22'} />
      <path d="M58 62L75 71" stroke="#d4323f" strokeWidth="6.500" strokeLinecap="round" />
      <circle cx="72" cy="75" r="4.500" fill={GOLD} />
    </g>
  );
}

function Santa() {
  return (
    <>
      <path d="M18 44Q44 20 72 44L74 84H22Z" fill="#c08a55" />
      <path d="M26 24H46V42H26Z" fill="#48b98f" />
      <path d="M48 18L66 24L60 42L43 37Z" fill={GOLD} />
      <path d="M36 24V42M57 21L51 39" stroke="#fff" strokeWidth="4" />
      <path d="M18 44Q44 34 72 44" fill="none" stroke="#96683a" strokeWidth="5" strokeLinecap="round" />
      <path d="M70 90Q68 52 94 52Q118 52 118 90Z" fill="#ee4b55" />
      <path d="M95 60V90" stroke="#fff" strokeWidth="7" />
      <circle cx="95" cy="38" r="18" fill="#ffd9bf" />
      <path d="M76 36Q76 66 95 66Q114 66 114 36Q105 46 95 43Q85 46 76 36Z" fill="#fff" />
      <circle cx="89" cy="36" r="2.500" fill="#2c1e22" />
      <circle cx="102" cy="36" r="2.500" fill="#2c1e22" />
      <circle cx="96" cy="41" r="4" fill="#ff9e8c" />
      <path d="M91 50Q96 55 101 50" fill="none" stroke="#c4434f" strokeWidth="2.600" strokeLinecap="round" />
      <path d="M76 28Q80 2 104 4Q90 -2 74 6Q62 14 60 26Q70 16 76 28ZM76 28Q82 2 100 8Q112 16 113 28Z" fill="#ee4b55" />
      <circle cx="60" cy="27" r="6" fill="#fff" />
      <path d="M77 28Q95 20 113 28" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M14 62C16 98 34 114 60 114H130C152 114 162 98 160 78C150 78 148 88 138 90C114 94 104 88 98 78H48C34 78 28 70 26 60Z" fill="#b51f31" />
      <path d="M20 60C24 72 32 80 48 80H97C104 90 116 95 138 91C148 89 150 79 160 78" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <path d="M62 114V128M124 114V128M34 128H152Q174 128 171 108" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <path d="M112 68L132 64" stroke="#f5626b" strokeWidth="13" strokeLinecap="round" />
      <circle cx="138" cy="63" r="7" fill="#2f8f6b" />
      <path d="M126 58L130 70" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 80" className={`cloud ${className}`}>
      <path d="M30 74C6 74 4 46 28 44C28 20 62 12 76 30C90 4 134 8 138 36C160 26 184 40 174 58C186 62 182 74 170 74Z" />
    </svg>
  );
}

/** Trời đêm trang cuối: trăng, sao nhấp nháy, mây trôi và xe tuần lộc bay ngang. */
export const NightSky = memo(function NightSky() {
  return (
    <div className="sky" aria-hidden="true">
      {[0, 1, 2].map((group) => (
        <svg key={group} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMin slice" className="stars-layer">
          <path d={stars(group)} fill={group === 1 ? '#ffe9a6' : '#fff'} />
        </svg>
      ))}
      <svg viewBox="-100 -100 200 200" className="moon">
        <defs>
          <radialGradient id="moon-glow">
            <stop offset=".4" stopColor="#ffeeb8" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffeeb8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r="100" fill="url(#moon-glow)" />
        <circle r="50" fill="#fff1c4" />
        <path d="M18 -46.600A50 50 0 1 1 -40 30A56 56 0 0 0 18 -46.600Z" fill="#f6dc98" opacity=".7" />
        <circle cx="-18" cy="-14" r="8" fill="#f1d48c" opacity=".75" />
        <circle cx="10" cy="14" r="11" fill="#eccb7e" opacity=".75" />
        <circle cx="-14" cy="22" r="5" fill="#f1d48c" opacity=".75" />
      </svg>
      <Cloud className="one" />
      <Cloud className="two" />
      <div className="flight">
        <div className="sleigh">
          <svg viewBox="-90 0 600 150">
            <path d="M8 96h.1M-14 84h.1M-22 108h.1M-44 96h.1M-62 112h.1M-78 98h.1" stroke={GOLD} strokeWidth="7" strokeLinecap="round" opacity=".7" />
            <path d="M-2 112h.1M-32 78h.1M-52 86h.1M-40 116h.1M-70 84h.1" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
            <path d="M138 63Q190 96 272 76Q330 88 370 71Q424 84 468 66" fill="none" stroke={GOLD} strokeWidth="3" />
            <Santa />
          </svg>
          {(['out', 'in'] as const).map((pose) => (
            <svg key={pose} viewBox="-90 0 600 150" className="gallop">
              {DEER.map(([x, y]) => (
                <path key={x} d={GALLOP[pose]} transform={`translate(${x} ${y})`} fill="none" stroke="#a96f40" strokeWidth="7.500" strokeLinecap="round" />
              ))}
            </svg>
          ))}
          <svg viewBox="-90 0 600 150">
            {DEER.map(([x, y], i) => (
              <Deer key={x} x={x} y={y} lead={i === DEER.length - 1} />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
});
