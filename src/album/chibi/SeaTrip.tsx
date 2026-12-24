import { Chibi } from './Chibi';
import { HoldHands } from './clothes';
import { HER, HIM, HerFace, HerHairBack, HerLocks, HerSmile, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { Panel } from './props';

const HER_AT = 'translate(-10 12) rotate(3 128 190)';
const HIM_AT = 'translate(-2 6) rotate(-2 272 190)';
const SHIRT = { body: '#213c8c', sleeve: '#2b4aa3', line: '#4866bd' };
const DRESS = { cloth: '#fffaf0', fold: '#e6dac4' };

/** Trời, biển, đảo đá và hàng rào gỗ. */
function View() {
  return (
    <>
      <Panel fill="#8ed1f7" />
      <path d="M22 200H362V326H22Z" fill="#2f8ccb" />
      <path d="M22 160Q42 150 52 172Q70 176 74 200H22Z" fill="#6fae52" />
      <path d="M318 200Q326 184 338 188Q350 176 362 186V200Z" fill="#8c9aa8" />
      <path d="M176 92Q184 78 196 86Q212 78 216 92Z M322 128Q328 116 338 122Q350 118 354 128Z" fill="#fff" />
      <path d="M30 214H48M334 216H354M184 212H200" stroke="#bfe4fa" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 246H362M22 290H362" stroke="#76503a" strokeWidth="13" />
      <path d="M22 243H362M22 287H362" stroke="#94694d" strokeWidth="3" />
      <path d="M30 232H46V326H30ZM340 232H356V326H340Z" fill="#64412e" />
    </>
  );
}

function Her() {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <Skin d="M74 228Q56 262 60 298" w={16} of={HER} />
      <path d="M53 282L69 285" stroke="#e8ecf0" strokeWidth="4" strokeLinecap="round" />
      <path d="M80 222Q118 194 156 222L158 240H78Z" fill={HER.skin} />
      <path d="M92 208L88 230M144 208L148 230" stroke={DRESS.cloth} strokeWidth="5" />
      <path d="M80 238C66 270 60 298 72 312Q118 332 164 312C176 298 170 270 156 238Z" fill={DRESS.cloth} />
      <path d="M94 254Q86 286 92 312M118 256V318M142 254Q150 286 144 312" fill="none" stroke={DRESS.fold} strokeWidth="3" strokeLinecap="round" />
      <path d="M70 222Q118 244 166 222L168 242Q118 264 68 242Z" fill="#fff" />
      <path d="M72 233Q118 254 164 233" fill="none" stroke={DRESS.fold} strokeWidth="2.600" />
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
      <path d="M218 288H322L324 326H274L270 310L266 326H216Z" fill="#efe5d0" />
      <Limb rim={rim} d="M326 268L316 300" w={18} color={HIM.skin} />
      <path d="M230 210Q270 188 310 210C322 236 326 270 324 298Q270 308 216 298C214 270 218 236 230 210Z" fill={SHIRT.body} />
      <path d="M254 192H286L270 220Z" fill={HIM.shade} />
      <path d="M248 192L270 220L256 232L236 204ZM292 192L270 220L284 232L304 204Z" fill={SHIRT.sleeve} />
      <path d="M270 220V300M286 246H306V262H286Z" fill="none" stroke={SHIRT.line} strokeWidth="2.400" />
      <path d="M270 236h.1M270 254h.1M270 272h.1" stroke="#dfe6f7" strokeWidth="4.500" strokeLinecap="round" />
      <Limb rim={rim} d="M308 222L326 258" w={31} color={SHIRT.sleeve} />
      <path d="M318 280L333 285" stroke="#30323b" strokeWidth="8" />
      <circle cx="326" cy="282" r="6" fill="#dfe3e8" stroke="#30323b" strokeWidth="2.400" />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
      </g>
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <View />
      <Him rim={rim} />
      <Her />
      <HoldHands rim={rim} sleeve={SHIRT.sleeve} />
    </>
  );
}

/** Tháng 7: đi biển, nắm tay nhau bên hàng rào gỗ. */
export function SeaTrip() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} />;
}
