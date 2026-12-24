import { Chibi } from './Chibi';
import { CoatHer, CoatHim, COAT, HER_AT, HIM_AT } from './clothes';
import { HER, HIM, Limb, Skin } from './faces';
import type { Pass } from './faces';
import { DateHeart } from './props';

const SHIFT = 'translate(-14 20)';
const BLOSSOMS: [number, number, number][] = [[340, 172, 1], [356, 204, 0.8], [336, 226, 0.9], [354, 250, 0.75]];

/** Cành đào và bánh chưng ngày Tết. */
function Tet({ rim }: Pass) {
  return (
    <>
      <Limb rim={rim} d="M340 292Q352 236 338 168M348 246L358 200" w={5} color="#6d4030" />
      {BLOSSOMS.map(([x, y, s]) => (
        <g key={y} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cy="-9" rx="7" ry="9" transform={`rotate(${r})`} fill="#ff9dba" />
          ))}
          <circle r="4" fill="#ffd257" />
        </g>
      ))}
      <rect x="312" y="280" width="50" height="46" rx="7" fill="#3f8b4c" />
      <path d="M312 312Q340 306 362 288V319Q362 326 355 326H319Q312 326 312 319Z" fill="#33753f" />
      <path d="M329 280V326M345 280V326M312 295H362M312 311H362" stroke="#f3e2a8" strokeWidth="3" />
    </>
  );
}

/** Hai bàn tay nắm nhau phía trước. */
function Hands({ rim }: Pass) {
  return (
    <>
      <Limb rim={rim} d="M78 222Q54 272 118 280" w={27} color={COAT.himArm} />
      <Limb rim={rim} d="M300 222Q318 280 216 284" w={25} color={COAT.herArm} />
      <Skin d="M136 281L160 282" w={18} of={HIM} />
      <Skin d="M198 284L182 283" w={15} of={HER} />
      <Skin d="M178 276L164 274M177 284L162 283M179 291L165 292" w={6} of={HER} />
    </>
  );
}

function Scene({ rim }: Pass) {
  return (
    <>
      <g transform={SHIFT}>
        <CoatHim rim={rim} />
        <CoatHer rim={rim} />
        <Hands rim={rim} />
      </g>
      <rect x="24" y="314" width="342" height="16" rx="7" fill="#7d3420" />
      <g transform="translate(0 -10)">
        <Tet rim={rim} />
      </g>
      <DateHeart x={322} y={62} day="14/2" />
    </>
  );
}

/** Tháng 2: Tết sang nhà em, và ngày 14/2. */
export function TetVisit() {
  return <Chibi Scene={Scene} him={`${SHIFT} ${HIM_AT}`} her={`${SHIFT} ${HER_AT}`} />;
}
