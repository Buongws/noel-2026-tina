import { Chibi } from './Chibi';
import { HER, HIM, HerFace, HerLips, HimCurls, HimFace, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { DateHeart, VSign } from './props';

const SHIRT = { body: '#2a2930', arm: '#393741', line: '#56525f', strap: '#5b5866' };
const DRESS = { body: '#f6dc74', puff: '#fbe997', fold: '#dcbb4c' };
const HIM_AT = 'translate(-158 6) rotate(5 272 190)';
const HER_AT = 'translate(134 4) rotate(-4 128 190)';

function Him({ rim }: Pass) {
  return (
    <>
      <path d="M74 206Q114 184 154 206C166 232 170 268 170 300H58C58 268 62 232 74 206Z" fill={SHIRT.body} />
      <path d="M96 188H132L114 222Z" fill={HIM.shade} />
      <path d="M90 188L114 222L98 232L78 202ZM138 188L114 222L130 232L150 202Z" fill={SHIRT.arm} />
      <path d="M114 222V292M72 246H98M128 246H156" fill="none" stroke={SHIRT.line} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M150 206L70 292" stroke={SHIRT.strap} strokeWidth="13" />
      <circle cx="120" cy="256" r="3.6" fill="#f4f0ea" />
      <Limb rim={rim} d="M152 216Q170 244 164 276" w={26} color={SHIRT.arm} />
      <g transform={HIM_AT}>
        <HimFace />
        <HimCurls />
      </g>
    </>
  );
}

function Her({ rim }: Pass) {
  return (
    <>
      <path d="M262 60C214 60 192 96 194 140C196 176 212 192 232 196H292C312 192 330 176 330 140C332 96 310 60 262 60Z" fill={HER.hair} />
      <path d="M296 180C316 188 326 206 318 228C330 220 338 200 326 176Z" fill={HER.hair} />
      <Limb rim={rim} d="M308 232Q328 262 306 280" w={19} color={HER.skin} />
      <path d="M226 202Q262 182 298 202L300 224H224Z" fill={HER.skin} />
      <path d="M220 218Q262 232 304 218C312 244 316 272 316 300H208C208 272 212 244 220 218Z" fill={DRESS.body} />
      <path d="M238 226V244M250 228V250M262 229V246M274 228V250M286 226V244" stroke={DRESS.fold} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M206 236C200 214 216 202 232 214L228 246Q214 250 206 236ZM318 236C324 214 308 202 292 214L296 246Q310 250 318 236Z" fill={DRESS.puff} />
      <path d="M244 196Q262 222 280 196" fill="none" stroke="#e0a63c" strokeWidth="1.800" />
      <g transform={HER_AT}>
        <HerFace>
          <HerLips />
        </HerFace>
      </g>
    </>
  );
}

function Table({ rim }: Pass) {
  return (
    <>
      <rect x="26" y="290" width="332" height="32" rx="12" fill="#7d3a2b" />
      <rect x="26" y="286" width="332" height="16" rx="8" fill="#ad5a3c" />
      <ellipse cx="206" cy="288" rx="66" ry="14" fill="#f4f1ec" />
      <ellipse cx="206" cy="287" rx="52" ry="9.500" fill="#ddd6cd" />
      <path d="M170 284C166 270 186 262 204 266C222 262 236 270 230 282C222 292 178 294 170 284Z" fill="#6a2f22" />
      <path d="M170 280C166 266 186 258 204 262C222 258 236 266 230 278C222 288 178 290 170 280Z" fill="#a04a34" />
      <path d="M184 266L192 282M198 264L206 282M212 264L219 279" stroke="#5f2a1e" strokeWidth="3.500" strokeLinecap="round" />
      <path d="M236 284L262 276M238 289L264 283" stroke="#6bab4a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="160" cy="287" r="5.500" fill="#ef5a47" />
      <path d="M334 236H360Q362 262 347 264Q332 262 334 236Z" fill="#fff" fillOpacity={rim ? 1 : 0.55} />
      <path d="M334 246H360Q360 262 347 264Q334 262 334 246Z" fill="#a9243f" />
      <path d="M347 264V288M337 290H357" stroke={rim ? undefined : '#eef0f3'} strokeWidth={rim ? undefined : 3.5} strokeLinecap="round" />
      <rect x="38" y="258" width="13" height="32" rx="3" fill="#fdf3df" />
      <path d="M44.500 236Q55 250 44.500 256Q34 250 44.500 236Z" fill="#ffb02e" />
    </>
  );
}

/** Tay cầm nĩa, và tay giơ hai ngón. */
function Arms({ rim }: Pass) {
  return (
    <>
      <path d="M116 262L138 232M133 224L139 232L148 229M139 222L142 231" fill="none" stroke={rim ? undefined : '#dfe3e8'} strokeWidth={rim ? undefined : 3.6} strokeLinecap="round" />
      <Limb rim={rim} d="M78 220Q56 266 98 266" w={27} color={SHIRT.arm} />
      <Limb rim={rim} d="M112 265L116 262" w={19} color={HIM.skin} />
      <Skin d="M220 240Q210 262 196 238" w={16} of={HER} />
      <VSign x={193} y={226} of={HER} />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Him rim={rim} />
      <Her rim={rim} />
      <Table rim={rim} />
      <Arms rim={rim} />
      <DateHeart x={330} y={50} day="14/3" />
    </>
  );
}

/** Tháng 3: bữa steak đầu tiên, ngày 14/3. */
export function SteakDate() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} steam="M190 258q-8 -10 0 -20t0 -20M222 258q8 -10 0 -20t0 -20" />;
}
