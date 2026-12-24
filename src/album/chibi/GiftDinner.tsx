import { Chibi } from './Chibi';
import { HER, HIM, HerFace, HerHairBack, HerLocks, HerSmile, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Panel } from './props';

const HIM_AT = 'translate(-160 16) rotate(-3 272 190)';
const HER_AT = 'translate(134 16) rotate(-4 128 190)';
const POLO = { body: '#efe6d2', sleeve: '#e2d6bc', line: '#c9b994' };
const BLOUSE = { cloth: '#fffdf8', sleeve: '#f3ece1', fold: '#d8ccbb' };

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <>
      <path d={`M${x} 30V${y - 14}`} stroke="#6d4a34" strokeWidth="2.600" />
      <ellipse cx={x} cy={y} rx="14" ry="16" fill="#ffd36b" />
      <path d={`M${x - 8} ${y - 15}H${x + 8}M${x - 8} ${y + 15}H${x + 8}`} stroke="#9c5a2c" strokeWidth="4" strokeLinecap="round" />
      <path d={`M${x} ${y - 14}V${y + 14}M${x - 7} ${y - 12}Q${x - 12} ${y} ${x - 7} ${y + 12}M${x + 7} ${y - 12}Q${x + 12} ${y} ${x + 7} ${y + 12}`} fill="none" stroke="#f0a93c" strokeWidth="2" />
    </>
  );
}

/** Núi đá Ninh Bình và đèn lồng. */
function NinhBinh() {
  return (
    <>
      <Panel fill="#ffcf96" y={28} />
      <path d="M22 210V150Q34 116 50 142Q62 92 86 128Q104 84 128 130Q146 110 158 150Q176 96 200 134Q218 90 242 138Q262 104 284 136Q304 84 328 128Q346 108 362 148V210Z" fill="#7f9b7c" />
      <path d="M22 206H362V326H22Z" fill="#4f8a86" />
      <path d="M34 226H60M330 222H352M180 218H204" stroke="#bfe0d4" strokeWidth="3.500" strokeLinecap="round" />
      <Lantern x={44} y={76} />
      <Lantern x={190} y={62} />
      <Lantern x={340} y={78} />
    </>
  );
}

function Him() {
  return (
    <>
      <path d="M72 218Q112 196 152 218C164 246 168 292 168 326H56C56 292 60 246 72 218Z" fill={POLO.body} />
      <path d="M94 200H130L112 230Z" fill={HIM.shade} />
      <path d="M88 200L112 232L97 243L76 213ZM136 200L112 232L127 243L148 213Z" fill="#fbf5e6" stroke={POLO.line} strokeWidth="2" />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
      </g>
    </>
  );
}

function Her() {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M224 218Q262 196 300 218C312 246 316 292 318 326H206C208 292 212 246 224 218Z" fill={BLOUSE.cloth} />
      <path d="M240 208Q262 198 284 208L262 248Z" fill={HER.skin} />
      <path d="M238 208L262 250L286 208" fill="none" stroke={BLOUSE.fold} strokeWidth="3" strokeLinejoin="round" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerSmile />
        </HerFace>
      </g>
    </>
  );
}

/** Túi quà xanh thắt nơ của anh, tấm thiệp mèo của em. */
function Gifts({ rim }: Pass) {
  return (
    <>
      <Limb rim={rim} d="M72 236Q46 288 70 290" w={26} color={POLO.sleeve} />
      <Limb rim={rim} d="M150 236Q176 286 156 290" w={26} color={POLO.sleeve} />
      <path d="M80 256H146V314H80Z" fill="#26408f" />
      <path d="M146 256L154 262V308L146 314Z" fill="#1b2f6e" />
      <path d="M113 256V314" stroke="#4668c8" strokeWidth="7" />
      <path d="M113 268C96 252 92 272 113 270C134 272 130 252 113 268ZM112 270L104 290M114 270L123 289" fill="#4668c8" stroke={rim ? undefined : '#4668c8'} strokeWidth={rim ? undefined : 4} strokeLinecap="round" />
      <Skin d="M78 294L84 276M78 298L90 286" w={8} of={HIM} />
      <Skin d="M154 294L146 276M154 298L140 286" w={8} of={HIM} />
      <Limb rim={rim} d="M226 236Q196 284 216 296" w={24} color={BLOUSE.sleeve} />
      <Limb rim={rim} d="M300 236Q330 284 310 296" w={24} color={BLOUSE.sleeve} />
      <rect x="226" y="254" width="74" height="50" rx="5" fill="#ffe08a" />
      <rect x="231" y="259" width="64" height="40" rx="3" fill="none" stroke="#f39ab0" strokeWidth="2.600" />
      <path d="M242 294C240 280 246 276 254 276C262 276 268 282 266 294ZM243 272L245 262L251 267H257L263 262L265 272Q265 281 254 281Q243 281 243 272Z" fill="#fff" stroke={rim ? undefined : '#e6c9b0'} strokeWidth={rim ? undefined : 1.5} />
      <path d="M250 272h.1M258 272h.1" stroke="#2c1e22" strokeWidth="3" strokeLinecap="round" />
      <path d="M280 290C268 281 272 271 280 277C288 271 292 281 280 290Z" fill="#ef4e5e" />
      <Skin d="M222 292L230 274M222 297L235 286" w={7} of={HER} />
      <Skin d="M304 292L296 274M304 297L291 286" w={7} of={HER} />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <NinhBinh />
      <Him />
      <Her />
      <Gifts rim={rim} />
    </>
  );
}

/** Tháng 11: đi Ninh Bình, hai bạn khoe quà. */
export function GiftDinner() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} />;
}
