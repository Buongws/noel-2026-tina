export type PetalShape = 'round' | 'notch' | 'point' | 'thin' | 'ruffle';
export type Ring = { n: number; shape: PetalShape; color: string; inner: string; scale: number; turn?: number };
export type FlowerSpec = {
  rings: Ring[];
  eye: string;
  eyeR: number;
  stamen?: string;
  /** Vẽ cánh xoè lên trên như hoa sen nhìn ngang. */
  side?: boolean;
  /** Vẽ thành chùm hoa nhỏ. */
  cluster?: boolean;
};
export type Month = { n: number; ground: string; deep: string; flower: FlowerSpec };

/** Mỗi tháng một màu nền và một loài hoa. Đổi màu ở đây là đổi cả trang đó. */
export const MONTHS: Month[] = [
  // Hoa đào
  { n: 1, ground: '#8a2545', deep: '#6d1935', flower: { eye: '#c23a5e', eyeR: 10, stamen: '#ffd9a0', rings: [{ n: 5, shape: 'notch', color: '#f7a9bd', inner: '#ee7f9d', scale: 1 }] } },
  // Hoa mai
  { n: 2, ground: '#b8281f', deep: '#951b15', flower: { eye: '#d9791b', eyeR: 9, stamen: '#a8480f', rings: [{ n: 5, shape: 'round', color: '#ffd23e', inner: '#f7b01e', scale: 1 }] } },
  // Hoa ban
  { n: 3, ground: '#6c4a80', deep: '#553867', flower: { eye: '#b1478c', eyeR: 6, stamen: '#f6e3f2', rings: [{ n: 5, shape: 'round', color: '#fbeef8', inner: '#dc9acb', scale: 1 }] } },
  // Hoa loa kèn
  { n: 4, ground: '#226875', deep: '#17525d', flower: { eye: '#cfe0a0', eyeR: 9, stamen: '#eda52c', rings: [{ n: 3, shape: 'point', color: '#e6ece0', inner: '#c4d6a6', scale: 1, turn: 60 }, { n: 3, shape: 'point', color: '#fffdf4', inner: '#dbe6bd', scale: 1 }] } },
  // Hoa phượng
  { n: 5, ground: '#1b6699', deep: '#12507c', flower: { eye: '#ffd35c', eyeR: 7, stamen: '#ffe28a', rings: [{ n: 5, shape: 'ruffle', color: '#f4502d', inner: '#d2331a', scale: 1 }] } },
  // Hoa sen
  { n: 6, ground: '#1f6852', deep: '#14523f', flower: { side: true, eye: '#f0c63f', eyeR: 16, rings: [{ n: 7, shape: 'point', color: '#ec87a8', inner: '#d9658c', scale: 1 }, { n: 5, shape: 'point', color: '#f9b9cb', inner: '#f094b1', scale: 0.86 }, { n: 3, shape: 'point', color: '#fde0e7', inner: '#f7b5c8', scale: 0.7 }] } },
  // Hoa bằng lăng
  { n: 7, ground: '#a9432c', deep: '#8b321e', flower: { eye: '#ffd76b', eyeR: 12, stamen: '#ffe9a8', rings: [{ n: 6, shape: 'ruffle', color: '#c39be6', inner: '#a072cf', scale: 1 }] } },
  // Hoa hướng dương
  { n: 8, ground: '#2a4b8d', deep: '#1d3871', flower: { eye: '#5a2f17', eyeR: 34, stamen: '#8c4c22', rings: [{ n: 16, shape: 'point', color: '#f2a51d', inner: '#dd8a12', scale: 1, turn: 11 }, { n: 16, shape: 'point', color: '#ffcb35', inner: '#f5ac1f', scale: 0.92 }] } },
  // Hoa thạch thảo
  { n: 9, ground: '#97551a', deep: '#7b4212', flower: { eye: '#ffc93c', eyeR: 20, stamen: '#e89b1b', rings: [{ n: 20, shape: 'thin', color: '#a89bf0', inner: '#8475dc', scale: 1, turn: 9 }, { n: 20, shape: 'thin', color: '#c9bffb', inner: '#a598ee', scale: 0.9 }] } },
  // Hoa sữa
  { n: 10, ground: '#56602b', deep: '#434c1f', flower: { cluster: true, eye: '#d3dd8b', eyeR: 14, rings: [{ n: 5, shape: 'round', color: '#fbf9dd', inner: '#dfe5ae', scale: 1 }] } },
  // Cúc hoạ mi
  { n: 11, ground: '#4c5a70', deep: '#3a475b', flower: { eye: '#ffc82e', eyeR: 24, stamen: '#eba312', rings: [{ n: 18, shape: 'thin', color: '#dfe6ee', inner: '#c3ceda', scale: 1, turn: 10 }, { n: 18, shape: 'thin', color: '#ffffff', inner: '#e2e9f0', scale: 0.94 }] } },
  // Hoa trạng nguyên
  { n: 12, ground: '#13473a', deep: '#0c362b', flower: { eye: '#ffd34f', eyeR: 9, stamen: '#ffe48f', rings: [{ n: 6, shape: 'point', color: '#a81b2b', inner: '#8a1220', scale: 1, turn: 30 }, { n: 6, shape: 'point', color: '#dc2f3f', inner: '#b91f30', scale: 0.86 }, { n: 5, shape: 'point', color: '#f2545c', inner: '#d63443', scale: 0.52, turn: 18 }] } },
];
