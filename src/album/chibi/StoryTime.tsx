import { Chibi } from './Chibi';
import { PoloBody } from './clothes';
import { HEART, HER, HIM, HerFace, HerHairBack, HerLocks, HerSmile, HimCurls, HimFace, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Panel } from './props';

const HER_AT = 'translate(-8 20) rotate(5 128 190)';
const HIM_AT = 'translate(-4 14) rotate(-4 272 190)';
const POLO = { body: '#8e6255', sleeve: '#7a5045', collar: '#a87a6b' };
const DRESS = { cloth: '#fffdfb', sleeve: '#f4e9ee', fold: '#e3d0d8' };

/** Khung story: vạch tiến độ, ảnh đại diện và tim bay. */
function Frame() {
  return (
    <>
      <Panel fill="#ff9fb8" y={18} />
      <path d="M22 214Q110 176 200 216T362 206V326H22Z" fill="#ff86a6" />
      <path d="M62 34H112M126 34H176M190 34H240" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M254 34H310" stroke="#fff" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
      <circle cx="54" cy="58" r="11" fill="#ffd257" stroke="#fff" strokeWidth="3" />
      <path d="M74 58H112" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {[[342, 96, 0.9], [346, 146, 0.6], [36, 120, 0.7], [186, 62, 0.7]].map(([x, y, s]) => (
        <path key={x} d={HEART} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" />
      ))}
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Frame />
      <g transform="translate(0 12)">
        <path d="M212 292H324L325 314H211Z" fill="#2a2831" />
        <PoloBody body={POLO.body} collar={POLO.collar} />
      </g>
      <g transform={HIM_AT}>
        <HimFace />
        <HimCurls />
      </g>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M82 226Q120 202 158 226C168 256 174 290 178 326H62C66 290 72 256 82 226Z" fill={DRESS.cloth} />
      <path d="M102 208H138V222Q120 232 102 222Z" fill={DRESS.cloth} stroke={DRESS.fold} strokeWidth="2.400" />
      <path d="M92 288L86 326M120 280V326M148 288L154 326" stroke={DRESS.fold} strokeWidth="2.800" strokeLinecap="round" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerSmile />
        </HerFace>
      </g>
      <Limb rim={rim} d="M84 240Q62 284 88 300" w={25} color={DRESS.sleeve} />
      <Limb rim={rim} d="M154 240Q160 278 176 270" w={25} color={DRESS.sleeve} />
      <Limb rim={rim} d="M308 234L324 264" w={32} color={POLO.sleeve} />
      <Skin d="M328 276L322 304" w={18} of={HIM} />
      <Skin d="M216 272L208 264" w={18} of={HIM} />
      <Limb rim={rim} d="M234 236L222 262" w={32} color={POLO.sleeve} />
      <Skin d="M180 268C168 250 178 238 192 250" w={9} of={HER} />
      <Skin d="M206 268C216 250 206 238 193 250" w={9} of={HIM} />
      <Skin d="M180 270L191 280" w={9} of={HER} />
      <Skin d="M206 270L194 280" w={9} of={HIM} />
      <path d={HEART} transform="translate(193 264) scale(.78)" fill="#f0464f" />
    </>
  );
}

/** Trang Story: hai bạn chụp story, tay ghép thành trái tim. */
export function StoryTime() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} />;
}
