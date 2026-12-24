import { Chibi } from './Chibi';
import { HER, HIM, HerFace, HerHairBack, HerLips, HerLocks, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { VSign } from './props';

const HIM_AT = 'translate(-160 6) rotate(-3 272 190)';
const HER_AT = 'translate(136 4) rotate(-5 128 190)';
const JACKET = { body: '#e9dcc3', sleeve: '#dccdaf', line: '#b9a684' };
const CARDIGAN = { body: '#ffc2cf', sleeve: '#f9afbf', line: '#e58ea2' };

function Him({ rim }: Pass) {
  return (
    <>
      <path d="M72 208Q112 186 152 208C164 234 168 270 168 300H56C56 270 60 234 72 208Z" fill="#26252c" />
      <path d="M98 190H126L112 214Z" fill={HIM.shade} />
      <path d="M92 190C72 200 60 236 56 300H94C94 262 98 224 104 204ZM132 190C152 200 164 236 168 300H132C132 262 126 224 120 204Z" fill={JACKET.body} />
      <path d="M93 192Q98 204 101 216M131 192Q126 204 123 216M94 300C94 262 97 236 101 216M132 300C132 262 127 236 123 216" fill="none" stroke={JACKET.line} strokeWidth="3" />
      <path d="M144 200L84 286" stroke="#17171c" strokeWidth="13" />
      <path d="M70 262L108 252L104 290H76Z" fill="#17171c" />
      <Limb rim={rim} d="M150 218Q170 246 164 280" w={27} color={JACKET.sleeve} />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
      </g>
      <Limb rim={rim} d="M70 222Q38 268 74 266" w={28} color={JACKET.sleeve} />
      <path d="M74 252L78 279" stroke={JACKET.line} strokeWidth="4" strokeLinecap="round" />
      <Skin d="M86 262L92 254" w={16} of={HIM} />
      <VSign x={94} y={248} of={HIM} turn={10} />
    </>
  );
}

function Her({ rim }: Pass) {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M226 208Q264 186 302 208C314 234 318 270 320 300H208C210 270 214 234 226 208Z" fill="#fff" />
      <path d="M238 200Q264 186 290 200L286 228Q264 238 242 228Z" fill={HER.skin} />
      <path d="M242 226q6 8 11 4t11 3t11 -2t11 -5" fill="none" stroke="#f1e4e6" strokeWidth="5" strokeLinecap="round" />
      <path d="M264 238L256 233V243ZM264 238L272 233V243Z" fill="#ffb3c2" />
      <path d="M238 198C220 206 212 244 208 300H240C240 262 238 226 244 206ZM290 198C308 206 316 244 320 300H288C288 262 290 226 284 206Z" fill={CARDIGAN.body} />
      <path d="M240 300C240 262 238 226 244 206M288 300C288 262 290 226 284 206" fill="none" stroke={CARDIGAN.line} strokeWidth="3" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerLips />
        </HerFace>
      </g>
      <Limb rim={rim} d="M304 220Q330 262 304 284" w={25} color={CARDIGAN.sleeve} />
      <Limb rim={rim} d="M228 222Q220 270 206 256" w={25} color={CARDIGAN.sleeve} />
      <Skin d="M202 248L200 240" w={16} of={HER} />
      <VSign x={199} y={230} of={HER} turn={-6} />
    </>
  );
}

function Table({ rim }: Pass) {
  return (
    <>
      <rect x="26" y="290" width="332" height="32" rx="12" fill="#9c5a38" />
      <rect x="26" y="286" width="332" height="16" rx="8" fill="#c98150" />
      <path d="M196 236L186 274" stroke={rim ? undefined : '#ff8f9c'} strokeWidth={rim ? undefined : 5} strokeLinecap="round" />
      <path d="M160 250H202L196 296H166Z" fill="#fff" fillOpacity={rim ? 1 : 0.7} />
      <path d="M162 264H200L196 296H166Z" fill="#eeae3f" />
      <ellipse cx="181" cy="250" rx="22" ry="5" fill="#fff" />
      <path d="M181 288C172 281 175 273 181 278C187 273 190 281 181 288Z" fill="#fff" />
      <ellipse cx="278" cy="289" rx="34" ry="7" fill="#f4f1ec" />
      <path d="M252 286Q258 268 272 272Q286 262 292 274Q304 274 304 286Q278 294 252 286Z" fill="#e8b06a" />
      <path d="M262 279L268 283M276 274L281 280M290 279L295 283" stroke="#b9773a" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <Him rim={rim} />
      <Her rim={rim} />
      <Table rim={rim} />
    </>
  );
}

/** Tháng 12: mùa đông ấm áp, hai bạn cùng giơ hai ngón. */
export function WarmWinter() {
  return <Chibi Scene={Scene} him={HIM_AT} her={HER_AT} steam="M174 240q-8 -10 0 -19t0 -19M270 262q8 -10 0 -19t0 -19" />;
}
