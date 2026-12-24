import { CREAM, HEART, HER, HIM, HerFace, HerHairBack, HerLids, HerLocks, HerSmile, HimCurls, HimFace, HimLids, Limb } from './chibi/faces';
import type { Pass } from './chibi/faces';

const LACE = `M79 316${'q6 17 12 1'.repeat(8)}`;

function Her({ rim }: Pass) {
  return (
    <>
      <HerHairBack />
      <Limb rim={rim} d="M113 318V368" w={18} color={HER.skin} />
      <Limb rim={rim} d="M143 318V368" w={18} color={HER.skin} />
      <path d="M97 384C97 370 105 366 114 367C123 368 125 376 124 384Z" fill="#e79aa8" />
      <path d="M132 384C131 376 133 368 142 367C151 366 159 370 159 384Z" fill="#e79aa8" />
      <path d={`${LACE}L170 300H86Z`} fill="#f1e2e6" />
      <path d="M106 194Q128 186 150 194C156 232 168 280 177 316Q128 330 79 316C88 280 100 232 106 194Z" fill="#fffdfb" />
      <path d="M150 194C156 232 168 280 177 316Q160 321 142 322C152 280 150 236 141 192Z" fill="#efe1e7" />
      <rect x="111" y="180" width="34" height="19" rx="7" fill="#fffdfb" />
      <path d="M112 197Q128 203 144 197" fill="none" stroke="#e6d3da" strokeWidth="2" />
      <HerLocks />
      <Limb rim={rim} d="M156 212Q180 232 192 266" w={24} color="#f6ecf0" />
      <HerFace>
        <HerSmile />
      </HerFace>
      <Limb rim={rim} d="M102 216Q70 244 58 234Q52 222 66 196" w={25} color="#fffdfb" />
      <path d="M52 197Q55 184 63 188Q70 180 76 189Q85 190 81 202Q66 210 52 197Z" fill="#f3e4ea" />
      <Limb rim={rim} d="M71 184L79 172" w={17} color={HER.skin} />
      <path d="M80 172L91 166M82 178L92 176" fill="none" stroke={HER.shade} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Him({ rim }: Pass) {
  return (
    <>
      <Limb rim={rim} d="M242 326V360" w={25} color={HIM.skin} />
      <Limb rim={rim} d="M302 326V360" w={25} color={HIM.skin} />
      <path d="M229 354H255V374H229Z M289 354H315V374H289Z" fill="#fff" />
      <path d="M229 360H255M289 360H315" fill="none" stroke="#dccfd2" strokeWidth="2" />
      <path d="M222 386C221 372 230 368 242 368C254 368 260 374 259 386Z M285 386C284 374 290 368 302 368C314 368 323 372 322 386Z" fill="#efe4df" />
      <path d="M221 382H260V388H221Z M284 382H323V388H284Z" fill="#b99f98" />
      <path d="M218 276H326L331 334Q304 342 277 335L272 308L267 335Q240 342 213 334Z" fill="#2a2831" />
      <Limb rim={rim} d="M330 232Q340 260 324 286" w={21} color={HIM.skin} />
      <path d="M322 266L343 271" fill="none" stroke="#dfe3e8" strokeWidth="8" />
      <circle cx="334" cy="269" r="6.5" fill="#30323b" stroke="#eef1f4" strokeWidth="2.4" />
      <path d="M306 282H330L329 304Q316 306 304 298Z" fill="#2a2831" />
      <Limb rim={rim} d="M212 236L204 270" w={21} color={HIM.skin} />
      <Limb rim={rim} d="M234 206L217 232" w={36} color="#80554a" />
      <Limb rim={rim} d="M310 206L327 232" w={36} color="#6f473d" />
      <path d="M234 188Q272 178 310 188C324 206 328 246 327 288Q272 298 217 288C216 246 220 206 234 188Z" fill="#8e6255" />
      <path d="M310 188C324 206 328 246 327 288Q310 291 294 292C304 256 306 220 296 184Z" fill="#7a5045" />
      <path d="M272 190V222" fill="none" stroke="#6f473d" strokeWidth="9" />
      <circle cx="272" cy="206" r="2.2" fill="#e9cdbb" />
      <circle cx="272" cy="217" r="2.2" fill="#e9cdbb" />
      <path d="M246 180L272 196L256 208L238 190Z M298 180L272 196L288 208L306 190Z" fill="#a17465" />
      <HimFace />
      <HimCurls />
    </>
  );
}

function Hands({ rim }: Pass) {
  return (
    <>
      <Limb rim={rim} d="M202 280L200 285" w={23} color={HIM.skin} />
      <Limb rim={rim} d="M194 278L201 286" w={13} color={HER.skin} />
      <path d="M204 279L210 285M201 285L207 291" fill="none" stroke={HIM.shade} strokeWidth="2.2" strokeLinecap="round" />
    </>
  );
}

function Pair({ rim }: Pass) {
  return (
    <g stroke={rim ? CREAM : undefined} strokeWidth={rim ? 11 : undefined} strokeLinejoin="round">
      <Him rim={rim} />
      <Her rim={rim} />
      <Hands rim={rim} />
    </g>
  );
}

const BOX = '20 20 344 376';

/** Hai bạn phiên bản chibi, nắm tay đứng trên tuyết. Mắt nhắm và trái tim là lớp riêng để GPU tự chạy. */
export function Couple() {
  return (
    <div className="layer couple">
      <div className="breathe">
        <svg viewBox={BOX}>
          <ellipse cx="200" cy="386" rx="150" ry="9" fill="#c98f9b" opacity=".55" />
          <Pair rim />
          <Pair />
        </svg>
        <svg viewBox={BOX} className="blink">
          <HerLids />
          <HimLids />
        </svg>
      </div>
      {[0, 1].map((i) => (
        <svg key={i} viewBox="-16 -16 32 32" className="heart">
          <path d={HEART} fill="#ff7a6b" stroke={CREAM} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  );
}
