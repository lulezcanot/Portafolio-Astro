import {
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  Shape,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { MARK_CENTER, marks, type MarkKind } from '../data/marks';

/* ---------- Geometría: una ventana de navegador partida en cuatro placas ---------- */
const W = 1;
const D = 0.640625; // 1024 x 656 px de textura
const T = 0.034; // grosor de cada placa
const TOUCH = 0.004; // holgura cuando están armadas
const GAP_OPEN = 0.3; // separación extra con spread = 1
const CORNER = 0.035;
const BASE_TILT = 0.36;
const LAYER_COUNT = 4;

// Textura de cada placa
const CW = 1024;
const CH = 656;
const R = 36;
const BAR = 76; // barra del navegador en la placa de pantalla

const TAGS = [
  { k: 'HTML', t: 'Estructura' },
  { k: 'CSS', t: 'Estilos' },
  { k: 'React', t: 'Componentes' },
  { k: 'UI', t: 'Pantalla' },
] as const;

// Se sobrescriben con los tokens reales de global.css al iniciar
const C = {
  bg: '#f4efe6',
  surface: '#fbf8f2',
  sand: '#e9e2d4',
  sandDeep: '#ddd3c0',
  ink: '#1d1a16',
  inkSoft: '#5a5248',
  accent: '#c8532b',
  accentStrong: '#b0451d',
  olive: '#6b7a5e',
};
const SIDE = ['#d3c8b0', '#dcd2bc', '#e6ddca', '#efe8d9'];

let FONT_DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';
let FONT_BODY = '"Archivo", system-ui, sans-serif';
let FONT_LABEL = '"JetBrains Mono", monospace';

type ScreenName = 'hero' | 'about' | 'case' | 'contact' | 'sent';

type Pose = {
  spread: number;
  ry: number;
  rx: number;
  size: number;
  screen: ScreenName;
  caseIdx: number;
  tags: boolean;
  hidden: boolean;
};

type CaseData = { title: string; mark: MarkKind; year: string; stack: string[] };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const damp = (cur: number, target: number, lambda: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function readPose(el: HTMLElement): Pose {
  const n = (k: string, d: number) => {
    const v = el.dataset[k];
    return v === undefined || v === '' ? d : parseFloat(v);
  };
  return {
    spread: n('spread', 0.4),
    ry: (n('ry', -30) * Math.PI) / 180,
    rx: (n('rx', 0) * Math.PI) / 180,
    size: n('size', 0.9),
    screen: (el.dataset.screen as ScreenName) || 'hero',
    caseIdx: Math.max(0, Math.round(n('case', 0))),
    tags: el.dataset.tags === 'on',
    hidden: el.dataset.hidden === 'true',
  };
}

/* ---------- Utilidades de canvas 2D ---------- */
type Ctx = CanvasRenderingContext2D;

function rrect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function spacing(ctx: Ctx, px: number) {
  (ctx as unknown as { letterSpacing: string }).letterSpacing = `${px}px`;
}

type TextOpts = { font: string; color: string; ls?: number; align?: CanvasTextAlign };
function put(ctx: Ctx, s: string, x: number, y: number, o: TextOpts) {
  ctx.font = o.font;
  ctx.fillStyle = o.color;
  ctx.textAlign = o.align ?? 'left';
  ctx.textBaseline = 'alphabetic';
  spacing(ctx, o.ls ?? 0);
  ctx.fillText(s, x, y);
  spacing(ctx, 0);
}

const display = (w: number, px: number) => `${w} ${px}px ${FONT_DISPLAY}`;
const body = (w: number, px: number) => `${w} ${px}px ${FONT_BODY}`;
const label = (w: number, px: number) => `${w} ${px}px ${FONT_LABEL}`;

/** Mayor tamaño (≤ start) con el que la frase cabe en maxW. */
function fit(ctx: Ctx, s: string, maxW: number, weight: number, start: number, min: number, ls = 0) {
  let z = start;
  while (z > min) {
    ctx.font = display(weight, z);
    spacing(ctx, ls * z);
    const w = ctx.measureText(s).width;
    spacing(ctx, 0);
    if (w <= maxW) break;
    z -= 2;
  }
  return z;
}

function wrap(ctx: Ctx, s: string, maxW: number, font: string, ls = 0) {
  ctx.font = font;
  spacing(ctx, ls);
  const out: string[] = [];
  let line = '';
  for (const word of s.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxW) {
      out.push(line);
      line = word;
    } else line = next;
  }
  if (line) out.push(line);
  spacing(ctx, 0);
  return out;
}

function pill(ctx: Ctx, s: string, x: number, y: number, o: { h?: number; px?: number; fill?: string; stroke?: string; color: string; font: string }) {
  const h = o.h ?? 40;
  ctx.font = o.font;
  const w = ctx.measureText(s).width + (o.px ?? 22) * 2;
  rrect(ctx, x, y, w, h, h / 2);
  if (o.fill) {
    ctx.fillStyle = o.fill;
    ctx.fill();
  }
  if (o.stroke) {
    ctx.strokeStyle = o.stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  put(ctx, s, x + (o.px ?? 22), y + h / 2 + (parseInt(o.font.match(/(\d+)px/)?.[1] ?? '20', 10) * 0.35), { font: o.font, color: o.color });
  return w;
}

function glyph(ctx: Ctx, kind: MarkKind, x: number, y: number, size: number, color: string) {
  const k = size / 120;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const s of marks[kind]) {
    ctx.save();
    if (s.rot) {
      ctx.translate(MARK_CENTER.x, MARK_CENTER.y);
      ctx.rotate((s.rot * Math.PI) / 180);
      ctx.translate(-MARK_CENTER.x, -MARK_CENTER.y);
    }
    const p = new Path2D(s.d);
    if (s.mode === 'stroke') {
      ctx.lineWidth = s.width ?? 3.4;
      ctx.stroke(p);
    } else ctx.fill(p);
    ctx.restore();
  }
  ctx.restore();
}

function avatar(ctx: Ctx, x: number, y: number, w: number, h: number) {
  // Arco terracota con silueta: es la forma del retrato de "Sobre mí"
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fillStyle = C.accent;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = C.ink;
  ctx.beginPath();
  ctx.arc(x + r, y + h * 0.5, w * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + r, y + h * 0.98, w * 0.46, h * 0.28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function makeCanvas(w = CW, h = CH) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return { c, ctx, tex };
}

function base(ctx: Ctx, color: string) {
  ctx.clearRect(0, 0, CW, CH);
  rrect(ctx, 0, 0, CW, CH, R);
  ctx.fillStyle = color;
  ctx.fill();
  rrect(ctx, 1.5, 1.5, CW - 3, CH - 3, R - 1);
  ctx.strokeStyle = 'rgba(29,26,22,0.12)';
  ctx.lineWidth = 3;
  ctx.stroke();
}

/* ---------- Capa 1: estructura (cajas de maquetación punteadas) ---------- */
function drawStructure(ctx: Ctx) {
  base(ctx, C.sandDeep);
  ctx.save();
  ctx.setLineDash([12, 9]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(29,26,22,0.42)';
  const box = (x: number, y: number, w: number, h: number, name: string, r = 12) => {
    rrect(ctx, x, y, w, h, r);
    ctx.stroke();
    put(ctx, name, x + 18, y + 34, { font: label(400, 22), color: C.inkSoft });
  };
  box(44, 44, 936, 76, '<header>');
  box(44, 142, 590, 400, '<main>');
  box(658, 142, 322, 188, '<aside>');
  box(658, 354, 322, 188, '<section>');
  box(44, 564, 936, 48, '<footer>', 10);
  box(76, 196, 300, 58, '<h1>', 10);
  box(76, 276, 500, 40, '<p>', 10);
  box(76, 336, 220, 56, '<a>', 28);
  ctx.restore();
}

/* ---------- Capa 2: estilos (tokens de color, tipografía y radios) ---------- */
function drawStyles(ctx: Ctx) {
  base(ctx, C.sand);
  const swatches: [string, string][] = [
    [C.bg, '#f4efe6'],
    [C.surface, '#fbf8f2'],
    [C.ink, '#1d1a16'],
    [C.accent, '#c8532b'],
    [C.olive, '#6b7a5e'],
  ];
  swatches.forEach(([color, hex], i) => {
    const cx = 100 + i * 108;
    ctx.beginPath();
    ctx.arc(cx, 130, 44, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(29,26,22,0.25)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    put(ctx, hex, cx, 214, { font: label(400, 17), color: C.inkSoft, align: 'center' });
  });
  put(ctx, 'Aa', 610, 292, { font: display(800, 230), color: C.ink, ls: -9 });
  put(ctx, 'Bricolage Grotesque 700', 612, 332, { font: label(400, 20), color: C.inkSoft });
  put(ctx, 'Archivo 400 · texto de lectura', 612, 372, { font: body(400, 24), color: C.ink });
  [[420, 40], [330, 30], [250, 22], [190, 16]].forEach(([w, h], i) => {
    rrect(ctx, 56, 290 + i * 62 - (i > 0 ? 0 : 0), w, h, h / 2);
    ctx.fillStyle = `rgba(29,26,22,${0.82 - i * 0.18})`;
    ctx.fill();
  });
  [10, 16, 22].forEach((r, i) => {
    const x = 56 + i * 150;
    rrect(ctx, x, 520, 96, 84, r);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 3;
    ctx.stroke();
    put(ctx, `${r}px`, x + 108, 570, { font: label(400, 20), color: C.inkSoft });
  });
}

/* ---------- Capa 3: componentes (botón, tarjeta, campo, interruptor) ---------- */
function drawComponents(ctx: Ctx) {
  base(ctx, '#f1ebdf');
  pill(ctx, 'Ver casos', 52, 56, { h: 76, px: 42, fill: C.accentStrong, color: C.surface, font: display(700, 30) });
  pill(ctx, 'Escríbeme', 292, 56, { h: 76, px: 42, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: display(700, 30) });
  pill(ctx, 'React', 52, 170, { h: 44, px: 20, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: label(400, 20) });
  pill(ctx, 'VTEX IO', 166, 170, { h: 44, px: 20, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: label(400, 20) });
  pill(ctx, 'CSS', 308, 170, { h: 44, px: 20, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: label(400, 20) });

  rrect(ctx, 52, 250, 430, 320, 28);
  ctx.fillStyle = C.surface;
  ctx.fill();
  ctx.strokeStyle = 'rgba(29,26,22,0.16)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  rrect(ctx, 84, 282, 84, 84, 24);
  ctx.fillStyle = C.ink;
  ctx.fill();
  glyph(ctx, 'cart', 84, 282, 84, C.bg);
  rrect(ctx, 84, 394, 250, 34, 17);
  ctx.fillStyle = C.ink;
  ctx.fill();
  rrect(ctx, 84, 446, 360, 18, 9);
  ctx.fillStyle = 'rgba(29,26,22,0.2)';
  ctx.fill();
  rrect(ctx, 84, 482, 300, 18, 9);
  ctx.fill();

  rrect(ctx, 520, 250, 452, 76, 16);
  ctx.fillStyle = C.bg;
  ctx.fill();
  ctx.strokeStyle = C.accentStrong;
  ctx.lineWidth = 3;
  ctx.stroke();
  put(ctx, 'tu@correo.com', 546, 298, { font: body(500, 26), color: C.inkSoft });
  ctx.fillStyle = C.accentStrong;
  ctx.fillRect(796, 270, 3, 36);

  rrect(ctx, 520, 360, 112, 58, 29);
  ctx.fillStyle = C.olive;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(603, 389, 22, 0, Math.PI * 2);
  ctx.fillStyle = C.surface;
  ctx.fill();
  put(ctx, 'Abierto', 650, 399, { font: body(600, 24), color: C.ink });

  rrect(ctx, 520, 454, 452, 116, 24);
  ctx.fillStyle = C.sand;
  ctx.fill();
  [[548, 488, 280], [548, 520, 360]].forEach(([x, y, w]) => {
    rrect(ctx, x, y, w, 18, 9);
    ctx.fillStyle = 'rgba(29,26,22,0.22)';
    ctx.fill();
  });
}

/* ---------- Capa 4: pantalla (cambia con la sección) ---------- */
function chrome(ctx: Ctx, path: string) {
  ctx.save();
  rrect(ctx, 0, 0, CW, CH, R);
  ctx.clip();
  ctx.fillStyle = '#efe8da';
  ctx.fillRect(0, 0, CW, BAR);
  ctx.fillStyle = 'rgba(29,26,22,0.1)';
  ctx.fillRect(0, BAR - 1.5, CW, 1.5);
  ctx.restore();
  [0, 1, 2].forEach((i) => {
    ctx.beginPath();
    ctx.arc(48 + i * 34, BAR / 2, 9, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? C.accent : 'rgba(29,26,22,0.22)';
    ctx.fill();
  });
  rrect(ctx, 168, 18, 440, 40, 20);
  ctx.fillStyle = C.bg;
  ctx.fill();
  put(ctx, path, 192, 44, { font: label(400, 20), color: C.inkSoft });
}

function skeleton(ctx: Ctx) {
  ctx.fillStyle = 'rgba(29,26,22,0.07)';
  const bar = (x: number, y: number, w: number, h: number) => {
    rrect(ctx, x, y, w, h, h / 2);
    ctx.fill();
  };
  bar(44, 112, 80, 36);
  bar(560, 120, 90, 20);
  bar(680, 120, 70, 20);
  bar(780, 120, 110, 20);
  bar(44, 210, 560, 70);
  bar(44, 300, 380, 70);
  bar(44, 410, 330, 26);
  bar(44, 470, 200, 58);
  bar(700, 190, 250, 380);
}

function navRow(ctx: Ctx) {
  rrect(ctx, 44, 106, 78, 40, 20);
  ctx.fillStyle = C.ink;
  ctx.fill();
  put(ctx, 'LLT', 83, 134, { font: display(800, 22), color: C.bg, align: 'center' });
  ['Sobre mí', 'Casos', 'Trayectoria', 'Stack'].forEach((s, i) => {
    put(ctx, s, 540 + [0, 118, 216, 350][i], 134, { font: body(500, 20), color: C.inkSoft });
  });
}

function drawScreenContent(ctx: Ctx, name: ScreenName, data?: CaseData) {
  if (name === 'hero') {
    navRow(ctx);
    const line1 = 'Luis Lezcano';
    const z = fit(ctx, line1, 600, 800, 104, 60, -0.045);
    put(ctx, line1, 44, 290, { font: display(800, z), color: C.ink, ls: -0.045 * z });
    put(ctx, 'Tirado', 44, 290 + z * 0.98, { font: display(800, z), color: C.ink, ls: -0.045 * z });
    put(ctx, 'Programador Full Stack Jr · VTEX IO + React', 46, 432, { font: display(600, 26), color: C.inkSoft, ls: -0.5 });
    pill(ctx, 'Ver casos', 44, 470, { h: 60, px: 34, fill: C.accentStrong, color: C.surface, font: display(700, 24) });
    pill(ctx, 'Escríbeme', 230, 470, { h: 60, px: 30, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: display(700, 24) });
    rrect(ctx, 44, 552, 348, 44, 22);
    ctx.fillStyle = C.bg;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(70, 574, 7, 0, Math.PI * 2);
    ctx.fillStyle = C.olive;
    ctx.fill();
    put(ctx, 'Abierto a oportunidades', 90, 581, { font: body(600, 20), color: C.ink });
    avatar(ctx, 700, 176, 260, 410);
    return;
  }

  if (name === 'about') {
    navRow(ctx);
    const lines = ['Interfaces dinámicas,', 'eficientes y pensadas', 'para quien las usa.'];
    lines.forEach((s, i) => put(ctx, s, 44, 224 + i * 62, { font: display(700, 58), color: i === 2 ? C.accentStrong : C.ink, ls: -2.4 }));
    ctx.fillStyle = 'rgba(29,26,22,0.16)';
    [[44, 428, 520], [44, 462, 470], [44, 496, 330]].forEach(([x, y, w]) => {
      rrect(ctx, x, y, w, 16, 8);
      ctx.fill();
    });
    pill(ctx, 'Ing. de Sistemas', 44, 544, { h: 40, px: 18, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: label(400, 18) });
    avatar(ctx, 740, 190, 220, 390);
    return;
  }

  if (name === 'case') {
    const d = data ?? { title: 'Caso', mark: 'cart' as MarkKind, year: '', stack: [] };
    put(ctx, d.year, 44, 140, { font: label(400, 22), color: C.inkSoft });
    rrect(ctx, 800, 104, 148, 148, 38);
    ctx.fillStyle = C.ink;
    ctx.fill();
    glyph(ctx, d.mark, 800, 104, 148, C.bg);
    const z0 = 76;
    const lines = wrap(ctx, d.title, 700, display(800, z0), -0.04 * z0).slice(0, 3);
    const z = lines.length > 2 ? 58 : z0;
    lines.forEach((s, i) => put(ctx, s, 44, 232 + i * z * 1.02, { font: display(800, z), color: C.ink, ls: -0.04 * z }));
    let x = 44;
    const y = 232 + lines.length * z * 1.02 + 30;
    d.stack.slice(0, 4).forEach((s) => {
      x += pill(ctx, s, x, y, { h: 42, px: 18, stroke: 'rgba(29,26,22,0.35)', color: C.ink, font: label(400, 19) }) + 10;
    });
    ctx.fillStyle = 'rgba(29,26,22,0.14)';
    [[44, 520, 560], [44, 554, 420]].forEach(([bx, by, bw]) => {
      rrect(ctx, bx, by, bw, 16, 8);
      ctx.fill();
    });
    pill(ctx, 'Ver el caso  →', 700, 524, { h: 58, px: 30, fill: C.ink, color: C.bg, font: display(700, 22) });
    return;
  }

  if (name === 'contact') {
    put(ctx, 'Nuevo mensaje', 44, 168, { font: display(700, 56), color: C.ink, ls: -2 });
    const field = (x: number, y: number, w: number, h: number, name: string, ph: string) => {
      put(ctx, name, x, y - 12, { font: label(400, 17), color: C.inkSoft });
      rrect(ctx, x, y, w, h, 14);
      ctx.fillStyle = C.bg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(29,26,22,0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
      put(ctx, ph, x + 20, y + 40, { font: body(500, 22), color: 'rgba(90,82,72,0.7)' });
    };
    field(44, 236, 430, 62, 'Tu nombre', 'Ana Reclutadora');
    field(500, 236, 444, 62, 'Tu correo', 'ana@empresa.com');
    field(44, 346, 900, 140, 'Mensaje', 'Hola Luis, me gustaría hablar contigo…');
    pill(ctx, 'Enviar mensaje', 44, 520, { h: 62, px: 36, fill: C.accentStrong, color: C.surface, font: display(700, 26) });
    return;
  }

  // sent
  ctx.beginPath();
  ctx.arc(512, 270, 86, 0, Math.PI * 2);
  ctx.fillStyle = C.olive;
  ctx.fill();
  ctx.strokeStyle = C.surface;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(470, 272);
  ctx.lineTo(502, 304);
  ctx.lineTo(558, 240);
  ctx.stroke();
  put(ctx, 'Mensaje enviado', 512, 442, { font: display(700, 62), color: C.ink, ls: -2.4, align: 'center' });
  put(ctx, 'Te respondo al correo que dejaste.', 512, 494, { font: body(500, 26), color: C.inkSoft, align: 'center' });
}

const PATHS: Record<ScreenName, string> = {
  hero: '/inicio',
  about: '/sobre-mi',
  case: '/casos',
  contact: '/contacto',
  sent: '/contacto/enviado',
};

function paintScreen(ctx: Ctx, name: ScreenName, data: CaseData | undefined, p: number) {
  base(ctx, C.surface);
  chrome(ctx, name === 'case' && data ? `/casos/${data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}` : PATHS[name]);
  if (p >= 1) {
    drawScreenContent(ctx, name, data);
    return;
  }
  const reveal = smooth(0.12, 1, p);
  const edge = BAR + (CH - BAR) * reveal;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, edge, CW, CH - edge);
  ctx.clip();
  skeleton(ctx);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, CW, edge);
  ctx.clip();
  drawScreenContent(ctx, name, data);
  ctx.restore();
  if (reveal > 0.01 && reveal < 0.995) {
    ctx.fillStyle = C.accent;
    ctx.fillRect(0, Math.min(edge, CH - 4) - 2, CW, 4);
  }
}

/* ---------- Sombra que una placa proyecta sobre la de abajo (recortada a la placa) ---------- */
function makeCastShadow() {
  const { c, ctx, tex } = makeCanvas(512, 328);
  ctx.clearRect(0, 0, 512, 328);
  ctx.save();
  ctx.shadowColor = 'rgba(29,26,22,0.85)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetX = 700 + 26;
  ctx.shadowOffsetY = 20;
  rrect(ctx, -700 + 18, 14, 476, 300, 22);
  ctx.fillStyle = '#000';
  ctx.fill();
  ctx.restore();
  ctx.globalCompositeOperation = 'destination-in';
  rrect(ctx, 0, 0, 512, 328, 18);
  ctx.fillStyle = '#000';
  ctx.fill();
  tex.needsUpdate = true;
  return { c, tex };
}

function makeGroundShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 126);
  g.addColorStop(0, 'rgba(29,26,22,0.5)');
  g.addColorStop(0.55, 'rgba(29,26,22,0.2)');
  g.addColorStop(1, 'rgba(29,26,22,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

function plateShape() {
  const s = new Shape();
  const x = -W / 2;
  const y = -D / 2;
  const r = CORNER;
  s.moveTo(x + r, y);
  s.lineTo(x + W - r, y);
  s.quadraticCurveTo(x + W, y, x + W, y + r);
  s.lineTo(x + W, y + D - r);
  s.quadraticCurveTo(x + W, y + D, x + W - r, y + D);
  s.lineTo(x + r, y + D);
  s.quadraticCurveTo(x, y + D, x, y + D - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* ---------- La ventana ---------- */
function buildWindow() {
  const slabGeo = new ExtrudeGeometry(plateShape(), { depth: T, bevelEnabled: false, curveSegments: 10 });
  slabGeo.rotateX(-Math.PI / 2); // la placa queda tumbada: su cara superior está en y = T
  const faceGeo = new PlaneGeometry(W, D);
  faceGeo.rotateX(-Math.PI / 2);

  const textures = Array.from({ length: LAYER_COUNT }, () => makeCanvas());
  const cast = makeCastShadow();

  const root = new Group();
  const stack = new Group();
  root.add(stack);

  const layers = textures.map((tx, i) => {
    const group = new Group();
    const slab = new Mesh(slabGeo, new MeshStandardMaterial({ color: new Color(SIDE[i]), roughness: 0.88, metalness: 0 }));
    group.add(slab);

    const face = new Mesh(faceGeo, new MeshBasicMaterial({ map: tx.tex, transparent: true }));
    face.position.y = T + 0.0008;
    face.renderOrder = 10 * i + 1;
    group.add(face);

    let shade: MeshBasicMaterial | null = null;
    if (i < LAYER_COUNT - 1) {
      // sombra de la placa de arriba, dibujada sobre esta
      shade = new MeshBasicMaterial({ map: cast.tex, transparent: true, opacity: 0, depthWrite: false });
      const m = new Mesh(faceGeo, shade);
      m.position.y = T + 0.0016;
      m.renderOrder = 10 * i + 2;
      group.add(m);
    }
    stack.add(group);
    return { group, face, tx, shade };
  });

  const ground = new Mesh(
    new PlaneGeometry(W * 1.8, D * 2),
    new MeshBasicMaterial({ map: makeGroundShadow(), transparent: true, depthWrite: false }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.renderOrder = -1;
  root.add(ground);

  return { root, stack, layers, ground };
}

/* ---------- Escena ---------- */
export async function initScene(): Promise<boolean> {
  const host = document.getElementById('scene');
  const canvas = document.getElementById('scene-canvas') as HTMLCanvasElement | null;
  if (!host || !canvas) return false;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    document.documentElement.classList.add('no-webgl');
    return false;
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);

  const rootStyle = getComputedStyle(document.documentElement);
  const bodyStyle = getComputedStyle(document.body);
  const fromVar = (name: string, fallback: string) => {
    const v = (bodyStyle.getPropertyValue(name) || rootStyle.getPropertyValue(name)).trim();
    return v || fallback;
  };
  FONT_DISPLAY = fromVar('--font-display', FONT_DISPLAY);
  FONT_BODY = fromVar('--font-body', FONT_BODY);
  FONT_LABEL = fromVar('--font-label', FONT_LABEL);
  C.bg = fromVar('--bg', C.bg);
  C.surface = fromVar('--surface', C.surface);
  C.sand = fromVar('--sand', C.sand);
  C.sandDeep = fromVar('--sand-deep', C.sandDeep);
  C.ink = fromVar('--ink', C.ink);
  C.inkSoft = fromVar('--ink-soft', C.inkSoft);
  C.accent = fromVar('--accent', C.accent);
  C.accentStrong = fromVar('--accent-strong', C.accentStrong);
  C.olive = fromVar('--olive', C.olive);

  try {
    await Promise.all([
      document.fonts.load(`800 100px ${FONT_DISPLAY}`),
      document.fonts.load(`700 60px ${FONT_DISPLAY}`),
      document.fonts.load(`600 26px ${FONT_DISPLAY}`),
      document.fonts.load(`500 22px ${FONT_BODY}`),
      document.fonts.load(`400 20px ${FONT_LABEL}`),
    ]);
  } catch {
    /* las fuentes de respaldo bastan */
  }

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, -4000, 4000);
  camera.position.set(0, 420, 1000);
  camera.lookAt(0, 0, 0);

  scene.add(new HemisphereLight(0xffffff, 0xd8cdb8, 1.5));
  scene.add(new AmbientLight(0xffffff, 0.3));
  const sun = new DirectionalLight(0xfff3e4, 2.4);
  sun.position.set(-420, 760, 620);
  scene.add(sun);

  const win = buildWindow();
  scene.add(win.root);

  // Capas fijas: se dibujan una sola vez
  drawStructure(win.layers[0].tx.ctx);
  drawStyles(win.layers[1].tx.ctx);
  drawComponents(win.layers[2].tx.ctx);
  win.layers.slice(0, 3).forEach((l) => (l.tx.tex.needsUpdate = true));

  const cases: CaseData[] = Array.from(document.querySelectorAll<HTMLElement>('[data-card]')).map((el) => ({
    title: el.dataset.title ?? '',
    mark: (el.dataset.mark ?? 'cart') as MarkKind,
    year: el.dataset.year ?? '',
    stack: (el.dataset.stack ?? '').split('|').filter(Boolean),
  }));

  // Etiquetas de capa (DOM, nítidas) que siguen a cada placa
  const tags = TAGS.map((t) => {
    const el = document.createElement('div');
    el.className = 'scene__tag';
    el.innerHTML = `<span><b>${t.k}</b>${t.t}</span>`;
    host.appendChild(el);
    return { el, w: 0 };
  });

  let vw = 0;
  let vh = 0;
  const resize = () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    renderer.setSize(vw, vh, false);
    camera.left = -vw / 2;
    camera.right = vw / 2;
    camera.top = vh / 2;
    camera.bottom = -vh / 2;
    camera.updateProjectionMatrix();
    tags.forEach((t) => (t.w = 0));
  };
  resize();
  window.addEventListener('resize', resize);

  const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-stage]'));

  const s = { x: vw * 0.7, y: vh * 0.5, size: 0, spread: 0.4, ry: -0.5, rx: 0, hover: 0, kick: 0, pulse: 0 };
  let started = false;
  let startTime = 0;
  let messageSent = false;
  let screenKey = '';
  let paintAt = 0;
  let lastP = -1;
  let curName: ScreenName = 'hero';
  let curCase: CaseData | undefined;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, px: -9999, py: -9999 };

  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / vw) * 2 - 1;
      pointer.y = (e.clientY / vh) * 2 - 1;
      pointer.px = e.clientX;
      pointer.py = e.clientY;
    },
    { passive: true },
  );
  window.addEventListener('mensaje:enviado', () => {
    messageSent = true;
    s.pulse = 1;
  });
  window.addEventListener('mensaje:reabrir', () => (messageSent = false));

  const pick = () => {
    let best: HTMLElement | null = null;
    let bestD = Infinity;
    let bestRect: DOMRect | null = null;
    for (const el of slots) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const d = Math.abs(r.top + r.height / 2 - vh / 2);
      if (d < bestD && r.bottom > 0 && r.top < vh) {
        best = el;
        bestD = d;
        bestRect = r;
      }
    }
    return best && bestRect ? { el: best, rect: bestRect } : null;
  };

  const v3 = new Vector3();
  let last = performance.now();
  const lambdaPos = reduced ? 1000 : 5.5;
  const lambdaSpread = reduced ? 1000 : 3.4;

  const frame = (now: number) => {
    requestAnimationFrame(frame);
    if (document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const target = pick();
    let pose: Pose = { spread: 0.4, ry: -0.5, rx: 0, size: 0.9, screen: 'hero', caseIdx: 0, tags: false, hidden: true };
    let tx = s.x;
    let ty = s.y;
    let tsize = 0;
    if (target) {
      pose = readPose(target.el);
      const px = Math.min(target.rect.width / 1.2, target.rect.height / 1.3);
      tsize = pose.hidden ? 0 : px * pose.size;
      tsize = Math.min(tsize, target.rect.width / 1.14, (vw - 16) / 1.25);
      const half = tsize * 0.62;
      tx = clamp(target.rect.left + target.rect.width / 2, half, vw - half);
      // En vertical sigue a su hueco aunque salga de pantalla: así no se queda tapando el contenido que sí se desplaza
      ty = target.rect.top + target.rect.height / 2;
    }

    if (!started) {
      started = true;
      startTime = now;
      s.x = tx;
      s.y = ty;
      if (reduced) {
        s.size = tsize;
        s.spread = pose.spread;
        s.ry = pose.ry;
      }
      host.classList.add('is-ready');
      document.documentElement.dataset.scene = 'ready';
    }
    const t = (now - startTime) / 1000;

    // Pantalla activa y su repintado
    const name: ScreenName = messageSent ? 'sent' : pose.screen;
    const data = name === 'case' ? cases[Math.min(pose.caseIdx, Math.max(0, cases.length - 1))] : undefined;
    const key = `${name}:${name === 'case' ? pose.caseIdx : 0}`;
    if (key !== screenKey) {
      const first = screenKey === '';
      screenKey = key;
      curName = name;
      curCase = data;
      paintAt = first && !reduced ? now + 1150 : now;
      lastP = -1;
      if (!first && !reduced && name !== 'sent') s.kick = 1;
    }
    const paintMs = curName === 'sent' ? 520 : 1000;
    const p = reduced ? 1 : clamp((now - paintAt) / paintMs);
    if (p !== lastP) {
      paintScreen(win.layers[LAYER_COUNT - 1].tx.ctx, curName, curCase, p);
      win.layers[LAYER_COUNT - 1].tx.tex.needsUpdate = true;
      lastP = p;
    }

    // Separación de capas: la pose manda; el cursor encima las abre un poco más
    const dx = pointer.px - s.x;
    const dy = pointer.py - s.y;
    const near = !reduced && !messageSent && s.size > 80 && Math.hypot(dx, dy) < s.size * 0.7;
    s.hover = damp(s.hover, near ? 1 : 0, 6, dt);
    s.kick = damp(s.kick, 0, 3.2, dt);
    s.pulse = damp(s.pulse, 0, 5, dt);
    const spreadTarget = messageSent ? 0 : pose.spread + s.hover * 0.4 + s.kick * 0.3;

    s.x = damp(s.x, tx, lambdaPos, dt);
    s.y = damp(s.y, ty, lambdaPos, dt);
    s.size = damp(s.size, tsize, lambdaPos * 0.8, dt);
    s.spread = damp(s.spread, spreadTarget, lambdaSpread, dt);
    s.ry = damp(s.ry, pose.ry, lambdaSpread, dt);
    s.rx = damp(s.rx, pose.rx, lambdaSpread, dt);
    pointer.sx = damp(pointer.sx, reduced ? 0 : pointer.x, 4, dt);
    pointer.sy = damp(pointer.sy, reduced ? 0 : pointer.y, 4, dt);

    // Pose del conjunto
    const root = win.root;
    root.scale.setScalar(Math.max(s.size * (1 + 0.05 * s.pulse), 0.0001));
    root.visible = s.size > 0.5;
    const bob = reduced ? 0 : Math.sin(t * 0.9) * 0.012 * s.size;
    root.position.set(s.x - vw / 2, -(s.y - vh / 2) + bob, 0);
    root.rotation.y = s.ry + pointer.sx * 0.22 + (reduced ? 0 : Math.sin(t * 0.5) * 0.025);
    root.rotation.x = BASE_TILT + s.rx + pointer.sy * 0.08;

    const spread = Math.max(0, s.spread);
    const pitch = T + TOUCH + spread * GAP_OPEN;
    const centerY = ((LAYER_COUNT - 1) * pitch + T) / 2;
    win.stack.position.y = -centerY;
    win.ground.position.y = -centerY - 0.05;
    const gs = 0.62 + 0.38 * smooth(0, 1, spread);
    win.ground.scale.set(gs, gs, 1);
    (win.ground.material as MeshBasicMaterial).opacity = 0.5 + 0.4 * smooth(0, 1, spread);

    win.layers.forEach((l, i) => {
      const arrive = reduced ? 1 : easeOutExpo(clamp((t - 0.12 - i * 0.13) / 1.15));
      l.group.position.y = i * pitch + (1 - arrive) * (1.1 + i * 0.3);
      if (l.shade) l.shade.opacity = clamp(spread, 0, 1) * 0.34 * arrive;
    });

    // Etiquetas: siguen el borde derecho de cada placa y aparecen cuando la ventana se abre
    root.updateMatrixWorld(true);
    const tagOpacity = smooth(0.8, 1.0, spread) * (root.visible && pose.tags ? 1 : 0);
    tags.forEach((tg, i) => {
      if (tagOpacity < 0.02) {
        if (tg.el.style.opacity !== '0') tg.el.style.opacity = '0';
        return;
      }
      if (!tg.w) tg.w = tg.el.offsetWidth;
      v3.set(W / 2 + 0.012, T / 2, 0);
      win.layers[i].group.localToWorld(v3);
      v3.project(camera);
      const x = Math.min((v3.x * 0.5 + 0.5) * vw + 2, vw - 24 - tg.w);
      const y = (-v3.y * 0.5 + 0.5) * vh;
      tg.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translateY(-50%)`;
      tg.el.style.opacity = String(tagOpacity.toFixed(2));
    });

    renderer.render(scene, camera);
  };
  requestAnimationFrame(frame);
  return true;
}
