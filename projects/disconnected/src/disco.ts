import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
} from "@angular/core";

import { RouterLink } from "@angular/router";

@Component({
  imports: [RouterLink],
  selector: "dc-disco",
  styleUrl: "./disco.css",
  template: ` <div class="stage">
    <div class="wrap">
      <h1 class="title" aria-label="DISCONNECTED">
        <span>DISCO</span><span>NNECTED</span>
      </h1>
      <canvas aria-hidden="true"></canvas>
      <div class="vision">
        <h2>Two perspectives.<br />One vision.</h2>
        <div class="founders">
          @for (person of people; track person.id) {
            <a routerLink="/about" [fragment]="person.id">
              <i></i>{{ person.name }}<small>{{ person.role }}</small>
            </a>
          }
        </div>
      </div>
      @for (person of people; track person.id) {
        <a
          class="spot"
          routerLink="/about"
          [fragment]="person.id"
          [attr.aria-label]="person.name"
        >
          <span>{{ person.name }}</span>
        </a>
      }
      <span class="cue mono" aria-hidden="true">↓</span>
    </div>
  </div>`,
})
export class Disco {
  readonly people = [
    { id: "janosch", name: "Janosch Nemes", role: "Creative Director" },
    { id: "adriaan", name: "Adriaan Bastien", role: "Technology Lead" },
  ];
  private host = inject(ElementRef<HTMLElement>).nativeElement;
  private destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.destroy.onDestroy(animate(this.host)));
  }
}

const tau = Math.PI * 2;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function ease(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

// Reduce the number of mirrors near the poles to keep them approximately square.
const rows = 40;
const step = Math.PI / rows;
const mirrors = Array.from({ length: rows }, (_, i) => {
  const lat = (i + 0.5) * step - Math.PI / 2;
  const count = Math.round(rows * 2 * Math.cos(lat));
  return Array.from({ length: count }, (_, j) => ({
    person: i === 22 && j === count - 5 ? 0 : i === 25 && j === 5 ? 1 : -1,
    lat,
    lon: (tau * j) / count,
    width: tau / count,
    seed: ((i * 179 + j * 71 + i * j * 13) % 101) / 101,
  }));
}).flat();

function draw(
  ctx: CanvasRenderingContext2D,
  radius: number,
  angle: number,
  tilt: number,
  progress: number,
  spots: HTMLElement[],
  targets: { x: number; y: number }[],
) {
  const c = Math.cos(tilt),
    s = Math.sin(tilt);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = Math.min(0.62, Math.max(0.44, radius / 600));
  for (const { lat, lon, width, seed, person } of mirrors) {
    const a = lon + angle;
    const x = Math.sin(a) * Math.cos(lat);
    const y = Math.sin(lat) * c - Math.cos(a) * Math.cos(lat) * s;
    const z = Math.cos(a) * Math.cos(lat) * c + Math.sin(lat) * s;
    if (z < 0.2) continue;
    if (person < 0 && progress >= 1) continue;
    const travel = ease((progress - 0.2) / 0.54);
    const burst = person >= 0 ? 0 : ease((progress - seed * 0.22) / 0.78);
    const direction = Math.atan2(y, x) + 0.43 * (seed - 0.5);
    const distance = burst * (1.15 + seed * 1.65);
    const spin = burst * (seed - 0.5) * 8;
    const cos = Math.cos(spin),
      sin = Math.sin(spin);
    ctx.globalAlpha = (1 - ease((burst - 0.25) / 0.75)) * 0.92;
    if (person >= 0) {
      const scale = (radius * Math.sqrt(24)) / (5 - z);
      spots[person].style.transform =
        `translate(${x * scale}px,${y * scale}px)`;
    }
    ctx.beginPath();
    for (let k = 0; k < 4; k++) {
      const u = a + (k === 0 || k === 3 ? -1 : 1) * width * 0.453;
      const v = lat + (k < 2 ? -1 : 1) * step * 0.453;
      const front = Math.cos(u) * Math.cos(v);
      const dx = Math.sin(u) * Math.cos(v) - x;
      const dy = Math.sin(v) * c - front * s - y;
      const depth = front * c + Math.sin(v) * s;
      const scale = (radius * Math.sqrt(24)) / (5 - depth);
      if (person >= 0) {
        const target = targets[person];
        const tx = target.x + (k === 0 || k === 3 ? -4 : 4);
        const ty = target.y + (k < 2 ? -4 : 4);
        ctx.lineTo(
          scale * (x + dx) * (1 - travel) + tx * travel,
          scale * (y + dy) * (1 - travel) + ty * travel,
        );
        continue;
      }
      ctx.lineTo(
        scale * (x + dx * cos - dy * sin + distance * Math.cos(direction)),
        scale * (y + dx * sin + dy * cos + distance * Math.sin(direction)),
      );
    }
    ctx.closePath();
    if (person < 0) ctx.stroke();
    else {
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff";
      ctx.fill();
    }
  }
}

function animate(host: HTMLElement) {
  const canvas = host.querySelector("canvas")!;
  const ctx = canvas.getContext("2d")!;
  const spots = Array.from(host.querySelectorAll<HTMLElement>(".spot"));
  const markers = Array.from(host.querySelectorAll("i"));
  const founders = host.querySelector<HTMLElement>(".founders")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    last = 0,
    rotation = 0;
  function paint(now: number) {
    frame = 0;
    const rect = host.getBoundingClientRect();
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || rect.bottom <= 0 || rect.top >= innerHeight) return;
    const p = motion.matches
      ? 0
      : clamp(-rect.top / Math.max(1, rect.height - h));
    const origin = canvas.getBoundingClientRect();
    const targets = markers.map((marker) => {
      const box = marker.getBoundingClientRect();
      return {
        x: box.left + box.width / 2 - origin.left - w / 2,
        y: box.top + box.height / 2 - origin.top - h / 2,
      };
    });
    founders.inert = !motion.matches && p < 0.74;
    for (const spot of spots) spot.hidden = p > 0.12;
    host.style.setProperty("--shift", ease(p * 1.6) * 100 + "%");
    host.style.setProperty("--fade", String(1 - ease(p * 1.8)));
    host.style.setProperty("--reveal", String(ease((p - 0.62) / 0.29)));
    const ratio = Math.min(devicePixelRatio, 2);
    if (
      canvas.width !== Math.round(w * ratio) ||
      canvas.height !== Math.round(h * ratio)
    ) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, (w * ratio) / 2, (h * ratio) / 2);
    ctx.clearRect(-w / 2, -h / 2, w, h);

    // Rock the sphere around its axis so both signature mirrors stay in view.
    if (
      !motion.matches &&
      !host.matches(":has(.spot:is(:hover,:focus-visible))")
    )
      rotation += (Math.min(50, now - last) * tau) / 46000;
    last = now;
    draw(
      ctx,
      1.15 * Math.min(w * 0.395, h * 0.37),
      0.36 * Math.sin(rotation),
      0.32 + 0.09 * Math.sin(rotation * 2),
      p,
      spots,
      targets,
    );
    if (!motion.matches && p < 1) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  const observer = new ResizeObserver(schedule);
  observer.observe(canvas);
  window.addEventListener("scroll", schedule);
  motion.addEventListener("change", schedule);
  schedule();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    motion.removeEventListener("change", schedule);
  };
}
