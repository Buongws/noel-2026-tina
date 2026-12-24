import { memo } from 'react';
import type { FlowerSpec, PetalShape, Ring } from './months';

const PETAL: Record<PetalShape, string> = {
  round: 'M0 0C-38 -30 -44 -84 0 -96C44 -84 38 -30 0 0Z',
  notch: 'M0 0C-42 -28 -46 -84 -14 -97Q-6 -92 0 -84Q6 -92 14 -97C46 -84 42 -28 0 0Z',
  point: 'M0 0C-32 -30 -30 -70 0 -104C30 -70 32 -30 0 0Z',
  thin: 'M0 0C-9 -30 -12 -90 0 -98C12 -90 9 -30 0 0Z',
  ruffle: 'M0 0C-9 -22 -48 -46 -41 -74C-34 -100 -14 -86 0 -98C14 -86 34 -100 41 -74C48 -46 9 -22 0 0Z',
};

function Petals({ ring, side }: { ring: Ring; side?: boolean }) {
  const spread = 150 * ring.scale;
  // Hoa nhìn ngang: vẽ cánh ngoài cùng trước, cánh giữa sau cùng.
  const order = Array.from({ length: ring.n }, (_, i) => i);
  if (side) order.sort((a, b) => Math.abs(b - (ring.n - 1) / 2) - Math.abs(a - (ring.n - 1) / 2));
  return (
    <>
      {order.map((i) => {
        const angle = side ? -spread / 2 + (spread * i) / (ring.n - 1) : (360 / ring.n) * i + (ring.turn ?? 0);
        return (
          <g key={i} transform={`rotate(${angle.toFixed(2)}) scale(${ring.scale})`}>
            <path d={PETAL[ring.shape]} fill={ring.color} />
            <path d={PETAL[ring.shape]} fill={ring.inner} transform="scale(.5 .62)" />
          </g>
        );
      })}
    </>
  );
}

function Bloom({ spec }: { spec: FlowerSpec }) {
  const dots = spec.eyeR > 15 ? 14 : 8;
  const reach = spec.eyeR > 15 ? spec.eyeR * 0.68 : spec.eyeR + 17;
  return (
    <>
      {spec.rings.map((ring, i) => (
        <Petals key={i} ring={ring} side={spec.side} />
      ))}
      {!spec.side && <circle r={spec.eyeR} fill={spec.eye} />}
      {spec.stamen &&
        Array.from({ length: dots }, (_, i) => {
          const a = (Math.PI * 2 * i) / dots;
          const x = (Math.cos(a) * reach).toFixed(1);
          const y = (Math.sin(a) * reach).toFixed(1);
          return (
            <g key={i}>
              {spec.eyeR <= 15 && <path d={`M0 0L${x} ${y}`} stroke={spec.stamen} strokeWidth="1.6" />}
              <circle cx={x} cy={y} r="3" fill={spec.stamen} />
            </g>
          );
        })}
    </>
  );
}

const CLUSTER = [[0, -58], [-52, -34], [52, -34], [-64, 18], [64, 18], [-34, 56], [34, 56], [0, 6]];

/** Một bông hoa, tâm ở (0, 0), bán kính khoảng 100. */
export function FlowerShape({ spec }: { spec: FlowerSpec }) {
  if (spec.cluster)
    return (
      <>
        {CLUSTER.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 25}) scale(.42)`}>
            <Bloom spec={spec} />
          </g>
        ))}
      </>
    );
  if (spec.side)
    return (
      <g transform="translate(0 46)">
        <Bloom spec={spec} />
      </g>
    );
  return <Bloom spec={spec} />;
}

export const Flower = memo(function Flower({ spec, className }: { spec: FlowerSpec; className?: string }) {
  return (
    <svg className={className} viewBox="-108 -108 216 216" aria-hidden="true">
      <FlowerShape spec={spec} />
    </svg>
  );
});
