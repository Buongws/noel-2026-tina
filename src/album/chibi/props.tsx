import { Skin } from './faces';
import type { HER } from './faces';

/** Trái tim ghi ngày. */
export function DateHeart({ x, y, day }: { x: number; y: number; day: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-8)`}>
      <path d="M0 27C-48 -6 -30 -42 0 -18C30 -42 48 -6 0 27Z" fill="#f0464f" />
      <text y="3" textAnchor="middle" fontSize={day.length > 4 ? 17 : 22} fontWeight="800" fill="#fff" stroke="none" style={{ fontFamily: 'var(--display)' }}>
        {day}
      </text>
    </g>
  );
}

/** Nồi lẩu hai ngăn, tâm miệng nồi ở (138, 272). */
export function Hotpot() {
  return (
    <>
      <path d="M72 272L82 304Q138 316 194 304L204 272Z" fill="#8f97a1" />
      <ellipse cx="138" cy="272" rx="67" ry="15" fill="#d3d8de" />
      <path d="M138 261.500A58 11 0 0 0 138 283.500Z" fill="#d8402f" />
      <path d="M138 261.500A58 11 0 0 1 138 283.500Z" fill="#f2c45c" />
      <path d="M138 260V285" stroke="#d3d8de" strokeWidth="4" />
      <path d="M96 272h9M112 268h7M118 277h8" stroke="#ff9c7a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="156" cy="269" r="4" fill="#fff4d8" />
      <circle cx="172" cy="274" r="4" fill="#fff4d8" />
      <circle cx="160" cy="278" r="3" fill="#6bab4a" />
    </>
  );
}

/** Khung cảnh bo góc phía sau hai bạn. `y`: mép trên. */
export function Panel({ fill, y = 62 }: { fill: string; y?: number }) {
  return <path d={`M22 ${y + 54}Q22 ${y} 76 ${y}H308Q362 ${y} 362 ${y + 54}V326H22Z`} fill={fill} />;
}

/** Bàn tay giơ hai ngón, tâm ở lòng bàn tay. */
export function VSign({ x, y, of, turn = 0 }: { x: number; y: number; of: typeof HER; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <Skin d="M-5 -6L-14 -34M4 -7L12 -35" w={8} of={of} />
      <Skin d="M-3 0L4 0" w={19} of={of} />
      <path d="M-5 0Q0 -4 5 1" fill="none" stroke={of.shade} strokeWidth="2.600" strokeLinecap="round" />
    </g>
  );
}

const ROSES: [number, number, string][] = [
  [-27, -50, '#ff8fb4'],
  [-11, -61, '#e8386f'],
  [8, -63, '#ff6f9c'],
  [26, -52, '#e8386f'],
  [-15, -43, '#e8386f'],
  [1, -47, '#ff8fb4'],
  [16, -42, '#d5265d'],
];

/** Bó hoa hồng gói giấy, gốc ở chỗ tay cầm. */
export function Bouquet({ x, y, s = 1, turn = 0 }: { x: number; y: number; s?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M-7 0L-42 -44Q0 -70 42 -44L7 0L17 24H-17Z" fill="#f7e3e4" />
      {ROSES.map(([cx, cy, color]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r="11.500" fill={color} />
          <path d={`M${cx - 5} ${cy + 1}a5 5 0 1 1 6 4`} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.200" strokeLinecap="round" />
        </g>
      ))}
      <path d="M-20 -58h.1M-2 -72h.1M18 -56h.1M-6 -52h.1M34 -44h.1M-34 -40h.1" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M-7 0L-42 -44Q-18 -30 4 -24L42 -44L7 0L17 24H-17Z" fill="#fbeeee" />
      <path d="M4 -24L0 0L8 24M-7 0H7" fill="none" stroke="#e3c4c8" strokeWidth="2.600" />
    </g>
  );
}
