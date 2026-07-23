'use client';

import { useEffect, useRef } from 'react';

// Anywhere-to-anywhere money-flow map. Ported from the approved prototype's
// buildMap(): a dot-matrix world built from point-in-polygon sampling, glowing
// city nodes, bidirectional comet-trail packets, draw-on arcs and cursor
// parallax. No external asset — the whole map is generated SVG.
function buildMap(container: HTMLElement) {
  if (container.dataset.built === 'v3') return;
  container.dataset.built = 'v3';

  const W = 1000;
  const H = 470;

  const P: Record<string, [number, number]> = {
    London: [500, 107], NewYork: [294, 137], LosAngeles: [172, 156], Frankfurt: [524, 111],
    Dubai: [654, 180], Mumbai: [702, 197], Singapore: [788, 246], HongKong: [817, 188],
    Tokyo: [888, 151], Manila: [836, 209], Sydney: [920, 344], Melbourne: [903, 355],
    Auckland: [985, 352], Johannesburg: [578, 323],
  };
  const labels: Record<string, string> = {
    London: 'LONDON', NewYork: 'NEW YORK', LosAngeles: 'LOS ANGELES', Frankfurt: 'FRANKFURT',
    Dubai: 'DUBAI', Mumbai: 'MUMBAI', Singapore: 'SINGAPORE', HongKong: 'HONG KONG',
    Tokyo: 'TOKYO', Sydney: 'SYDNEY', Melbourne: 'MELBOURNE', Johannesburg: 'JOHANNESBURG',
  };
  const cfg: Record<string, [string, number]> = {
    London: ['end', -2], Frankfurt: ['start', 14], NewYork: ['start', -4], LosAngeles: ['start', 12],
    Dubai: ['start', -6], Mumbai: ['start', 13], Johannesburg: ['start', 14], Singapore: ['end', 12],
    HongKong: ['end', -6], Tokyo: ['end', -5], Sydney: ['end', -9], Melbourne: ['end', 13],
  };
  const polys: [number, number][][] = [
    [[140, 72], [232, 60], [300, 76], [298, 120], [256, 150], [236, 150], [214, 186], [178, 180], [150, 146], [134, 106]],
    [[250, 190], [286, 190], [302, 236], [320, 300], [300, 362], [270, 382], [256, 320], [250, 254], [244, 214]],
    [[470, 80], [562, 74], [576, 120], [540, 142], [500, 142], [474, 114]],
    [[500, 150], [600, 150], [642, 212], [620, 292], [576, 342], [540, 312], [520, 240], [506, 190]],
    [[576, 70], [760, 58], [900, 90], [894, 150], [830, 176], [792, 216], [720, 206], [660, 180], [620, 150], [590, 110]],
    [[780, 222], [872, 226], [860, 256], [800, 256]],
    [[860, 320], [946, 314], [950, 362], [906, 386], [866, 364]],
  ];
  const pip = (x: number, y: number, pg: [number, number][]) => {
    let ins = false;
    for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) {
      const xi = pg[i][0], yi = pg[i][1], xj = pg[j][0], yj = pg[j][1];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  };

  let dots = '';
  let di = 0;
  for (let y = 10; y < H; y += 12)
    for (let x = 6; x < W; x += 12)
      if (polys.some((pg) => pip(x, y, pg))) {
        di++;
        const bx = (x - 1.6).toFixed(1), by = (y - 1.6).toFixed(1);
        if (di % 7 === 0)
          dots += `<rect x="${bx}" y="${by}" width="3.2" height="3.2" fill="var(--color-accent)"><animate attributeName="opacity" values=".18;.85;.18" dur="${(2 + (di % 5) * 0.7).toFixed(1)}s" begin="${((di % 9) * 0.4).toFixed(1)}s" repeatCount="indefinite"/></rect>`;
        else dots += `<rect x="${bx}" y="${by}" width="3.2" height="3.2" fill="rgba(243,242,242,.16)"/>`;
      }

  const routes: [string, string][] = [
    ['London', 'NewYork'], ['Singapore', 'London'], ['Sydney', 'Manila'], ['Dubai', 'Mumbai'],
    ['HongKong', 'LosAngeles'], ['Melbourne', 'Auckland'], ['NewYork', 'Frankfurt'],
    ['Mumbai', 'Singapore'], ['Johannesburg', 'London'], ['Tokyo', 'Sydney'], ['Dubai', 'LosAngeles'],
  ];

  const comet = (id: string, dur: string, begin: number, color: string, rev: boolean) => {
    const dir = rev ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : '';
    const S = [9, 6.5, 5, 3.8];
    const O = [1, 0.5, 0.32, 0.18];
    let s = '';
    for (let t = 0; t < 4; t++) {
      const b = (begin + t * 0.06).toFixed(2), sz = S[t], fil = t < 2 ? ' filter="url(#fwglow)"' : '';
      s += `<rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" fill="${color}" opacity="0"${fil}><animateMotion dur="${dur}s" begin="${b}s" repeatCount="indefinite"${dir}><mpath href="#${id}"/></animateMotion><animate attributeName="opacity" dur="${dur}s" begin="${b}s" values="0;${O[t]};${O[t]};0" keyTimes="0;.1;.88;1" repeatCount="indefinite"/></rect>`;
    }
    return s;
  };

  let arcs = '';
  let comets = '';
  routes.forEach((rt, i) => {
    const a = P[rt[0]], b = P[rt[1]];
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const cy = (my - Math.min(d * 0.32, 105)).toFixed(1);
    const path = `M${a[0]} ${a[1]} Q${mx.toFixed(1)} ${cy} ${b[0]} ${b[1]}`;
    arcs += `<path id="rt${i}" d="${path}" fill="none" stroke="var(--color-accent)" stroke-width="1.2" opacity=".3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.6s" begin="${(i * 0.15).toFixed(2)}s" fill="freeze"/></path>`;
    const dur = (3 + d / 140).toFixed(1);
    comets += comet('rt' + i, dur, i * 0.5, 'var(--color-accent)', false);
    comets += comet('rt' + i, dur, i * 0.5 + +dur / 2, '#bfe3ff', true);
  });

  let nodes = '';
  Object.keys(P).forEach((k, i) => {
    const x = P[k][0], y = P[k][1], cf = cfg[k];
    const ring = `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="var(--color-accent)" stroke-width="1.2"><animate attributeName="r" values="5;17" dur="2.8s" begin="${((i * 0.35) % 2.8).toFixed(2)}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.8s" begin="${((i * 0.35) % 2.8).toFixed(2)}s" repeatCount="indefinite"/></circle>`;
    let labelSvg = '';
    if (cf && labels[k]) {
      const anchor = cf[0], dx = anchor === 'end' ? -9 : 9, dy = cf[1];
      labelSvg = `<text x="${x + dx}" y="${y + 3 + dy}" text-anchor="${anchor}" fill="#cfcecd" font-family="var(--font-body)" font-size="11" font-weight="600" letter-spacing=".05em">${labels[k]}</text>`;
    }
    nodes += `<g>${ring}<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="var(--color-accent)" filter="url(#fwglow)"/>${labelSvg}</g>`;
  });

  const defs = `<defs><filter id="fwglow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  container.innerHTML = `<svg viewBox="74 46 912 400" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;overflow:visible;transition:transform .35s cubic-bezier(.2,.8,.2,1)">${defs}${dots}${arcs}${comets}${nodes}</svg>`;
}

export function GlobalMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    buildMap(container);

    const svg = container.querySelector('svg') as SVGElement | null;
    const sec = container.closest('section');
    if (!svg || !sec) return;

    const onMove = (e: MouseEvent) => {
      const r = sec.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      svg.style.transform = `translate(${(-px * 14).toFixed(1)}px,${(-py * 10).toFixed(1)}px)`;
    };
    const onLeave = () => {
      svg.style.transform = 'translate(0,0)';
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      sec.addEventListener('mousemove', onMove);
      sec.addEventListener('mouseleave', onLeave);
    }
    return () => {
      sec.removeEventListener('mousemove', onMove);
      sec.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      role="img"
      aria-label="Illustrative map of live transfer corridors between major world cities"
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '915 / 400',
        border: '1px solid rgba(243,242,242,.18)',
        borderRadius: '18px',
        overflow: 'hidden',
        background: '#100f0e',
      }}
    />
  );
}
