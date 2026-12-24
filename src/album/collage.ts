export type Placed = { index: number; x: number; y: number; w: number; h: number };

const GAP = 14;

/**
 * Xếp ảnh thành các hàng mà không cắt ảnh nào.
 * Thử mọi cách ngắt hàng rồi giữ cách cho ảnh vừa to vừa đều nhau nhất.
 */
export function layoutCollage(aspects: number[], W: number, H: number): Placed[] {
  const n = aspects.length;
  if (!n || W <= 0 || H <= 0) return [];
  let best: { score: number; items: Placed[] } = { score: -1, items: [] };
  for (let cut = 0; cut < 1 << (n - 1); cut++) {
    const rows: number[][] = [[0]];
    for (let i = 1; i < n; i++) (cut >> (i - 1)) & 1 ? rows.push([i]) : rows[rows.length - 1].push(i);
    const free = H - GAP * (rows.length - 1);
    if (free <= 0) continue;
    const heights = rows.map((r) => (W - GAP * (r.length - 1)) / r.reduce((s, i) => s + aspects[i], 0));
    const shrink = Math.min(1, free / heights.reduce((a, b) => a + b, 0));
    const total = heights.reduce((a, b) => a + b, 0) * shrink + GAP * (rows.length - 1);
    let y = (H - total) / 2;
    let score = 0;
    const items: Placed[] = [];
    rows.forEach((row, k) => {
      const h = heights[k] * shrink;
      const width = row.reduce((s, i) => s + aspects[i] * h, 0) + GAP * (row.length - 1);
      let x = (W - width) / 2;
      for (const index of row) {
        const w = aspects[index] * h;
        items.push({ index, x, y, w, h });
        x += w + GAP;
        score += Math.cbrt(w * h); // căn bậc ba: thêm chỗ cho ảnh nhỏ lợi hơn phóng ảnh to
      }
      y += h + GAP;
    });
    if (score > best.score) best = { score, items };
  }
  return best.items;
}
