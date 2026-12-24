import { Chibi } from './Chibi';
import { HER, HerFace, HerHairBack, HerLips, HerLocks, Skin } from './faces';

const HER_AT = 'translate(18 16) rotate(-3 128 190)';
const DRESS = { cloth: '#fdf3e6', shade: '#ecd9c6', rose: '#f39ab0', leaf: '#93b27a' };
const ROSES: [number, number][] = [[128, 262], [160, 256], [142, 290], [174, 292], [118, 308], [158, 314]];

/** Hoa giấy to trên tường. */
function WallFlower({ x, y, s, color, eye }: { x: number; y: number; s: number; color: string; eye: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cy="-19" rx="16" ry="18" transform={`rotate(${r + 10})`} fill={color} />
      ))}
      <circle r="13" fill="#fff3d6" />
      <circle r="6" fill={eye} />
    </g>
  );
}

function Hat() {
  return (
    <g transform="rotate(-24 134 80)">
      <path d="M134 20Q112 30 108 62M134 20Q124 40 122 58" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M108 80L134 18L160 80Q134 90 108 80Z" fill="#fffdf8" />
      <path d="M116 60Q134 68 152 60L156 70Q134 78 112 70Z" fill="#a9c8d8" />
      <circle cx="126" cy="67" r="4" fill={DRESS.rose} />
      <circle cx="141" cy="67" r="4" fill={DRESS.rose} />
      <path d="M104 82q5 9 10 1t10 3t10 0t10 0t10 -3t10 -2" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    </g>
  );
}

function Her() {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M112 222Q146 200 180 222C192 250 200 290 204 326H88C92 290 100 250 112 222Z" fill={DRESS.cloth} />
      <path d="M116 216Q146 200 176 216L174 238Q146 250 118 238Z" fill={HER.skin} />
      <path d="M118 238q5 8 10 3t10 3t10 1t10 -1t10 -3t8 -3" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M130 214Q146 240 162 214" fill="none" stroke="#cfd5dc" strokeWidth="2" />
      <circle cx="146" cy="229" r="3.4" fill="#e6ebf0" />
      <path d="M104 296L98 326M192 296L196 326M146 300V326" stroke={DRESS.shade} strokeWidth="3" strokeLinecap="round" />
      {ROSES.map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="5.500" fill={DRESS.rose} />
          <circle cx={x} cy={y} r="2" fill="#fff" />
          <path d={`M${x + 6} ${y + 4}l5 3`} stroke={DRESS.leaf} strokeWidth="3.500" strokeLinecap="round" />
        </g>
      ))}
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerLips />
        </HerFace>
      </g>
      <Hat />
    </>
  );
}

/** Bánh kem hồng có dưa hấu, trên mặt là gấu nâu và thỏ trắng. */
function Cake() {
  return (
    <>
      <path d="M212 298H356L350 309H218Z" fill="#fffdf8" />
      <path d="M234 236H334V292Q284 304 234 292Z" fill="#ffc6da" />
      <path d="M318 236H334V292Q328 295 318 297Z" fill="#f7adc8" />
      <path d="M254 226C246 208 250 200 258 200C266 200 270 208 264 226ZM250 199A4 4 0 1 1 256 196M262 196A4 4 0 1 1 268 199" fill="#b97a50" />
      <circle cx="259" cy="201" r="9.500" fill="#c98a5e" />
      <path d="M302 226C294 208 298 202 306 202C314 202 318 208 312 226ZM301 196V184M311 196V184" fill="#fff" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="306" cy="202" r="9.500" fill="#fff" />
      <path d="M256 201h.1M262 201h.1M303 202h.1M309 202h.1" stroke="#2c1e22" strokeWidth="3" strokeLinecap="round" />
      <path d="M272 214H294V230H272Z" fill="#fff" />
      <path d="M272 214H294V219q-4 5 -7.300 0t-7.300 0t-7.400 0Z" fill="#ff7f9e" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={238 + i * 13.2} cy={i % 7 ? 236 : 234} r="8.500" fill="#fff" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={238 + i * 13.2} cy={i % 7 ? 296 : 293} r="7.500" fill="#fff" />
      ))}
      <path d="M244 230h.1M268 236h.1M297 234h.1M326 231h.1" stroke="#ef4e5e" strokeWidth="5" strokeLinecap="round" />
      <path d="M256 238h.1M283 237h.1M312 238h.1" stroke="#5aa9d8" strokeWidth="5" strokeLinecap="round" />
      {[[256, 262, 12], [306, 268, -18]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-15 -5A15 15 0 0 0 15 -5Z" fill="#6fae52" />
          <path d="M-11.500 -5A11.500 11.500 0 0 0 11.500 -5Z" fill="#d8394a" />
          <path d="M-5 -1v1M0 1v1M5 -1v1" stroke="#3a1a1e" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}

function Puff({ x, turn }: { x: number; turn: number }) {
  return (
    <g transform={`translate(${x} 238) rotate(${turn})`}>
      <ellipse rx="20" ry="18" fill={DRESS.cloth} />
      <path d="M-14 13q4.500 6 9 1t9 0t9 -2" fill="none" stroke={DRESS.shade} strokeWidth="3.500" strokeLinecap="round" />
      <circle cx="-2" cy="-3" r="4.500" fill={DRESS.rose} />
    </g>
  );
}

function Scene() {
  return (
    <>
      <WallFlower x={56} y={84} s={0.9} color="#f7b6c8" eye="#7fc0d6" />
      <WallFlower x={304} y={66} s={1.15} color="#ff8fab" eye="#ffd257" />
      <WallFlower x={256} y={34} s={0.6} color="#ffd0dc" eye="#ff8fab" />
      <Her />
      <Skin d="M196 254Q204 300 238 314" w={18} of={HER} />
      <Cake />
      <Skin d="M100 256Q66 312 98 250" w={18} of={HER} />
      <path d="M78 268L94 276" stroke="#cfd5dc" strokeWidth="4" strokeLinecap="round" />
      <Puff x={104} turn={12} />
      <Puff x={190} turn={-12} />
      <Skin d="M90 228L86 198" w={8.5} of={HER} />
      <Skin d="M96 242L108 234" w={21} of={HER} />
      <path d="M100 228V238M107 226V236M114 226V234" stroke={HER.shade} strokeWidth="2.600" strokeLinecap="round" />
      <path d="M82 195Q85 187 91 194" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

/** Tháng 5: sinh nhật em, một tay nâng bánh, một tay quệt kem. */
export function Princess() {
  return <Chibi Scene={Scene} her={HER_AT} />;
}
