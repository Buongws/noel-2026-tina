import { Chibi } from './Chibi';
import { HoldHands, POLO, PoloBody } from './clothes';
import { HER, HIM, HerFace, HerHairBack, HerLocks, HerSmile, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Bouquet, DateHeart, Panel } from './props';

const HER_AT = 'translate(-8 14) rotate(4 128 190)';
const HIM_AT = 'translate(-2 6) rotate(-2 272 190)';
const DRESS = { cloth: '#fdf3dc', puff: '#fffaf0', fold: '#e0cfae' };

/** Hoàng hôn, mái đình và lan can xanh. */
function Sunset() {
  return (
    <>
      <Panel fill="#ffc48a" y={40} />
      <path d="M22 150H362V326H22Z" fill="#ff9e6b" />
      <circle cx="196" cy="150" r="26" fill="#fff0c2" />
      <path d="M22 196Q30 188 34 176H66Q72 190 84 196Z" fill="#8a4638" />
      <path d="M308 200Q312 150 336 158Q350 140 362 152V240H308Z" fill="#5f8a4e" />
      <path d="M22 236Q60 214 100 240T190 240T280 240T362 236M22 284H362" fill="none" stroke="#2f9c7f" strokeWidth="11" />
      <path d="M36 236V326M190 236V326M350 236V326" stroke="#2f9c7f" strokeWidth="13" />
      <path d="M130 40Q150 66 176 54Q196 78 220 56Q240 70 250 40Z" fill="#4f7a45" />
    </>
  );
}

function Her() {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M82 220Q120 196 158 220C160 246 160 262 160 274Q174 304 176 326H64Q66 304 80 274C80 262 80 246 82 220Z" fill={DRESS.cloth} />
      <path d="M80 274Q120 284 160 274M96 288L88 326M120 290V326M144 288L152 326" fill="none" stroke={DRESS.fold} strokeWidth="2.800" strokeLinecap="round" />
      <path d="M102 202H138V216Q120 226 102 216Z" fill={DRESS.puff} stroke={DRESS.fold} strokeWidth="2.400" />
      <path d="M120 232h.1M120 245h.1M120 258h.1" stroke="#d9b777" strokeWidth="5.500" strokeLinecap="round" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerSmile />
        </HerFace>
      </g>
      <Skin d="M74 246Q44 262 52 218" w={17} of={HER} />
      <path d="M44 226L60 228" stroke="#d3d8de" strokeWidth="4" strokeLinecap="round" />
      <Skin d="M56 200L66 180M62 204L76 188M64 210L82 204" w={7} of={HER} />
      <Skin d="M54 212L58 205" w={18} of={HER} />
      <ellipse cx="82" cy="238" rx="20" ry="18" fill={DRESS.puff} />
      <path d="M68 248q5 6 10 1t10 0t9 -3" fill="none" stroke={DRESS.fold} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Him({ rim }: Pass) {
  return (
    <>
      <path d="M212 292H324L326 326H210Z" fill="#1d1c23" />
      <PoloBody />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
      </g>
      <Bouquet x={284} y={298} s={0.95} turn={-12} />
      <Skin d="M328 258Q330 300 296 300" w={18} of={HIM} />
      <path d="M312 288L320 304" stroke="#cfd5dc" strokeWidth="7" />
      <Skin d="M296 300L286 300" w={19} of={HIM} />
      <path d="M282 296L292 295M281 303L291 303" stroke={HIM.shade} strokeWidth="2.400" strokeLinecap="round" />
      <Limb rim={rim} d="M308 220L326 246" w={32} color={POLO.sleeve} />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Sunset />
      <Him rim={rim} />
      <Her />
      <HoldHands rim={rim} sleeve={POLO.sleeve} />
      <DateHeart x={54} y={62} day="20/10" />
    </>
  );
}

/** Tháng 10: ngày 20/10, anh ôm hoa tặng em lúc hoàng hôn. */
export function SunsetRoses() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} />;
}
