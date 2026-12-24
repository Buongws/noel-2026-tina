import { Chibi } from './Chibi';
import { CoatHer, CoatHim, COAT, HER_AT, HIM_AT } from './clothes';
import { CREAM, HER, HIM, Limb } from './faces';
import type { Pass } from './faces';

/** Vỉ nướng: các thanh lưới dừng đúng mép elip. */
const GRID = Array.from({ length: 11 }, (_, i) => {
  const x = (i - 5) * 11.5;
  const y = 11 * Math.sqrt(1 - (x / 65) ** 2);
  return `M${188 + x} ${(268 - y).toFixed(1)}V${(268 + y).toFixed(1)}`;
}).join('');

function Meat({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x="-14" y="-6" width="28" height="13" rx="6" fill="#7c3327" />
      <rect x="-14" y="-8" width="28" height="11" rx="5.500" fill="#b4574a" />
      <path d="M-8 -4L-3 0M0 -5L5 -1" stroke="#7c3327" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Table() {
  return (
    <>
      <rect x="26" y="290" width="332" height="32" rx="12" fill="#8c4a2b" />
      <rect x="26" y="286" width="332" height="16" rx="8" fill="#c0713f" />
      <path d="M116 268L128 302Q188 314 248 302L260 268Z" fill="#9aa1aa" />
      <path d="M222 270L216 308Q236 306 248 302L260 268Z" fill="#7d848e" />
      <ellipse cx="188" cy="268" rx="74" ry="16" fill="#d5dade" />
      <ellipse cx="188" cy="268" rx="66" ry="12" fill="#2d2527" />
      <ellipse cx="188" cy="270" rx="46" ry="7" fill="#ff7436" opacity=".75" />
      <path d={`${GRID}M125 265H251M125 271H251`} fill="none" stroke="#b9bfc6" strokeWidth="1.500" />
      <Meat x={158} y={267} r={-8} />
      <Meat x={194} y={272} r={5} />
      <Meat x={224} y={265} r={-4} />
      <ellipse cx="308" cy="292" rx="38" ry="8" fill="#e6e9ec" />
      <path d="M280 288L286 272H304L300 290ZM304 290L309 271H328L325 289Z" fill="#e69a45" />
      <path d="M285 280H303M308 280H327" fill="none" stroke="#ffe394" strokeWidth="5" />
    </>
  );
}

/** Tay cầm kẹp gắp thịt, và tay đưa miếng cuốn rau. */
function Arms({ rim }: Pass) {
  return (
    <>
      <path d="M112 246L160 260M112 253L158 266" fill="none" stroke={rim ? CREAM : '#c3c9d0'} strokeWidth={rim ? 14 : 4} strokeLinecap="round" />
      <Limb rim={rim} d="M78 220Q58 262 100 252" w={27} color={COAT.himArm} />
      <Limb rim={rim} d="M114 249L118 250" w={19} color={HIM.skin} />
      <path d="M302 226C286 214 288 188 304 184C310 172 330 172 334 184C350 188 352 212 338 226C328 236 312 236 302 226Z" fill="#8fd05a" />
      <path d="M320 232L319 190M319 214L304 200M320 210L336 198" fill="none" stroke="#cdeea0" strokeWidth="3" strokeLinecap="round" />
      <Meat x={319} y={204} r={-10} />
      <Limb rim={rim} d="M298 222Q318 268 334 248" w={25} color={COAT.herArm} />
      <Limb rim={rim} d="M330 236L327 230" w={17} color={HER.skin} />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <CoatHim rim={rim} />
      <CoatHer rim={rim} />
      <Table />
      <Arms rim={rim} />
    </>
  );
}

/** Tháng 1: hai bạn áo khoác đen ngồi ăn đồ nướng. */
export function GrillDate() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} steam="M166 250q-9 -12 0 -23t0 -23M206 250q9 -12 0 -23t0 -23" />;
}
