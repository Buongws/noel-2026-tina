/** Vẽ cây thông bằng công thức. Số ngẫu nhiên có hạt giống nên lần nào, máy nào cũng ra đúng một hình. */
function dice(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const f = (n: number) => n.toFixed(1);

/** Một dải rừng ở xa: nhiều bóng thông gộp chung một path. */
export function forest(seed: number, count: number, width: number, base: number, tall: [number, number]): string {
  const r = dice(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.2 + r() * 0.6) / count) * width;
    const h = tall[0] + (tall[1] - tall[0]) * r();
    const half = h * (0.19 + r() * 0.05);
    const steps = 6;
    const right: string[] = [];
    const left: string[] = [];
    for (let k = 1; k <= steps; k++) {
      const y = base - h + (h * k) / steps;
      const w = half * (k / steps) ** 0.85;
      right.push(`L${f(x + w)} ${f(y + r() * 4)}L${f(x + w * 0.56)} ${f(y - h * 0.02)}`);
      left.unshift(`L${f(x - w * 0.56)} ${f(y - h * 0.02)}L${f(x - w)} ${f(y + r() * 4)}`);
    }
    d += `M${f(x)} ${f(base - h)}${right.join('')}V${base + 60}H${f(x - half * 0.5)}${left.join('')}Z`;
  }
  return d;
}

/** Một tầng lá: hai mép cong vào trong, chân tầng là các đầu cành rủ. */
function skirt(cx: number, top: number, bottom: number, half: number, teeth: number, r: () => number) {
  const curve = top + (bottom - top) * 0.66;
  const hem = (u: number) => bottom + 20 * (1 - u * u);
  let d = `M${f(cx)} ${f(top)}Q${f(cx + half * 0.3)} ${f(curve)} ${f(cx + half)} ${f(bottom)}`;
  const step = (half * 2) / teeth;
  const tips: [number, number][] = [[cx + half, bottom]];
  for (let i = 1; i <= teeth; i++) {
    const from = tips[i - 1][0];
    const x = cx + half - step * i;
    const y = hem((x - cx) / half) + (i < teeth ? r() * 7 : 0);
    // Hai đầu cành rất mỏng, khía sâu là thủng qua mép trên.
    const depth = i === 1 || i === teeth ? 1 : 11 + r() * 8;
    const notch = Math.min(y, tips[i - 1][1]) - depth;
    const nx = from - step * 0.5;
    d += `Q${f(from - step * 0.3)} ${f(notch + 9)} ${f(nx)} ${f(notch)}Q${f(nx - step * 0.18)} ${f(notch + 11)} ${f(x)} ${f(y)}`;
    tips.push([x, y]);
  }
  return { d: `${d}Q${f(cx - half * 0.3)} ${f(curve)} ${f(cx)} ${f(top)}Z`, tips };
}

export type Bulb = { x: number; y: number; color: number };
export type Tier = { snow: string; leaf: string; lit: string; drifts: string; wire: string };
export type Pine = { tiers: Tier[]; bulbs: Bulb[] };

export const PINE_W = 400;
export const PINE_H = 640;
const TIERS = 7;

/** Cây thông phủ tuyết, giăng đèn. Các tầng xếp từ gốc lên ngọn để tầng trên đè tầng dưới. */
export function pine(seed: number): Pine {
  const r = dice(seed);
  const cx = PINE_W / 2;
  const tiers: Tier[] = [];
  const bulbs: Bulb[] = [];
  for (let k = TIERS - 1; k >= 0; k--) {
    const top = 34 + k * 70;
    const bottom = top + 118 + k * 5;
    const half = 50 + k * 23;
    const leaf = skirt(cx, top, bottom, half, 5 + k, r);
    const drifts = leaf.tips
      .slice(1, -1)
      .filter(() => r() > 0.34)
      .map(([x, y]) => {
        const w = 13 + r() * 13;
        return `M${f(x - w / 2)} ${f(y - 11)}q${f(w * 0.5)} -11 ${f(w)} 0q${f(-w * 0.2)} 8 ${f(-w * 0.5)} 5q${f(-w * 0.3)} 4 ${f(-w * 0.5)} -5Z`;
      })
      .join('');
    // Dây đèn vắt qua mỗi tầng, võng xuống ở giữa và hơi nghiêng.
    const span = half * 0.62;
    const y0 = bottom - 34;
    const lean = k % 2 ? 9 : -9;
    const at = (u: number): [number, number] => [cx + u * span, y0 + lean * u + 20 * (1 - u * u)];
    const [ax, ay] = at(-1);
    const [bx, by] = at(1);
    const count = 3 + Math.floor(k * 0.7);
    for (let i = 0; i < count; i++) {
      const [x, y] = at(count === 1 ? 0 : -1 + (2 * i) / (count - 1));
      bulbs.push({ x, y, color: (i + k) % 4 });
    }
    // Tuyết đọng dọc hai mép tầng, vẽ bằng nét dày nằm dưới lớp lá.
    const ridge = top + (bottom - top) * 0.66 - 3;
    tiers.push({
      snow: `M${f(cx - half + 2)} ${f(bottom - 3)}Q${f(cx - half * 0.3)} ${f(ridge)} ${f(cx)} ${f(top - 3)}Q${f(cx + half * 0.3)} ${f(ridge)} ${f(cx + half - 2)} ${f(bottom - 3)}`,
      leaf: leaf.d,
      lit: skirt(cx, top + 8, bottom - 16, half * 0.66, 4 + k, r).d,
      drifts,
      wire: `M${f(ax)} ${f(ay)}Q${f(cx)} ${f(y0 + 40)} ${f(bx)} ${f(by)}`,
    });
  }
  return { tiers, bulbs };
}
