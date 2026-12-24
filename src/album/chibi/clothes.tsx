import { HER, HIM, HerFace, HerHairBack, HerLips, HerLocks, HimFace, HimQuiff, Limb, Skin } from './faces';
import type { Pass } from './faces';

export const COAT = { him: '#2b2932', himArm: '#3a3742', her: '#393540', herArm: '#4a4552', seam: '#5d5766' };

// Hai khuôn mặt nghiêng vào nhau như trong ảnh: bạn nam bên trái, bạn nữ bên phải.
export const HIM_AT = 'translate(-158 6) rotate(4 272 190)';
export const HER_AT = 'translate(132 4) rotate(-5 128 190)';

/** Áo khoác đen cổ cao, cúc gỗ. */
export function CoatHim({ rim }: Pass) {
  return (
    <>
      <path d="M74 206Q114 184 154 206C166 232 170 268 170 300H58C58 268 62 232 74 206Z" fill={COAT.him} />
      <path d="M90 180H138V200Q114 212 90 200Z" fill="#1d1b22" />
      <path d="M91 190Q114 200 137 190" fill="none" stroke={COAT.seam} strokeWidth="2" />
      <path d="M86 201Q114 218 142 201M114 212V292" fill="none" stroke={COAT.seam} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="121" cy="222" r="4" fill="#d59a68" />
      <circle cx="121" cy="236" r="4" fill="#d59a68" />
      <Limb rim={rim} d="M150 216Q168 236 172 262" w={26} color={COAT.himArm} />
      <g transform={HIM_AT}>
        <HimFace />
        <HimQuiff />
      </g>
    </>
  );
}

/** Áo khoác đen ve lớn, một tay khoác tay bạn nam. */
export function CoatHer({ rim }: Pass) {
  return (
    <>
      <g transform={HER_AT}>
        <HerHairBack />
      </g>
      <path d="M224 208Q260 186 296 208C308 234 314 268 316 300H206C206 268 212 234 224 208Z" fill={COAT.her} />
      <path d="M239 184H281V202Q260 214 239 202Z" fill="#1d1b22" />
      <path d="M236 197L216 224L262 292L304 222L284 197Q262 226 236 197Z" fill="#524c5b" />
      <path d="M216 224L262 292L304 222" fill="none" stroke="#6d6677" strokeWidth="2.6" strokeLinejoin="round" />
      <g transform={HER_AT}>
        <HerLocks />
        <HerFace>
          <HerLips />
        </HerFace>
      </g>
      <Limb rim={rim} d="M224 222Q212 244 190 240" w={24} color={COAT.herArm} />
      <Limb rim={rim} d="M178 238L171 236" w={15} color={HER.skin} />
    </>
  );
}

export const POLO = { body: '#29282f', sleeve: '#393742', collar: '#474450' };

/** Áo polo, người đứng bên phải. Không truyền màu thì là áo đen. */
export function PoloBody({ body = POLO.body, collar = POLO.collar }: { body?: string; collar?: string }) {
  return (
    <>
      <path d="M228 206Q268 184 308 206C320 232 324 268 324 300H212C212 268 216 232 228 206Z" fill={body} />
      <path d="M252 188H284L268 214Z" fill={HIM.shade} />
      <path d="M244 188L268 214L254 226L234 200ZM292 188L268 214L282 226L302 200Z" fill={collar} />
      <path d="M268 214V246" stroke={collar} strokeWidth="7" />
      <circle cx="268" cy="228" r="2.4" fill="#d9d4df" />
      <circle cx="268" cy="240" r="2.4" fill="#d9d4df" />
    </>
  );
}

/** Bạn nữ bên trái, bạn nam bên phải, nắm tay nhau. */
export function HoldHands({ rim, sleeve }: Pass & { sleeve: string }) {
  return (
    <>
      <Skin d="M162 236Q178 262 188 296" w={16} of={HER} />
      <Skin d="M208 262L196 294" w={18} of={HIM} />
      <Limb rim={rim} d="M232 224L212 256" w={31} color={sleeve} />
      <Skin d="M194 298L191 306" w={20} of={HIM} />
      <Skin d="M186 300L196 303M186 308L195 311" w={6} of={HER} />
    </>
  );
}
