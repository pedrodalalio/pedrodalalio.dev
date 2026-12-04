"use client";

import { useEffect, useRef } from "react";
import { dict } from "@/content/i18n";
import styles from "./HeroSignal.module.css";
import { useLocale } from "./locale";

// Várias linhas tracejadas e irregulares (o trabalho manual) convergem num nó.
// Pulsos âmbar percorrem as linhas; cada um que chega acende o nó e sai do outro
// lado por uma linha única e contínua (o sistema).
//
// Interações:
// - rolar a página endireita as linhas: tracejado vira contínuo, curva vira ordem;
// - o cursor atrai as linhas por perto e solta pulsos de onde encosta;
// - clicar (ou tocar) dispara um pulso em todas as linhas de uma vez.

type Pt = { x: number; y: number };
type Path = { pts: Pt[]; acc: number[]; total: number };
type Pulse = { path: number; s: number; speed: number };
type Ring = { x: number; y: number; r: number; max: number };
type Ctrl = { w0: Pt; w1: Pt; w2: Pt; c0: Pt; c1: Pt; c2: Pt };

const AMBER = "242, 180, 65";
const OUTPUT = -1;
const SAMPLES = 64;
const REACH = 95; // raio de influência do cursor, em px

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function cubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

function toPath(pts: Pt[]): Path {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) {
    acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return { pts, acc, total: acc[acc.length - 1] };
}

function pointAt(path: Path, s: number): Pt {
  const d = clamp01(s) * path.total;
  let i = 1;
  while (i < path.acc.length - 1 && path.acc[i] < d) i++;
  const a = path.pts[i - 1];
  const b = path.pts[i];
  const span = path.acc[i] - path.acc[i - 1] || 1;
  const k = (d - path.acc[i - 1]) / span;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

function stroke(ctx: CanvasRenderingContext2D, pts: Pt[]) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();
}

export function HeroSignal({ compact = false }: { compact?: boolean }) {
  const hint = dict[useLocale()].hero;
  const band = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = band.current;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let bandTop = 0; // posição da faixa na página, para medir a rolagem
    let node: Pt = { x: 0, y: 0 };
    let ctrl: Ctrl[] = [];
    let inputs: Path[] = [];
    let output: Path = toPath([
      { x: 0, y: 0 },
      { x: 1, y: 0 },
    ]);
    let pulses: Pulse[] = [];
    let rings: Ring[] = [];
    let next: number[] = [];
    let cool: number[] = [];
    let energy = 0;
    let order = 0; // 0 = bagunçado, 1 = organizado (segue a rolagem)
    let frame = 0;
    let last = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, active: false };

    function layout() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      bandTop = root!.getBoundingClientRect().top + window.scrollY;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const narrow = w < 700;
      node = { x: w * (narrow ? 0.66 : 0.72), y: h * 0.52 };
      const n = narrow ? 5 : 7;
      ctrl = Array.from({ length: n }, (_, i) => {
        const y0 = h * (0.06 + (0.88 * i) / (n - 1));
        const wobble = (i % 2 ? 1 : -1) * h * (0.14 + 0.05 * (i % 3));
        // Versão organizada: feixe paralelo que entra suave no nó.
        const yc = node.y + (y0 - node.y) * 0.55;
        return {
          w0: { x: -24, y: y0 },
          w1: { x: w * (0.18 + 0.04 * (i % 3)), y: y0 + wobble },
          w2: { x: node.x - w * 0.2, y: node.y + (y0 - node.y) * 0.2 - wobble * 0.5 },
          c0: { x: -24, y: yc },
          c1: { x: node.x * 0.62, y: yc },
          c2: { x: node.x * 0.86, y: node.y + (yc - node.y) * 0.08 },
        };
      });
      output = toPath([node, { x: w + 24, y: node.y }]);
      if (next.length !== n) {
        next = Array.from({ length: n }, () => 0);
        cool = Array.from({ length: n }, () => 0);
      }
      shape(performance.now());
    }

    // Monta as linhas a partir do grau de ordem e da posição do cursor.
    function shape(now: number) {
      const e = easeInOut(order);
      inputs = ctrl.map((c, i) => {
        const p0 = lerpPt(c.w0, c.c0, e);
        const p1 = lerpPt(c.w1, c.c1, e);
        const p2 = lerpPt(c.w2, c.c2, e);
        const pts: Pt[] = [];
        let nearest = Infinity;
        let nearestK = 0;
        for (let k = 0; k < SAMPLES; k++) {
          const t = k / (SAMPLES - 1);
          const p = cubic(p0, p1, p2, node, t);
          if (pointer.active && t < 0.97) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < nearest) {
              nearest = d;
              nearestK = k;
            }
            if (d < REACH && d > 0.001) {
              // puxa a linha na direção do cursor, mais forte quanto mais perto
              const pull = (1 - d / REACH) ** 2 * 18;
              p.x += (dx / d) * pull;
              p.y += (dy / d) * pull;
            }
          }
          pts.push(p);
        }
        // encostou numa linha: sai um pulso dali
        if (pointer.active && nearest < 26 && now > cool[i]) {
          pulses.push({ path: i, s: nearestK / (SAMPLES - 1), speed: 1 / 1700 });
          cool[i] = now + 550;
        }
        return toPath(pts);
      });
    }

    function burst(x: number, y: number) {
      inputs.forEach((_, i) => pulses.push({ path: i, s: 0, speed: 1 / (900 + i * 70) }));
      rings.push({ x, y, r: 0, max: 90 });
      root!.dataset.touched = "";
    }

    function spawn(now: number) {
      inputs.forEach((_, i) => {
        if (now < next[i]) return;
        pulses.push({ path: i, s: 0, speed: 1 / (2600 + Math.random() * 2000) });
        next[i] = now + 2200 + Math.random() * 4200;
      });
    }

    function draw(now: number, dt: number) {
      ctx!.clearRect(0, 0, w, h);
      const e = easeInOut(order);

      // Linhas de entrada: tracejadas quando bagunçadas, contínuas quando organizadas.
      ctx!.setLineDash([2 + 10 * e, 7 * (1 - e)]);
      ctx!.lineWidth = 1 + 0.3 * e;
      ctx!.strokeStyle = `rgba(139, 163, 159, ${0.34 + 0.16 * e})`;
      inputs.forEach((p) => stroke(ctx!, p.pts));
      ctx!.setLineDash([]);

      const out = ctx!.createLinearGradient(node.x, 0, w, 0);
      out.addColorStop(0, `rgba(${AMBER}, ${0.45 + 0.25 * e})`);
      out.addColorStop(1, `rgba(${AMBER}, 0.06)`);
      ctx!.strokeStyle = out;
      ctx!.lineWidth = 1.5 + e;
      stroke(ctx!, output.pts);

      ctx!.globalCompositeOperation = "lighter";
      ctx!.lineCap = "round";

      // brilho suave seguindo o cursor
      if (pointer.active) {
        const g = ctx!.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 70);
        g.addColorStop(0, `rgba(${AMBER}, 0.12)`);
        g.addColorStop(1, `rgba(${AMBER}, 0)`);
        ctx!.fillStyle = g;
        ctx!.fillRect(pointer.x - 70, pointer.y - 70, 140, 140);
      }

      for (const pulse of pulses) {
        const path = pulse.path === OUTPUT ? output : inputs[pulse.path];
        if (!path) continue;
        const trail = pulse.path === OUTPUT ? 0.22 : 0.16;
        const steps = 18;
        let prev = pointAt(path, pulse.s);
        for (let k = 1; k <= steps; k++) {
          const s = pulse.s - (trail * k) / steps;
          if (s < 0) break;
          const p = pointAt(path, s);
          ctx!.strokeStyle = `rgba(${AMBER}, ${0.9 * (1 - k / steps) ** 2})`;
          ctx!.lineWidth = 2;
          ctx!.beginPath();
          ctx!.moveTo(prev.x, prev.y);
          ctx!.lineTo(p.x, p.y);
          ctx!.stroke();
          prev = p;
        }
        const head = pointAt(path, pulse.s);
        const glow = ctx!.createRadialGradient(head.x, head.y, 0, head.x, head.y, 16);
        glow.addColorStop(0, `rgba(${AMBER}, 0.6)`);
        glow.addColorStop(1, `rgba(${AMBER}, 0)`);
        ctx!.fillStyle = glow;
        ctx!.fillRect(head.x - 16, head.y - 16, 32, 32);
      }

      // Anéis: do clique e do nó quando acende forte.
      rings = rings.filter((ring) => ring.r < ring.max);
      for (const ring of rings) {
        ring.r += dt * 0.12;
        ctx!.strokeStyle = `rgba(${AMBER}, ${0.5 * (1 - ring.r / ring.max)})`;
        ctx!.lineWidth = 1.5;
        ctx!.beginPath();
        ctx!.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx!.stroke();
      }

      // O nó: respira devagar e se acende quando um pulso chega.
      energy *= Math.pow(0.5, dt / 650);
      const breathe = 0.5 + 0.5 * Math.sin(now / 1100);
      const radius = 34 + 70 * Math.min(energy, 1.6) + 6 * breathe;
      const halo = ctx!.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius);
      halo.addColorStop(0, `rgba(${AMBER}, ${Math.min(0.85, 0.22 + 0.35 * energy)})`);
      halo.addColorStop(0.35, `rgba(${AMBER}, ${Math.min(0.4, 0.08 + 0.14 * energy)})`);
      halo.addColorStop(1, `rgba(${AMBER}, 0)`);
      ctx!.fillStyle = halo;
      ctx!.fillRect(node.x - radius, node.y - radius, radius * 2, radius * 2);

      const rays = 12;
      for (let i = 0; i < rays; i++) {
        const angle = (i / rays) * Math.PI * 2 + now * 0.00006;
        const len =
          (26 + 100 * Math.min(energy, 1.8)) * (0.55 + 0.45 * Math.sin(i * 2.4 + now * 0.0018));
        const ex = node.x + Math.cos(angle) * len;
        const ey = node.y + Math.sin(angle) * len;
        const ray = ctx!.createLinearGradient(node.x, node.y, ex, ey);
        ray.addColorStop(0, `rgba(${AMBER}, ${Math.min(0.7, 0.1 + 0.3 * energy)})`);
        ray.addColorStop(1, `rgba(${AMBER}, 0)`);
        ctx!.strokeStyle = ray;
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.moveTo(node.x, node.y);
        ctx!.lineTo(ex, ey);
        ctx!.stroke();
      }

      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = `rgb(${AMBER})`;
      ctx!.beginPath();
      ctx!.arc(node.x, node.y, 3.5 + 1.5 * Math.min(energy, 1.5), 0, Math.PI * 2);
      ctx!.fill();
    }

    function scrollTarget(now = 0) {
      // Num card (compact), alterna sozinho entre bagunçado e organizado.
      if (compact) return 0.5 - 0.5 * Math.cos(now / 2600);
      // Na página inicial, organiza por completo quando a faixa já subiu boa parte da tela.
      return clamp01(window.scrollY / Math.max(240, bandTop * 0.75));
    }

    function tick(now: number) {
      const dt = Math.min(64, now - (last || now));
      last = now;
      order += (scrollTarget(now) - order) * Math.min(1, dt / 140);
      shape(now);
      spawn(now);
      const arrived: Pulse[] = [];
      for (const pulse of pulses) {
        pulse.s += pulse.speed * dt;
        if (pulse.s >= 1) arrived.push(pulse);
      }
      for (const pulse of arrived) {
        if (pulse.path !== OUTPUT) {
          energy = Math.min(3, energy + 0.6);
          pulses.push({ path: OUTPUT, s: 0, speed: 1 / 1500 });
          if (energy > 1.6 && !rings.some((r) => r.x === node.x && r.r < 30)) {
            rings.push({ x: node.x, y: node.y, r: 0, max: 140 });
          }
        }
      }
      pulses = pulses.filter((p) => p.s < (p.path === OUTPUT ? 1.25 : 1));
      draw(now, dt);
      frame = visible ? requestAnimationFrame(tick) : 0;
    }

    function still() {
      order = scrollTarget();
      shape(0);
      pulses = inputs.map((_, i) => ({ path: i, s: 0.25 + ((i * 0.37) % 0.6), speed: 0 }));
      pulses.push({ path: OUTPUT, s: 0.5, speed: 0 });
      energy = 0.8;
      draw(0, 0);
    }

    function local(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      Object.assign(pointer, local(event), { active: true });
      root!.dataset.touched = "";
    }

    function onLeave() {
      pointer.active = false;
    }

    function onDown(event: PointerEvent) {
      const p = local(event);
      burst(p.x, p.y);
    }

    layout();
    const start = performance.now();
    pulses = inputs.map((_, i) => ({
      path: i,
      s: Math.random() * 0.7,
      speed: 1 / (2600 + Math.random() * 2000),
    }));
    next = next.map(() => start + 1500 + Math.random() * 4000);

    const resize = new ResizeObserver(() => {
      layout();
      if (reduce) still();
    });
    resize.observe(canvas);

    if (reduce) {
      still();
      const onScroll = () => still();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        resize.disconnect();
        window.removeEventListener("scroll", onScroll);
      };
    }

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [compact]);

  return (
    <div ref={band} className={`${styles.band} ${compact ? styles.compact : ""}`}>
      <canvas ref={ref} className={styles.canvas} aria-hidden />
      {!compact && (
        <p className={styles.hint} aria-hidden>
          <span className={styles.mouse}>{hint.mouse}</span>
          <span className={styles.touch}>{hint.touch}</span>
        </p>
      )}
    </div>
  );
}
