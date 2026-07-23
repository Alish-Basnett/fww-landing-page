'use client';

/*
 * <GlobalMap> — "The Network Is Awake".
 *
 * A live financial mission-control terminal rendered on a single <canvas> 2D.
 * No assets, no npm deps — the whole world is generated at runtime from an
 * embedded lon/lat coastline polygon set, stippled into a dot-matrix world via
 * an equirectangular projection and point-in-polygon sampling.
 *
 * Real continents · great-circle-flavoured corridors with comet packets +
 * fading trails + arrival blooms · gently breathing city nodes · a graticule,
 * aurora and grain for depth · cursor parallax + autonomous drift.
 *
 * HONESTY: every rate surfaced (arrival chips + node tooltips) comes straight
 * from useRates()/lib/fx — never invented. The whole map is labelled
 * "Illustrative" by the section caption.
 *
 * PERFORMANCE: one shared rAF (via onFrame from lib/motion); a prebuilt static
 * offscreen layer (dots + graticule) blitted each frame; IntersectionObserver
 * pauses ALL work offscreen; ≤5 concurrent packets. Under prefers-reduced-motion
 * it paints one fully-drawn static frame — zero animation, zero layout shift.
 */

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { useRates } from './RatesProvider';
import { formatRate, type Rates } from '@/lib/fx';
import { onFrame, prefersReducedMotion } from '@/lib/motion';
import styles from './GlobalReach.module.css';

/* ── Palette (mirrors the CSS tokens; canvas needs literal colours) ───────── */
const C = {
  accent: '#1487cf', // --color-accent
  nodeHot: '#7cc4ff', // --node-hot (inbound comets / arrival glow)
  flash: '#eaf6ff', // --arrival-flash
  onDark: '#4aa8e6', // --signal-on-dark
  dot: '243,242,242', // paper, used as rgba(...,a) for the land field
  graticule: '20,135,207', // accent, used at ~6% for the lat/long grid
  label: '#c9d0d6',
};

/* ── Projection bounds (equirectangular) ─────────────────────────────────── */
const LON_MIN = -140;
const LON_MAX = 185;
const LAT_MAX = 74;
const LAT_MIN = -54;
const LON_SPAN = LON_MAX - LON_MIN;
const LAT_SPAN = LAT_MAX - LAT_MIN;
const PROJ_ASPECT = LON_SPAN / LAT_SPAN;

const fx = (lon: number) => (lon - LON_MIN) / LON_SPAN; // 0..1
const fy = (lat: number) => (LAT_MAX - lat) / LAT_SPAN; // 0..1

/* ── Cities (real coords) + the currency their corridor surfaces ─────────── */
interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
  ccy: string;
  home?: boolean;
}
const CITIES: City[] = [
  { id: 'London', name: 'London', lat: 51.5, lon: -0.1, ccy: 'GBP' },
  { id: 'NewYork', name: 'New York', lat: 40.7, lon: -74.0, ccy: 'USD' },
  { id: 'LosAngeles', name: 'Los Angeles', lat: 34.0, lon: -118.2, ccy: 'USD' },
  { id: 'Frankfurt', name: 'Frankfurt', lat: 50.1, lon: 8.7, ccy: 'EUR' },
  { id: 'Dubai', name: 'Dubai', lat: 25.2, lon: 55.3, ccy: 'AED' },
  { id: 'Mumbai', name: 'Mumbai', lat: 19.0, lon: 72.9, ccy: 'INR' },
  { id: 'Singapore', name: 'Singapore', lat: 1.35, lon: 103.8, ccy: 'SGD' },
  { id: 'HongKong', name: 'Hong Kong', lat: 22.3, lon: 114.2, ccy: 'HKD' },
  { id: 'Tokyo', name: 'Tokyo', lat: 35.7, lon: 139.7, ccy: 'JPY' },
  { id: 'Manila', name: 'Manila', lat: 14.6, lon: 121.0, ccy: 'PHP' },
  { id: 'Sydney', name: 'Sydney', lat: -33.9, lon: 151.2, ccy: 'AUD' },
  { id: 'Melbourne', name: 'Melbourne', lat: -37.8, lon: 145.0, ccy: 'AUD', home: true },
  { id: 'Auckland', name: 'Auckland', lat: -36.8, lon: 174.8, ccy: 'NZD' },
  { id: 'Johannesburg', name: 'Johannesburg', lat: -26.2, lon: 28.0, ccy: 'ZAR' },
];
const CITY = Object.fromEntries(CITIES.map((c) => [c.id, c])) as Record<string, City>;

/* ~40%+ of corridors touch Melbourne (the true HQ) — to and from Australia,
 * and between the wider 100+ country network. */
const ROUTES: [string, string][] = [
  ['Melbourne', 'London'],
  ['Melbourne', 'Singapore'],
  ['Melbourne', 'HongKong'],
  ['Melbourne', 'LosAngeles'],
  ['Melbourne', 'Auckland'],
  ['Melbourne', 'Dubai'],
  ['London', 'NewYork'],
  ['NewYork', 'Frankfurt'],
  ['Singapore', 'Mumbai'],
  ['Dubai', 'Mumbai'],
  ['HongKong', 'Tokyo'],
  ['Johannesburg', 'London'],
  ['Tokyo', 'Sydney'],
  ['Manila', 'Sydney'],
];

/* Below this width we cull to the home node + a few majors (spec: ≤6 + home). */
const SMALL_W = 380;
const MAJORS = new Set(['Melbourne', 'London', 'NewYork', 'Singapore', 'HongKong', 'Tokyo', 'Dubai']);

/* ── Coastline polygons (lon/lat) — simplified but recognisable ───────────── */
type Ring = [number, number][];
const POLYS: Ring[] = [
  // North America
  [
    [-168, 65], [-160, 71], [-140, 70], [-125, 70], [-100, 68], [-85, 68], [-80, 62],
    [-64, 60], [-56, 52], [-66, 45], [-70, 42], [-75, 37], [-81, 31], [-80, 25], [-84, 30],
    [-90, 29], [-97, 26], [-97, 22], [-95, 18], [-105, 20], [-112, 24], [-114, 30],
    [-120, 34], [-124, 40], [-124, 48], [-130, 54], [-140, 59], [-150, 60], [-160, 58], [-165, 60],
  ],
  // South America
  [
    [-80, 8], [-77, 1], [-81, -5], [-70, -18], [-70, -30], [-73, -42], [-74, -52], [-68, -55],
    [-64, -50], [-62, -40], [-57, -35], [-48, -28], [-40, -22], [-35, -8], [-44, -2], [-50, 0],
    [-52, 5], [-62, 10], [-72, 11], [-77, 8],
  ],
  // Africa
  [
    [-6, 36], [10, 37], [20, 32], [32, 31], [34, 28], [43, 12], [51, 12], [48, 4], [41, -2],
    [40, -15], [35, -22], [32, -26], [28, -33], [20, -35], [16, -29], [12, -18], [9, -1],
    [9, 4], [3, 6], [-8, 5], [-13, 8], [-17, 15], [-16, 21], [-10, 28], [-9, 32],
  ],
  // Europe (west + central)
  [
    [-9, 44], [-9, 37], [-5, 36], [0, 38], [4, 43], [8, 44], [13, 45], [17, 41], [20, 40],
    [24, 41], [28, 44], [30, 48], [32, 54], [28, 58], [24, 58], [18, 54], [12, 54], [7, 53],
    [3, 50], [-2, 48], [-2, 44],
  ],
  // Great Britain
  [
    [-5, 58], [-3, 58], [-2, 56], [0, 53], [1, 51], [-1, 50], [-5, 50], [-5, 54], [-6, 55],
  ],
  // Ireland
  [
    [-10, 55], [-6, 55], [-6, 52], [-10, 52],
  ],
  // Scandinavia
  [
    [5, 58], [5, 61], [7, 63], [11, 64], [14, 68], [20, 70], [25, 71], [28, 70], [24, 65],
    [21, 63], [17, 60], [12, 58], [10, 59],
  ],
  // Northern Asia (Russia + Central Asia + China + Korea)
  [
    [30, 55], [40, 55], [50, 52], [60, 55], [70, 55], [80, 58], [95, 60], [110, 60], [125, 62],
    [140, 66], [155, 68], [170, 66], [178, 65], [170, 60], [160, 58], [155, 52], [140, 50],
    [135, 46], [130, 42], [122, 40], [121, 38], [120, 34], [122, 30], [118, 24], [110, 21],
    [108, 22], [103, 22], [98, 24], [95, 27], [88, 27], [80, 30], [75, 36], [70, 38], [60, 40],
    [52, 42], [48, 46], [45, 48], [40, 48], [35, 50],
  ],
  // Arabian peninsula (Middle East)
  [
    [34, 28], [38, 30], [43, 30], [48, 30], [50, 27], [56, 26], [59, 22], [57, 18], [52, 15],
    [45, 13], [43, 17], [42, 22], [39, 21], [37, 25], [35, 28],
  ],
  // India (subcontinent)
  [
    [68, 24], [70, 21], [73, 18], [74, 15], [76, 11], [77, 8], [80, 13], [82, 17], [87, 21],
    [89, 22], [88, 26], [84, 27], [78, 29], [74, 32], [71, 28],
  ],
  // SE Asia mainland + Malay peninsula (Singapore at the tip)
  [
    [98, 16], [100, 20], [103, 22], [106, 21], [108, 16], [109, 11], [106, 9], [104, 3],
    [104, 1], [103, 1], [101, 3], [100, 8], [99, 12], [98, 14],
  ],
  // Sumatra
  [
    [95, 5], [99, 3], [104, -2], [106, -6], [102, -5], [98, 0],
  ],
  // Borneo
  [
    [109, 2], [117, 4], [119, -1], [116, -4], [110, -3], [108, 0],
  ],
  // Java
  [
    [105, -6], [114, -8], [112, -8.5], [106, -7],
  ],
  // Philippines
  [
    [120, 18], [122, 14], [126, 9], [122, 6], [120, 10], [120, 14],
  ],
  // Japan
  [
    [130, 33], [135, 34], [140, 36], [141, 40], [141, 43], [144, 43], [142, 39], [140, 35],
    [137, 34], [132, 33],
  ],
  // Australia
  [
    [114, -22], [114, -26], [115, -32], [118, -35], [123, -34], [129, -32], [135, -34],
    [138, -35], [140, -38], [147, -38], [150, -37], [153, -32], [153, -28], [153, -25],
    [149, -21], [146, -19], [145, -15], [142, -11], [139, -17], [136, -12], [132, -11],
    [127, -14], [122, -18],
  ],
  // New Zealand — North Island
  [
    [173, -35], [176, -38], [178, -38], [175, -41], [173, -40], [174, -36],
  ],
  // New Zealand — South Island
  [
    [167, -45], [171, -44], [174, -41], [172, -46], [168, -47], [166, -45],
  ],
];

function pip(lon: number, lat: number, pg: Ring): boolean {
  let ins = false;
  for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) {
    const xi = pg[i][0], yi = pg[i][1], xj = pg[j][0], yj = pg[j][1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
}
function onLand(lon: number, lat: number): boolean {
  for (let k = 0; k < POLYS.length; k++) if (pip(lon, lat, POLYS[k])) return true;
  return false;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/* Contain-fit the projection inside the (possibly squarer) box, letterboxed. */
function fitBox(w: number, h: number) {
  const boxAspect = w / h;
  let mapW: number, mapH: number;
  if (boxAspect > PROJ_ASPECT) {
    mapH = h;
    mapW = h * PROJ_ASPECT;
  } else {
    mapW = w;
    mapH = w / PROJ_ASPECT;
  }
  return { mapW, mapH, ox: (w - mapW) / 2, oy: (h - mapH) / 2 };
}

interface Dot { x: number; y: number; s: number; a: number }
interface Arc {
  route: [string, string];
  ax: number; ay: number; bx: number; by: number; cx: number; cy: number;
  len: number; touchesHome: boolean;
}
interface Packet { arc: number; dir: number; t0: number; dur: number }
interface Flash { x: number; y: number; t0: number }
interface Chip { x: number; y: number; text: string; t0: number }

const rateChip = (ccy: string, rates: Rates) =>
  ccy === 'AUD' ? 'AUD · base' : `AUD→${ccy} ${formatRate(rates[ccy] ?? 1)}`;

export function GlobalMap() {
  const { rates } = useRates();
  const ratesRef = useRef(rates);
  ratesRef.current = rates;

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [box, setBox] = useState({ w: 0, h: 0 });
  const [small, setSmall] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  activeRef.current = active;

  const overlayCities = useMemo(
    () => (small ? CITIES.filter((c) => MAJORS.has(c.id)) : CITIES),
    [small]
  );

  const clearActive = useCallback(
    (id: string) => setActive((a) => (a === id ? null : a)),
    []
  );

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    let W = 0, H = 0;
    let cities: City[] = CITIES;
    let routes: [string, string][] = ROUTES;
    const cityPx = new Map<string, { x: number; y: number }>();
    let arcs: Arc[] = [];
    let statik: HTMLCanvasElement | null = null;

    const packets: Packet[] = [];
    const flashes: Flash[] = [];
    const chips: Chip[] = [];
    let nextSpawn = 0;
    let igniteStart = 0;

    // Pointer parallax target (‑0.5..0.5), eased toward each frame.
    let ptrX = 0, ptrY = 0, curX = 0, curY = 0;

    /* ── Build geometry for the current size ─────────────────────────────── */
    function build() {
      const rect = wrap!.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      const isSmall = W < SMALL_W;

      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);

      cities = isSmall ? CITIES.filter((c) => MAJORS.has(c.id)) : CITIES;
      const ids = new Set(cities.map((c) => c.id));
      routes = isSmall ? ROUTES.filter((r) => ids.has(r[0]) && ids.has(r[1])) : ROUTES;

      const { mapW, mapH, ox, oy } = fitBox(W, H);
      const px = (lon: number) => ox + fx(lon) * mapW;
      const py = (lat: number) => oy + fy(lat) * mapH;

      cityPx.clear();
      cities.forEach((c) => cityPx.set(c.id, { x: px(c.lon), y: py(c.lat) }));

      // Arcs — control point bowed toward the nearer pole (flight-path feel).
      arcs = routes.map((route) => {
        const A = cityPx.get(route[0])!;
        const B = cityPx.get(route[1])!;
        const mx = (A.x + B.x) / 2;
        const my = (A.y + B.y) / 2;
        const d = Math.hypot(B.x - A.x, B.y - A.y);
        const bow = Math.min(d * 0.28, mapH * 0.34);
        // Bow upward when the route sits in the northern half, downward if south.
        const dir = my < H * 0.52 ? -1 : -0.55;
        return {
          route,
          ax: A.x, ay: A.y, bx: B.x, by: B.y,
          cx: mx, cy: my + bow * dir,
          len: d,
          touchesHome: route[0] === 'Melbourne' || route[1] === 'Melbourne',
        };
      });

      // Static layer: graticule + dot-matrix land.
      const step = Math.max(8.5, mapW / 74);
      const s0 = Math.min(3.2, step * 0.32); // near-equator dot
      statik = document.createElement('canvas');
      statik.width = canvas!.width;
      statik.height = canvas!.height;
      const s = statik.getContext('2d')!;
      s.scale(dpr, dpr);

      // Graticule (meridians every 30°, parallels every 20°).
      s.lineWidth = 0.5;
      s.strokeStyle = `rgba(${C.graticule},0.06)`;
      for (let lon = -120; lon <= 180; lon += 30) {
        const x = px(lon);
        if (x < ox - 1 || x > ox + mapW + 1) continue;
        s.beginPath(); s.moveTo(x, oy); s.lineTo(x, oy + mapH); s.stroke();
      }
      for (let lat = -40; lat <= 60; lat += 20) {
        const y = py(lat);
        if (y < oy - 1 || y > oy + mapH + 1) continue;
        s.beginPath(); s.moveTo(ox, y); s.lineTo(ox + mapW, y); s.stroke();
      }

      // Land dots with a faux-Z depth ramp by |lat|.
      for (let y = oy; y <= oy + mapH; y += step) {
        for (let x = ox; x <= ox + mapW; x += step) {
          const lon = LON_MIN + ((x - ox) / mapW) * LON_SPAN;
          const lat = LAT_MAX - ((y - oy) / mapH) * LAT_SPAN;
          if (!onLand(lon, lat)) continue;
          const pole = clamp01((Math.abs(lat) - 12) / 48); // 0 equator .. 1 poles
          const sz = s0 * (1 - pole * 0.25);
          const a = 0.18 - pole * 0.08;
          s.fillStyle = `rgba(${C.dot},${a.toFixed(3)})`;
          s.fillRect(x - sz / 2, y - sz / 2, sz, sz);
        }
      }
    }

    /* ── Node drawing (shared by animated + static frames) ───────────────── */
    function drawNode(g: CanvasRenderingContext2D, c: City, ignite: number, scanBoost: number, now: number) {
      const p = cityPx.get(c.id);
      if (!p) return;
      const homeBeat = 0.5 + 0.5 * Math.sin((now / 1600) * Math.PI * 2); // 1.6s clock
      const lit = ignite;
      const base = c.home ? 4.6 : 3.4;

      // Heartbeat ring (expanding, on the shared 1.6s beat).
      if (lit > 0.05) {
        const rp = ((now / 1600) % 1);
        g.beginPath();
        g.arc(p.x, p.y, base + rp * 15, 0, Math.PI * 2);
        g.strokeStyle = `rgba(${C.graticule},${(0.5 * (1 - rp) * lit).toFixed(3)})`;
        g.lineWidth = 1;
        g.stroke();
      }

      // Locked ring on the home node.
      if (c.home && lit > 0.05) {
        g.beginPath();
        g.arc(p.x, p.y, base + 6, 0, Math.PI * 2);
        g.strokeStyle = `rgba(${C.graticule},${(0.55 * lit).toFixed(3)})`;
        g.lineWidth = 1;
        g.stroke();
      }

      // Node body + bloom.
      const glow = 0.55 + 0.45 * homeBeat + scanBoost;
      g.save();
      g.shadowColor = C.accent;
      g.shadowBlur = (c.home ? 14 : 9) * lit;
      g.fillStyle = c.home ? C.flash : C.onDark;
      g.globalAlpha = lit;
      const sq = c.home ? 8 : 6;
      g.fillRect(p.x - sq / 2, p.y - sq / 2, sq, sq);
      g.globalAlpha = clamp01(glow) * lit;
      g.fillStyle = C.flash;
      g.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      g.restore();

      // Label.
      if (lit > 0.35) {
        const p2 = cityPx.get(c.id)!;
        g.globalAlpha = (lit - 0.35) / 0.65;
        g.font = `700 ${c.home ? 10 : 9.5}px system-ui, -apple-system, "Segoe UI", sans-serif`;
        g.fillStyle = c.home ? C.onDark : C.label;
        g.textBaseline = 'middle';
        const right = p2.x < W * 0.82;
        g.textAlign = right ? 'left' : 'right';
        const lx = p2.x + (right ? sq / 2 + 6 : -(sq / 2 + 6));
        const text = c.home ? 'MELBOURNE · HOME' : c.name.toUpperCase();
        g.fillText(text, lx, p2.y);
        g.globalAlpha = 1;
      }
    }

    /* ── One animated frame ──────────────────────────────────────────────── */
    function frame(now: number) {
      if (!igniteStart) igniteStart = now;
      const g = ctx!;
      const prog = clamp01((now - igniteStart) / 2000); // 2s network-online reveal

      // Ease parallax + a gentle autonomous drift so it breathes.
      curX += (ptrX - curX) * 0.06;
      curY += (ptrY - curY) * 0.06;
      const driftX = Math.sin(now / 7000) * 4;
      const driftY = Math.cos(now / 9000) * 3;
      const dotOffX = curX * 14 + driftX;
      const dotOffY = curY * 14 + driftY;
      const nodeOffX = curX * 20 + driftX * 1.1;
      const nodeOffY = curY * 20 + driftY * 1.1;

      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);

      // Static land + graticule (dot stratum).
      if (statik) {
        g.globalAlpha = clamp01(prog / 0.25);
        g.drawImage(statik, dotOffX, dotOffY, W, H);
        g.globalAlpha = 1;
      }

      g.save();
      g.translate(nodeOffX, nodeOffY);

      const activeId = activeRef.current;
      const scanX = reduced ? -1 : ((now / 18000) % 1) * W; // scan-sweep

      // Corridors.
      g.lineCap = 'round';
      arcs.forEach((arc, i) => {
        const drawn = clamp01((prog - 0.2 - i * 0.03) / 0.25);
        if (drawn <= 0) return;
        const activeArc = activeId && (arc.route[0] === activeId || arc.route[1] === activeId);
        let alpha = 0.22;
        if (activeId) alpha = activeArc ? 0.7 : 0.1;
        else if (arc.touchesHome) alpha = 0.28;
        alpha *= drawn;

        // Partially-drawn arc on ignition: sample toward the control/end point.
        g.beginPath();
        g.moveTo(arc.ax, arc.ay);
        if (drawn >= 1) {
          g.quadraticCurveTo(arc.cx, arc.cy, arc.bx, arc.by);
        } else {
          const t = drawn;
          const cx = arc.ax + (arc.cx - arc.ax) * t;
          const cy = arc.ay + (arc.cy - arc.ay) * t;
          const ex = (1 - t) * (1 - t) * arc.ax + 2 * (1 - t) * t * arc.cx + t * t * arc.bx;
          const ey = (1 - t) * (1 - t) * arc.ay + 2 * (1 - t) * t * arc.cy + t * t * arc.by;
          g.quadraticCurveTo(cx, cy, ex, ey);
        }
        g.strokeStyle = `rgba(${C.graticule},${alpha.toFixed(3)})`;
        g.lineWidth = 1.1;
        g.stroke();
      });

      // Spawn packets once the network is online.
      if (prog > 0.72 && now > nextSpawn && packets.length < 5 && arcs.length) {
        const arc = Math.floor(Math.random() * arcs.length);
        packets.push({ arc, dir: Math.random() < 0.5 ? 0 : 1, t0: now, dur: 2400 + arcs[arc].len * 3 });
        nextSpawn = now + 620 + Math.random() * 700;
      }

      // Comet packets with fading trails.
      for (let i = packets.length - 1; i >= 0; i--) {
        const pk = packets[i];
        const arc = arcs[pk.arc];
        if (!arc) { packets.splice(i, 1); continue; }
        const raw = (now - pk.t0) / pk.dur;
        if (raw >= 1) {
          // Arrival: bloom + surface the real, disclaimed rate.
          const end = pk.dir ? arc.route[0] : arc.route[1];
          const ep = cityPx.get(end);
          const dest = CITY[end];
          if (ep && dest) {
            flashes.push({ x: ep.x, y: ep.y, t0: now });
            const foreign = CITY[arc.route[0]].ccy !== 'AUD' ? CITY[arc.route[0]] : dest;
            chips.push({ x: ep.x, y: ep.y - 14, text: rateChip(foreign.ccy, ratesRef.current), t0: now });
          }
          packets.splice(i, 1);
          continue;
        }
        const t = easeInOut(clamp01(raw));
        const col = pk.dir ? C.nodeHot : C.accent;
        const trail = [0, 0.05, 0.1, 0.16];
        const sizes = [3.4, 2.6, 2, 1.4];
        const op = [1, 0.55, 0.32, 0.16];
        for (let s = 0; s < trail.length; s++) {
          const tt = pk.dir ? clamp01(t + trail[s]) : clamp01(t - trail[s]);
          const x = (1 - tt) * (1 - tt) * arc.ax + 2 * (1 - tt) * tt * arc.cx + tt * tt * arc.bx;
          const y = (1 - tt) * (1 - tt) * arc.ay + 2 * (1 - tt) * tt * arc.cy + tt * tt * arc.by;
          g.save();
          if (s < 2) { g.shadowColor = col; g.shadowBlur = 8; }
          g.globalAlpha = op[s];
          g.fillStyle = col;
          g.fillRect(x - sizes[s] / 2, y - sizes[s] / 2, sizes[s], sizes[s]);
          g.restore();
        }
      }

      // Nodes.
      cities.forEach((c) => {
        const p = cityPx.get(c.id);
        const ignite = clamp01((prog - 0.42) / 0.3);
        let boost = 0;
        if (p && scanX >= 0) boost = Math.max(0, 0.5 - Math.abs(p.x - scanX) / 40);
        drawNode(g, c, reduced ? 1 : ignite, boost, now);
      });

      // Arrival blooms (fast, ~120ms + fade).
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const age = (now - f.t0) / 520;
        if (age >= 1) { flashes.splice(i, 1); continue; }
        g.save();
        g.globalAlpha = (1 - age) * 0.9;
        g.strokeStyle = C.flash;
        g.lineWidth = 1.4;
        g.beginPath();
        g.arc(f.x, f.y, 3 + age * 16, 0, Math.PI * 2);
        g.stroke();
        if (age < 0.35) {
          g.globalAlpha = (1 - age / 0.35) * 0.8;
          g.fillStyle = C.flash;
          g.beginPath();
          g.arc(f.x, f.y, 4, 0, Math.PI * 2);
          g.fill();
        }
        g.restore();
      }

      // Rate chips (real values delivered by the arriving packet).
      for (let i = chips.length - 1; i >= 0; i--) {
        const ch = chips[i];
        const age = (now - ch.t0) / 1200;
        if (age >= 1) { chips.splice(i, 1); continue; }
        g.save();
        g.globalAlpha = (1 - age) * 0.95;
        g.font = '700 10px system-ui, -apple-system, "Segoe UI", sans-serif';
        g.fillStyle = C.nodeHot;
        g.textAlign = 'center';
        g.textBaseline = 'bottom';
        g.fillText(ch.text, ch.x, ch.y - age * 8);
        g.restore();
      }

      // Scan-sweep line.
      if (scanX >= 0) {
        g.save();
        g.globalAlpha = 0.12;
        g.strokeStyle = C.accent;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(scanX, 0);
        g.lineTo(scanX, H);
        g.stroke();
        g.restore();
      }

      g.restore();
    }

    /* ── Static frame (reduced motion) ───────────────────────────────────── */
    function drawStatic() {
      const g = ctx!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      if (statik) g.drawImage(statik, 0, 0, W, H);

      // All corridors solid.
      g.lineCap = 'round';
      arcs.forEach((arc) => {
        g.beginPath();
        g.moveTo(arc.ax, arc.ay);
        g.quadraticCurveTo(arc.cx, arc.cy, arc.bx, arc.by);
        g.strokeStyle = `rgba(${C.graticule},${arc.touchesHome ? 0.34 : 0.26})`;
        g.lineWidth = 1.1;
        g.stroke();
      });

      // All nodes lit.
      cities.forEach((c) => drawNode(g, c, 1, 0, 0));

      // One representative rate chip per region (real, disclaimed figures).
      const reps = ['London', 'NewYork', 'Dubai', 'Singapore', 'Tokyo', 'Johannesburg'];
      g.font = '700 10px system-ui, -apple-system, "Segoe UI", sans-serif';
      g.fillStyle = C.nodeHot;
      g.textAlign = 'center';
      g.textBaseline = 'bottom';
      reps.forEach((id) => {
        const c = CITY[id];
        const p = cityPx.get(id);
        if (c && p && cities.includes(c)) g.fillText(rateChip(c.ccy, ratesRef.current), p.x, p.y - 12);
      });
    }

    /* ── Wiring ──────────────────────────────────────────────────────────── */
    let unsub: (() => void) | null = null;
    let visible = false;

    const start = () => {
      if (unsub || reduced) return;
      igniteStart = 0;
      unsub = onFrame(frame);
    };
    const stop = () => { if (unsub) { unsub(); unsub = null; } };

    const rebuild = () => {
      build();
      setBox({ w: W, h: H });
      setSmall(W < SMALL_W);
      if (reduced) drawStatic();
    };

    rebuild();

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (es) => {
            visible = es[0]?.isIntersecting ?? false;
            if (visible) start(); else stop();
          },
          { rootMargin: '0px' }
        )
      : null;
    io?.observe(wrap);
    if (!io) start();

    const ro = 'ResizeObserver' in window
      ? new ResizeObserver(() => { rebuild(); if (visible && !reduced) { stop(); start(); } })
      : null;
    ro?.observe(wrap);

    let onMove: ((e: PointerEvent) => void) | null = null;
    let onLeave: (() => void) | null = null;
    if (!reduced && !(window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) {
      onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        ptrX = (e.clientX - r.left) / r.width - 0.5;
        ptrY = (e.clientY - r.top) / r.height - 0.5;
      };
      onLeave = () => { ptrX = 0; ptrY = 0; };
      wrap.addEventListener('pointermove', onMove);
      wrap.addEventListener('pointerleave', onLeave);
    }

    return () => {
      stop();
      io?.disconnect();
      ro?.disconnect();
      if (onMove) wrap.removeEventListener('pointermove', onMove);
      if (onLeave) wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  /* ── Overlay hit-targets + tooltip (a11y: focusable, aria-labelled) ─────── */
  const { mapW, mapH, ox, oy } = box.w ? fitBox(box.w, box.h) : { mapW: 0, mapH: 0, ox: 0, oy: 0 };
  const pctX = (lon: number) => (box.w ? ((ox + fx(lon) * mapW) / box.w) * 100 : fx(lon) * 100);
  const pctY = (lat: number) => (box.h ? ((oy + fy(lat) * mapH) / box.h) * 100 : fy(lat) * 100);

  const activeCity = active ? CITY[active] : null;

  return (
    <div
      ref={wrapRef}
      className={styles.mapWrap}
      role="img"
      aria-label="Illustrative map of live transfer corridors between major world cities, centred on the Melbourne head office"
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <div className={styles.strip} aria-hidden="true">
        <span className={styles.stripDot} />
        <span>LIVE CORRIDORS</span>
        <span className={styles.stripText2}>· 100+ COUNTRIES · 40+ CURRENCIES</span>
      </div>

      <div className={styles.nodeLayer}>
        {overlayCities.map((c) => (
          <button
            key={c.id}
            type="button"
            className={styles.node}
            style={{ left: `${pctX(c.lon)}%`, top: `${pctY(c.lat)}%` }}
            aria-label={
              c.home
                ? `${c.name} — Forex Worldwide head office`
                : `${c.name}. Indicative rate 1 AUD = ${formatRate(rates[c.ccy] ?? 1)} ${c.ccy}`
            }
            onPointerEnter={() => setActive(c.id)}
            onPointerLeave={() => clearActive(c.id)}
            onFocus={() => setActive(c.id)}
            onBlur={() => clearActive(c.id)}
          />
        ))}

        {activeCity ? (
          <div
            className={styles.tooltip}
            style={{ left: `${pctX(activeCity.lon)}%`, top: `${pctY(activeCity.lat)}%` }}
            role="status"
          >
            <div className={`${styles.tipCity} ${activeCity.home ? styles.tipCityHome : ''}`}>
              {activeCity.name}
              {activeCity.home ? ' · Home office' : ''}
            </div>
            <div className={`num ${styles.tipRate}`}>
              {activeCity.ccy === 'AUD'
                ? 'Australian dollar · base currency'
                : `1 AUD = ${formatRate(rates[activeCity.ccy] ?? 1)} ${activeCity.ccy}`}
            </div>
            <div className={`micro-label ${styles.tipMicro}`}>Indicative</div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
