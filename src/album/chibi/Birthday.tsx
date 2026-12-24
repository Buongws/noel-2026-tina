import { Chibi } from './Chibi';
import { POLO, PoloBody } from './clothes';
import { HER, HIM, HerFace, HerHairBack, HerLocks, HerSmile, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Hotpot } from './props';

const BLOUSE = { cloth: '#eaf0f9', sleeve: '#d3dff0', stripe: '#8da5cd' };
// Bạn nữ ngồi bên trái, tựa đầu vào bạn nam.
const HER_AT = 'translate(-12 6) rotate(7 128 190)';
const HIM_AT = 'translate(-4 6) rotate(-2 272 190)';
const STRIPES = Array.from({ length: 9 }, (_, i) => `M${84 + i * 8} 206L${64 + i * 13} 298`).join('');

function Her({ rim }: Pass) {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M78 208Q116 186 154 208C164 234 172 268 174 300H60C60 268 66 234 78 208Z" fill={BLOUSE.cloth} />
      {!rim && <path d={STRIPES} stroke={BLOUSE.stripe} strokeWidth="2.6" />}
      <path d="M92 194L74 216L104 230L116 208L128 230L158 216L140 194Q116 210 92 194Z" fill="#fff" />
      <path d="M74 216L104 230L116 208L128 230L158 216" fill="none" stroke="#c3cfe0" strokeWidth="2.4" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerSmile />
        </HerFace>
      </g>
    </>
  );
}

function Him({ rim }: Pass) {
  return (
    <>
      <PoloBody />
      <Limb rim={rim} d="M232 216L218 244" w={32} color={POLO.sleeve} />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
        <path d="M250 40L286 -14L306 34Q278 50 250 40Z" fill="#ffd257" />
        <path d="M265 17L300 20L304 30L257 29Z" fill="#ff6f6a" />
        <path d="M250 40Q278 50 306 34" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <circle cx="286" cy="-14" r="8" fill="#fff" />
      </g>
    </>
  );
}

function Bowl({ x, soup }: { x: number; soup: string }) {
  return (
    <>
      <path d={`M${x - 20} 284Q${x - 16} 300 ${x} 300Q${x + 16} 300 ${x + 20} 284Z`} fill="#dfe3e8" />
      <ellipse cx={x} cy="284" rx="20" ry="6" fill="#fff" />
      <ellipse cx={x} cy="284" rx="15" ry="4" fill={soup} />
    </>
  );
}

/** Nồi lẩu hai ngăn, chén nước chấm và bánh sinh nhật. */
function Table() {
  return (
    <>
      <rect x="26" y="290" width="332" height="32" rx="12" fill="#a08c80" />
      <rect x="26" y="286" width="332" height="16" rx="8" fill="#e6dacb" />
      <Hotpot />
      <path d="M234 268H296V292Q265 300 234 292Z" fill="#ffc3cf" />
      <path d="M234 268Q234 260 265 260Q296 260 296 268V276q-5 8 -10 0t-10 0t-11 0t-10 0t-10 0t-11 0Z" fill="#fff" />
      <path d="M251 262V246M265 260V243M279 262V246" stroke="#ff7f8a" strokeWidth="5" strokeLinecap="round" />
      <path d="M251 230Q257 239 251 243Q245 239 251 230ZM265 227Q271 236 265 240Q259 236 265 227ZM279 230Q285 239 279 243Q273 239 279 230Z" fill="#ffb02e" />
      <Bowl x={328} soup="#b8552c" />
      <Bowl x={49} soup="#8fbf5a" />
    </>
  );
}

/** Tay em khoác tay anh, tay anh giơ ngón cái. */
function Arms({ rim }: Pass) {
  return (
    <>
      <Limb rim={rim} d="M152 224Q168 252 192 248" w={26} color={BLOUSE.sleeve} />
      <Skin d="M206 247L216 244" w={16} of={HER} />
      <Limb rim={rim} d="M306 216L324 240" w={33} color={POLO.sleeve} />
      <Skin d="M330 254Q318 264 312 236" w={18} of={HIM} />
      <path d="M306 252L323 249" stroke="#c9ced6" strokeWidth="8" />
      <Skin d="M306 226L304 204" w={9} of={HIM} />
      <Skin d="M303 228L314 226" w={21} of={HIM} />
      <path d="M296 224H304M296 231H304" stroke={HIM.shade} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Him rim={rim} />
      <Her rim={rim} />
      <Arms rim={rim} />
      <Table />
    </>
  );
}

/** Tháng 4: sinh nhật anh, hai bạn ăn lẩu. */
export function Birthday() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} steam="M112 256q-9 -12 0 -23t0 -23M160 256q9 -12 0 -23t0 -23" />;
}
