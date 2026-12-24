import { Chibi } from './Chibi';
import { HER, HIM, HerFace, HerHairBack, HerLips, HerLocks, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Bouquet, DateHeart, Panel, VSign } from './props';

const HIM_AT = 'translate(-160 20) rotate(3 272 190)';
const HER_AT = 'translate(134 20) rotate(-5 128 190)';
const SHIRT = { body: '#26356f', sleeve: '#33448a', line: '#5164ae' };
const DRESS = { cloth: '#23264d', lace: '#14152c', sheer: '#f7f5f1', fold: '#d9d4cc' };
const SPRIGS: [number, number][] = [[240, 254], [262, 250], [284, 256], [250, 276], [274, 280], [240, 300], [264, 306], [288, 302]];

/** Cổng thành Huế giữa vườn cây. */
function Hue() {
  return (
    <>
      <Panel fill="#cfe9d6" y={26} />
      <path d="M22 130Q40 104 64 120Q80 96 108 116Q130 100 150 120H240Q262 98 284 116Q308 98 326 120Q348 106 362 128V326H22Z" fill="#6da65c" />
      <path d="M124 82H256V200H124Z" fill="#b8432f" />
      <path d="M152 52H228V66H152Z" fill="#b8432f" />
      <path d="M134 54Q152 50 158 34H222Q228 50 246 54L240 60H140Z M104 86Q126 82 136 64H244Q254 82 276 86L268 93H112Z" fill="#eeb63c" />
      <path d="M156 34H224M134 64H246" stroke="#c98a1e" strokeWidth="4" strokeLinecap="round" />
      <path d="M176 200V122Q190 104 204 122V200Z" fill="#6e2318" />
      <path d="M38 150h.1M52 172h.1M34 196h.1M350 150h.1M340 176h.1M354 200h.1" stroke="#ff9dba" strokeWidth="9" strokeLinecap="round" />
    </>
  );
}

function Him({ rim }: Pass) {
  return (
    <>
      <path d="M72 222Q112 200 152 222C164 248 168 292 168 326H56C56 292 60 248 72 222Z" fill={SHIRT.body} />
      <path d="M94 204H130L112 236Z" fill={HIM.shade} />
      <path d="M97 214Q112 236 127 214" fill="none" stroke="#dfe3e8" strokeWidth="3.500" />
      <path d="M88 204L112 238L97 248L76 218ZM136 204L112 238L127 248L148 218Z" fill={SHIRT.sleeve} />
      <path d="M112 238V326" stroke={SHIRT.line} strokeWidth="2.400" />
      <path d="M112 256h.1M112 278h.1M112 300h.1" stroke="#aebbe8" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 220L68 326" stroke="#1b1b22" strokeWidth="14" />
      <path d="M70 252H82" stroke="#4a4a55" strokeWidth="9" />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
      </g>
      <Limb rim={rim} d="M70 240Q48 290 78 294" w={27} color={SHIRT.sleeve} />
      <Skin d="M86 292L104 274" w={17} of={HIM} />
      <path d="M88 278L100 290" stroke="#cfd5dc" strokeWidth="7" />
      <VSign x={112} y={264} of={HIM} turn={22} />
    </>
  );
}

function Her({ rim }: Pass) {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M224 222Q262 200 300 222C312 250 316 292 318 326H206C208 292 212 250 224 222Z" fill={DRESS.cloth} />
      <path d="M234 214Q262 200 290 214L286 240Q262 250 238 240Z" fill={HER.skin} />
      <path d="M238 238q6 8 12 4t12 3t12 -1t12 -5" fill="none" stroke={DRESS.lace} strokeWidth="6" strokeLinecap="round" />
      {SPRIGS.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y}l4 -5M${x} ${y}l-4 -4M${x} ${y}v5`} stroke="#f0d6cf" strokeWidth="2.600" strokeLinecap="round" />
      ))}
      <path d="M234 212C218 220 212 250 206 326H226C226 290 230 246 238 226ZM290 212C306 220 314 250 320 326H298C298 290 294 246 286 226Z" fill={DRESS.sheer} />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerLips />
        </HerFace>
      </g>
      <Bouquet x={190} y={300} s={0.86} turn={-6} />
      <Limb rim={rim} d="M226 240Q204 262 204 292" w={25} color={DRESS.sheer} />
      <Skin d="M202 302L192 302" w={16} of={HER} />
      <Limb rim={rim} d="M302 240Q328 292 306 280" w={25} color={DRESS.sheer} />
      <Skin d="M300 270L292 254" w={16} of={HER} />
      <Skin d="M284 246L264 246M283 240L265 232M288 236L276 219M294 236L292 216" w={6.5} of={HER} />
      <Skin d="M290 248L293 244" w={18} of={HER} />
      <path d="M273 239.500L276 233.500" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" />
      <path d="M273 239.500L276 233.500" stroke="#7fc4e8" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Hue />
      <Him rim={rim} />
      <Her rim={rim} />
      <DateHeart x={330} y={52} day="7 năm" />
    </>
  );
}

/** Tháng 8: đi Huế, kỉ niệm 7 năm, em khoe nhẫn. */
export function HueTrip() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} />;
}
