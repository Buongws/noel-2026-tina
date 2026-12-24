import { Chibi } from './Chibi';
import { CREAM, HIM, HimCurls, HimFace, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { DateHeart, Hotpot } from './props';

const HIM_AT = 'translate(-114 24) rotate(-3 272 190)';
const TEE = { body: '#f3f5f7', sleeve: '#dfe5ea', trim: '#48c9a0' };

/** Dây vợt dừng đúng mép khung. */
const STRINGS = [
  ...Array.from({ length: 7 }, (_, i) => {
    const x = (i - 3) * 9.5;
    const y = 47 * Math.sqrt(1 - (x / 36) ** 2);
    return `M${x} ${(-146 - y).toFixed(1)}V${(-146 + y).toFixed(1)}`;
  }),
  ...Array.from({ length: 9 }, (_, i) => {
    const y = (i - 4) * 9.5;
    const x = 36 * Math.sqrt(1 - (y / 47) ** 2);
    return `M${(-x).toFixed(1)} ${-146 + y}H${x.toFixed(1)}`;
  }),
].join('');

/** Cây vợt khung xanh ngọc, trắng, đen, dây hồng. Gốc toạ độ ở chỗ tay cầm. */
function Racket({ rim }: Pass) {
  const line = (color: string, width: number) => ({ fill: 'none', stroke: rim ? CREAM : color, strokeWidth: rim ? width + 11 : width, strokeLinecap: 'round' as const });
  return (
    <g transform="translate(236 256) rotate(27)">
      <ellipse cy="-146" rx="38" ry="49" fill="#fff" fillOpacity={rim ? 1 : 0.16} />
      <path d={STRINGS} {...line('#ff9fb0', 1.6)} />
      <path d="M0 -97V-26" {...line('#1f3a4d', 5)} />
      <path d="M0 -60V-40" {...line('#35b6c4', 5)} />
      <path d="M0 -97A38 49 0 0 1 -30 -176" {...line('#48c9a0', 7)} />
      <path d="M-30 -176A38 49 0 0 1 4 -194.700" {...line('#22262e', 7)} />
      <path d="M4 -194.700A38 49 0 0 1 37 -136" {...line('#fbf8ef', 7)} />
      <path d="M37 -136A38 49 0 0 1 0 -97" {...line('#1f3a4d', 7)} />
      <path d="M0 -24V18" {...line('#2a2e37', 11)} />
      <path d="M-4 -14L4 -18M-4 -4L4 -8M-4 6L4 2M-4 16L4 12" {...line('#59606d', 2)} />
    </g>
  );
}

function Shuttle() {
  return (
    <g transform="translate(330 262) rotate(-28)">
      <path d="M-8 0L-17 -32Q0 -40 17 -32L8 0Z" fill="#fff" />
      <path d="M-4 -2L-8 -34M4 -2L8 -34M0 -2V-36M-13 -18Q0 -24 13 -18" fill="none" stroke="#c4ced8" strokeWidth="2.200" />
      <path d="M-9 0H9V4A9 9 0 0 1 -9 4Z" fill="#48c9a0" />
    </g>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <DateHeart x={56} y={70} day="1/6" />
      <path d="M118 226Q158 204 198 226C210 256 214 292 214 326H102C102 292 106 256 118 226Z" fill={TEE.body} />
      <path d="M138 212H178V222Q158 238 138 222Z" fill={HIM.shade} />
      <path d="M136 220Q158 244 180 220" fill="none" stroke={TEE.trim} strokeWidth="6" strokeLinecap="round" />
      <path d="M104 296H213" stroke={TEE.trim} strokeWidth="9" />
      <g transform={HIM_AT}>
        <HimFace />
        <HimCurls />
      </g>
      <Racket rim={rim} />
      <Shuttle />
      <Skin d="M206 256Q216 274 230 262" w={19} of={HIM} />
      <Limb rim={rim} d="M194 236L206 252" w={33} color={TEE.sleeve} />
      <Skin d="M230 264L238 252" w={20} of={HIM} />
      <path d="M232 250L244 255M229 258L241 263" stroke={HIM.shade} strokeWidth="2.400" strokeLinecap="round" />
      <g transform="translate(-26 76) scale(.8)">
        <Hotpot />
      </g>
      <path d="M96 258L68 288M102 262L76 290" stroke={rim ? CREAM : '#c98d56'} strokeWidth={rim ? 14 : 4} strokeLinecap="round" />
      <Skin d="M110 260Q98 274 104 262" w={18} of={HIM} />
      <Limb rim={rim} d="M122 236L112 250" w={33} color={TEE.sleeve} />
      <Skin d="M104 264L98 260" w={18} of={HIM} />
    </>
  );
}

/** Tháng 6: anh cầm cây vợt, bên nồi lẩu ngày 1/6. */
export function Badminton() {
  return <Chibi Scene={Scene} him={HIM_AT} steam="M66 276q-8 -10 0 -19t0 -19M104 276q8 -10 0 -19t0 -19" />;
}
