import { Chibi } from './Chibi';
import { HER, HerFace, HerHairBack, HerLips, HerLocks, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Panel } from './props';

const HER_AT = 'translate(40 15) rotate(5 128 190)';
const KNIT = { cloth: '#fffdf9', trim: '#2b2730', skirt: '#f3e8d8', fold: '#dccbb4' };
const CANOPY: [number, number, number, string][] = [
  [196, 58, 26, '#d99a2b'],
  [232, 46, 30, '#e8b23a'],
  [276, 52, 34, '#c9a834'],
  [322, 62, 34, '#e08a2c'],
  [262, 84, 24, '#e8b23a'],
  [308, 96, 28, '#d99a2b'],
  [344, 104, 20, '#e8b23a'],
];
const LEAVES: [number, number, number][] = [[52, 112, 20], [84, 72, -30], [48, 176, 70], [288, 150, 10], [338, 176, -40], [300, 214, 50], [270, 296, 15], [40, 236, -15]];

/** Hồ chiều thu, cây lá vàng. */
function Lake() {
  return (
    <>
      <Panel fill="#ffe2ad" y={26} />
      <circle cx="66" cy="150" r="24" fill="#ff9d4d" />
      <path d="M22 176Q50 142 84 164Q112 140 142 166Q200 150 240 168Q300 150 362 170V210H22Z" fill="#a9a14a" />
      <path d="M22 206H362V326H22Z" fill="#7fae9e" />
      <path d="M50 222H86M34 246H66M70 270H98M44 300H84M272 226H300" stroke="#ffe9c4" strokeWidth="4" strokeLinecap="round" />
      <path d="M362 226Q290 250 262 326H362Z" fill="#c99a6a" />
      <path d="M322 250Q330 180 306 120M318 190Q334 160 340 120" fill="none" stroke="#6d4a34" strokeWidth="11" strokeLinecap="round" />
      {CANOPY.map(([x, y, r, color]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={color} />
      ))}
      {LEAVES.map(([x, y, r]) => (
        <path key={`${x}-${y}`} d="M-9 0Q0 -9 9 0Q0 9 -9 0Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#e0752a" />
      ))}
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Lake />
      <Skin d="M208 246L272 214L226 146" w={18} of={HER} />
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <Skin d="M118 262Q104 288 106 314" w={17} of={HER} />
      <path d="M98 298L115 301" stroke="#f3f5f7" strokeWidth="4.500" strokeLinecap="round" />
      <path d="M130 284H206Q218 306 222 326H116Q120 306 130 284Z" fill={KNIT.skirt} />
      <path d="M146 296L138 326M168 296V326M190 296L200 326" stroke={KNIT.fold} strokeWidth="3" strokeLinecap="round" />
      <path d="M132 228Q168 206 204 228C212 248 210 270 210 292Q168 302 126 292C126 270 124 248 132 228Z" fill={KNIT.cloth} />
      <path d="M140 220Q168 206 196 220Q190 244 168 246Q146 244 140 220Z" fill={HER.skin} />
      <path d="M139 221Q146 245 168 246Q190 245 197 221" fill="none" stroke={KNIT.trim} strokeWidth="5" strokeLinecap="round" />
      <Limb rim={rim} d="M136 238L122 258" w={29} color={KNIT.cloth} />
      <path d="M109 262L131 275" stroke={KNIT.trim} strokeWidth="5" strokeLinecap="round" />
      <Limb rim={rim} d="M202 238L222 238" w={27} color={KNIT.cloth} />
      <path d="M231 226L239 248" stroke={KNIT.trim} strokeWidth="5" strokeLinecap="round" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerLips />
        </HerFace>
      </g>
    </>
  );
}

/** Tháng 9: em bên hồ mùa thu. */
export function AutumnLake() {
  return <Chibi Scene={Scene} her={HER_AT} />;
}
