import { CREAM, Limb } from './chibi/faces';
import type { Pass } from './chibi/faces';

type Pose = 'stand' | 'out' | 'in';
type Look = {
  kind: 'dog' | 'cat';
  coat: string;
  /** Màu chân phía xa và tai trong. */
  dim: string;
  belly: string;
  scarf: string;
  floppy?: boolean;
  stripes?: boolean;
  hat?: boolean;
};

const SHIBA: Look = { kind: 'dog', coat: '#eda256', dim: '#cf8238', belly: '#fff3e0', scarf: '#2f8f6b' };
const PUPPY: Look = { kind: 'dog', coat: '#fff8ef', dim: '#e6d3bf', belly: '#ffffff', scarf: '#d93a48', floppy: true, hat: true };
const TABBY: Look = { kind: 'cat', coat: '#a9adb8', dim: '#868b99', belly: '#f6f5f3', scarf: '#d93a48', stripes: true };
const GINGER: Look = { kind: 'cat', coat: '#f7b765', dim: '#dc9340', belly: '#fff6e8', scarf: '#3f6fc4', stripes: true };

/** Chân xa rồi chân gần. */
const LEGS: Record<Pose, [string, string]> = {
  stand: ['M44 58V79M70 58V79', 'M35 56V79M79 56V79'],
  out: ['M42 56L24 72M72 56L94 72', 'M36 54L14 64M78 54L102 63'],
  in: ['M42 58L60 77M72 58L54 77', 'M36 56L50 78M78 56L64 78'],
};

function Body({ look, pose, rim }: Pass & { look: Look; pose: Pose }) {
  const { coat, dim, belly } = look;
  const cat = look.kind === 'cat';
  const tail = cat ? 'M32 46C10 48 6 28 15 14' : look.floppy ? 'M32 44Q20 40 17 27' : 'M32 44C12 42 12 21 24 21C33 22 31 33 24 32';
  return (
    <g stroke={rim ? CREAM : undefined} strokeWidth={rim ? 7 : undefined} strokeLinejoin="round">
      <Limb rim={rim} d={LEGS[pose][0]} w={9} color={dim} />
      <Limb rim={rim} d={tail} w={cat ? 7 : 8} color={coat} />
      <Limb rim={rim} d={LEGS[pose][1]} w={9} color={coat} />
      <ellipse cx="56" cy="50" rx="29" ry="16" fill={coat} />
      <path d="M36 58Q56 70 78 58Q58 63 36 58Z" fill={belly} />
      {look.stripes && !rim && <path d="M44 35V46M54 34V46M64 35V45" stroke={dim} strokeWidth="4" strokeLinecap="round" />}
      {cat ? (
        <path d="M68 26L69 3L85 15ZM89 15L105 4L105 27Z" fill={coat} />
      ) : (
        !look.floppy && <path d="M67 26C64 10 70 4 73 6L86 17ZM90 16L101 5C105 5 108 14 105 27Z" fill={coat} />
      )}
      {!look.floppy && !rim && <path d={cat ? 'M73 19L73 10L80 16ZM94 15L101 10L101 20Z' : 'M72 19L73 12L79 17ZM95 15L101 11L102 20Z'} fill={cat ? '#ffb3b8' : dim} />}
      <ellipse cx="87" cy="33" rx="22" ry="20" fill={coat} />
      {look.floppy && <path d="M70 17C56 20 57 42 66 44C73 43 72 28 76 20ZM103 17C116 21 116 41 108 43C101 42 102 28 98 20Z" fill="#c99a72" />}
      <ellipse cx="91" cy="42" rx="13" ry="9.500" fill={belly} />
      {look.stripes && !rim && <path d="M82 15V21M89 14V21M96 15V21" stroke={dim} strokeWidth="3.500" strokeLinecap="round" />}
      <path d="M70 50Q86 62 103 49L105 55Q88 68 69 57Z" fill={look.scarf} />
      <path d="M74 56L66 70L77 72L82 60Z" fill={look.scarf} />
      {!rim && (
        <>
          <ellipse cx="81" cy="33" rx="3.600" ry="4.800" fill="#2c1e22" />
          <ellipse cx="100" cy="33" rx="3.600" ry="4.800" fill="#2c1e22" />
          <circle cx="82.400" cy="31.200" r="1.500" fill="#fff" />
          <circle cx="101.400" cy="31.200" r="1.500" fill="#fff" />
          <ellipse cx="75" cy="40" rx="4.500" ry="2.600" fill="#ff8f8a" opacity=".55" />
          <ellipse cx="106" cy="40" rx="3.500" ry="2.600" fill="#ff8f8a" opacity=".55" />
          <ellipse cx="91.500" cy="38.500" rx={cat ? 2.6 : 4} ry={cat ? 1.9 : 2.8} fill={cat ? '#ef7f88' : '#33262a'} />
          <path d="M86 43.500Q89 46.500 91.500 43.500Q94 46.500 97 43.500" fill="none" stroke="#33262a" strokeWidth="1.800" strokeLinecap="round" />
          {!cat && <path d="M89.500 46H94.500V48.500A2.500 2.500 0 0 1 89.500 48.500Z" fill="#ff7f8a" />}
          {cat && <path d="M76 45L66 43M77 48L68 50M104 45L114 43M103 48L112 50" stroke="#fff" strokeWidth="1.400" strokeLinecap="round" />}
        </>
      )}
      {look.hat && (
        <>
          <path d="M72 16Q78 -8 98 -4Q108 -2 110 8L98 6Q104 12 102 17Q86 8 72 16Z" fill="#d93a48" />
          <path d="M71 17Q86 8 103 18" fill="none" stroke={rim ? CREAM : '#fff'} strokeWidth={rim ? 14 : 7} strokeLinecap="round" />
          <circle cx="110" cy="9" r="5" fill="#fff" />
        </>
      )}
    </g>
  );
}

/** Mỗi bé có hai dáng chồng lên nhau, CSS đổi qua lại bằng độ mờ nên không phải vẽ lại hình khi chạy. */
function Pet({ look, move, className }: { look: Look; move: 'run' | 'jump'; className: string }) {
  const poses: Pose[] = [move === 'run' ? 'in' : 'stand', 'out'];
  return (
    <div className={`pet ${move} ${className}`}>
      <div className="hop">
        {poses.map((pose) => (
          <svg key={pose} viewBox="0 -8 120 94">
            <Body look={look} pose={pose} rim />
            <Body look={look} pose={pose} />
          </svg>
        ))}
      </div>
    </div>
  );
}

/** Mèo xám đuổi chó shiba, chạy sát mép tuyết phía trước. */
export function PetsRunning() {
  return (
    <div className="layer pets">
      <Pet look={SHIBA} move="run" className="lead" />
      <Pet look={TABBY} move="run" className="chase" />
    </div>
  );
}

/** Cún trắng và mèo vàng nhảy tại chỗ, đứng phía sau. */
export function PetsPlaying() {
  return (
    <div className="layer pets">
      <Pet look={PUPPY} move="jump" className="puppy" />
      <Pet look={GINGER} move="jump" className="ginger" />
    </div>
  );
}
