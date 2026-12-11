// Íconos de los casos, dibujados en una malla de 120x120. Los usan ProjectMark.astro (SVG)
// y scene.ts (Path2D en canvas), así que viven en un solo lugar. Material provisional:
// cámbialos por capturas reales cuando las tengas.
export type MarkKind = 'cart' | 'quiz' | 'lock' | 'chart' | 'neural' | 'atom' | 'shop';

export type MarkShape = {
  d: string;
  /** 'stroke' dibuja contorno; 'fill' rellena. */
  mode: 'stroke' | 'fill';
  width?: number;
  /** Grados de giro alrededor de (60, 62). */
  rot?: number;
};

export const MARK_CENTER = { x: 60, y: 62 } as const;

const dot = (cx: number, cy: number, r: number): MarkShape => ({
  mode: 'fill',
  d: `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`,
});
const orbit = (rot: number): MarkShape => ({
  mode: 'stroke',
  width: 2.4,
  rot,
  d: 'M43 62a17 7 0 1 0 34 0a17 7 0 1 0 -34 0z',
});

export const marks: Record<MarkKind, MarkShape[]> = {
  cart: [{ mode: 'stroke', d: 'M42 46h6l5 20h20l5-14H50' }, dot(56, 74, 2.8), dot(72, 74, 2.8)],
  quiz: [{ mode: 'stroke', d: 'M46 52c0-9 28-9 28 0 0 8-14 8-14 17' }, { mode: 'fill', d: 'M57.5 75h5v5h-5z' }],
  lock: [
    { mode: 'stroke', d: 'M46 58h28v20H46z' },
    { mode: 'stroke', d: 'M51 58v-7a9 9 0 0 1 18 0v7' },
  ],
  chart: [
    { mode: 'stroke', d: 'M44 78h32' },
    { mode: 'stroke', d: 'M49 78V64M60 78V50M71 78V58' },
  ],
  neural: [
    { mode: 'stroke', width: 1.8, d: 'M47 50l26 10M47 70l26-10M47 50l26 20M47 70l26-20' },
    dot(47, 50, 4.5),
    dot(47, 70, 4.5),
    dot(73, 60, 4.5),
    dot(73, 50, 3.5),
    dot(73, 70, 3.5),
  ],
  atom: [orbit(0), orbit(60), orbit(120), dot(60, 62, 3.4)],
  // Fachada de un negocio: toldo con festón, muros y puerta
  shop: [
    { mode: 'stroke', d: 'M44 46h32l4 10H40z' },
    { mode: 'stroke', d: 'M40 56a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0' },
    { mode: 'stroke', d: 'M44 62v16h32V62' },
    { mode: 'stroke', d: 'M56 78V68h8v10' },
  ],
};
