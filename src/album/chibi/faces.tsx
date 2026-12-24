import type { ReactNode } from 'react';

// Khuôn mặt hai bạn chibi, dùng chung cho mọi hình. Bạn nữ quanh x = 128, bạn nam quanh x = 272.

export const CREAM = '#fffaf3';
export const HER = { skin: '#ffe0cd', shade: '#f6bfa9', hair: '#211c28', shine: '#453d55' };
export const HIM = { skin: '#f7cfac', shade: '#e4ab84', hair: '#1f1a1c', shine: '#43393b' };
const EYE = '#2c1e22';

export const HEART = 'M0 9C-16 -2 -10 -14 0 -6C10 -14 16 -2 0 9Z';
/** Kính gọng trắng. */
const lens = (x: number) => `M${x + 14} 123H${x + 27}Q${x + 41} 123 ${x + 41} 137V144Q${x + 41} 158 ${x + 27} 158H${x + 14}Q${x} 158 ${x} 144V137Q${x} 123 ${x + 14} 123Z`;
const GLASSES = `${lens(82)}${lens(133)}M123 137Q128 133 133 137`;

/** `rim`: lượt vẽ viền kem quanh người, để tóc đen không chìm vào rừng tối phía sau. */
export type Pass = { rim?: boolean };

export function Limb({ d, w, color, rim }: Pass & { d: string; w: number; color: string }) {
  return <path d={d} fill="none" stroke={rim ? CREAM : color} strokeWidth={rim ? w + 11 : w} strokeLinecap="round" strokeLinejoin="round" />;
}

/** Bàn tay, ngón tay nằm trên nền cùng màu da: thêm viền đậm cho rõ nét. */
export function Skin({ d, w, of }: { d: string; w: number; of: typeof HER }) {
  return (
    <>
      <path d={d} fill="none" stroke={of.shade} strokeWidth={w + 4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={of.skin} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Eyes({ at, y }: { at: [number, number]; y: number }) {
  return (
    <>
      {at.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="8.5" ry="11" fill={EYE} />
          <circle cx={x + 3} cy={y - 4.5} r="3.4" fill="#fff" />
          <circle cx={x - 3} cy={y + 4.5} r="1.8" fill="#fff" />
        </g>
      ))}
    </>
  );
}

export function HerHairBack() {
  return (
    <>
      <path d="M128 58C78 56 50 94 52 144C52 172 59 186 54 206C48 228 58 240 52 258C48 276 54 290 66 300C74 293 82 286 84 272H172C174 286 182 293 190 300C202 290 208 276 204 258C198 240 208 228 202 206C197 186 204 172 204 144C206 94 178 56 128 58Z" fill={HER.hair} />
    </>
  );
}

/** Hai lọn tóc dài phủ trước vai. */
export function HerLocks() {
  return (
    <>
      <path d="M64 176C58 204 72 220 64 244C60 260 66 270 76 276C86 260 76 246 82 230C88 214 86 196 86 176Z" fill={HER.hair} />
      <path d="M192 176C198 204 184 220 192 244C196 260 190 270 180 276C170 260 180 246 174 230C168 214 170 196 170 176Z" fill={HER.hair} />
      <path d="M66 204C61 224 70 238 63 262M190 204C195 224 186 238 193 262" fill="none" stroke={HER.shine} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

/** `children`: khuôn miệng. */
export function HerFace({ children }: { children: ReactNode }) {
  return (
    <>
      <path d="M128 72C88 72 66 100 66 136C66 170 94 190 128 190C162 190 190 170 190 136C190 100 168 72 128 72Z" fill={HER.skin} />
      <ellipse cx="90" cy="160" rx="11" ry="6.5" fill="#ff9e9a" opacity=".6" />
      <ellipse cx="166" cy="160" rx="11" ry="6.5" fill="#ff9e9a" opacity=".6" />
      <Eyes at={[103, 153]} y={140} />
      {children}
      <path d="M130 62C86 58 56 92 58 142C59 160 62 172 58 190C76 176 78 150 86 130C104 120 126 100 130 72Z" fill={HER.hair} />
      <path d="M126 62C170 58 200 92 198 142C197 160 194 172 198 190C180 176 178 150 170 130C152 120 130 100 126 72Z" fill={HER.hair} />
      <path d="M76 116Q84 90 106 80M180 116Q172 90 150 80" fill="none" stroke={HER.shine} strokeWidth="5" strokeLinecap="round" />
      <path d={GLASSES} fill="#fff" fillOpacity=".16" stroke="#aeb9c9" strokeWidth="6" />
      <path d={GLASSES} fill="none" stroke="#fff" strokeWidth="3.800" />
    </>
  );
}

/** Chưa có tóc, mỗi hình tự vẽ kiểu tóc. */
export function HimFace() {
  return (
    <>
      <circle cx="209" cy="130" r="13" fill={HIM.skin} />
      <circle cx="335" cy="130" r="13" fill={HIM.skin} />
      <path d="M205 126Q211 130 208 137M339 126Q333 130 336 137" fill="none" stroke={HIM.shade} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M272 60C230 60 209 88 209 124C209 164 238 184 272 184C306 184 335 164 335 124C335 88 314 60 272 60Z" fill={HIM.skin} />
      <ellipse cx="233" cy="150" rx="11" ry="6.5" fill="#f58d78" opacity=".5" />
      <ellipse cx="311" cy="150" rx="11" ry="6.5" fill="#f58d78" opacity=".5" />
      <Eyes at={[247, 297]} y={130} />
      <path d="M235 111Q246 104 258 109M286 109Q298 104 309 111" fill="none" stroke={HIM.hair} strokeWidth="5" strokeLinecap="round" />
      <path d="M262 154Q272 163 282 154" fill="none" stroke="#a8483f" strokeWidth="3.6" strokeLinecap="round" />
    </>
  );
}

/** Cười hở răng. */
export function HerSmile() {
  return (
    <>
      <path d="M119 163Q128 166 137 163Q136 176 128 176Q120 176 119 163Z" fill="#c4434f" />
      <path d="M121 164.500Q128 167 135 164.500L134 168H122Z" fill="#fff" />
    </>
  );
}

/** Cười mỉm. */
export function HerLips() {
  return (
    <>
      <path d="M117 164Q128 175 139 164Q128 169 117 164Z" fill="#c4434f" stroke="#c4434f" strokeWidth="2.4" strokeLinejoin="round" />
    </>
  );
}

/** Tóc xoăn bồng. */
export function HimCurls() {
  return (
    <>
      <path d="M208 120C202 92 205 66 223 57C220 47 231 40 241 46C244 32 259 29 266 38C273 25 290 27 294 39C306 31 320 40 317 53C337 61 342 92 336 120C331 111 330 99 325 88C316 92 310 83 302 80C286 87 270 75 254 82C242 87 230 82 221 89C214 98 213 111 208 120Z" fill={HIM.hair} />
      <path d="M230 72Q234 60 247 58M266 56Q274 46 287 51" fill="none" stroke={HIM.shine} strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

/** Tóc vuốt lên. */
export function HimQuiff() {
  return (
    <>
      <path d="M207 124C198 94 204 64 226 51C240 38 262 38 276 31C300 22 328 32 338 54C348 74 345 100 337 124C331 113 331 101 326 91C322 84 317 80 311 77C294 87 266 85 246 74C237 81 224 84 220 93C214 102 212 113 207 124Z" fill="#2a2122" />
      <path d="M230 71Q246 53 276 48M262 73Q288 72 312 58" fill="none" stroke="#59474a" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

// Mí mắt nhắm, đặt ở lớp riêng rồi cho chớp.
export function HerLids() {
  return (
    <>
      <path d="M92 128H114V153H92ZM142 128H164V153H142Z" fill={HER.skin} />
      <path d="M94 141Q103 149 112 141M144 141Q153 149 162 141" fill="none" stroke={EYE} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

export function HimLids() {
  return (
    <>
      <path d="M236 117H258V143H236ZM286 117H308V143H286Z" fill={HIM.skin} />
      <path d="M238 131Q247 139 256 131M288 131Q297 139 306 131" fill="none" stroke={EYE} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}
