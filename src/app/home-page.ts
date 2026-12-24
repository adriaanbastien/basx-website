import { DOCUMENT } from "@angular/common";
import {
  Component,
  inject,
  signal,
  HostListener,
  DestroyRef,
} from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { content } from "./content";

@Component({
  selector: "app-home-page",
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class HomePage {
  private readonly document = inject(DOCUMENT);
  readonly about = inject(ActivatedRoute).snapshot.data["about"] === true;
  readonly copy = content;
  readonly year = new Date().getFullYear();
  readonly cats = signal<{ x: number; y: number; vx: number; vy: number }[]>(
    [],
  );
  readonly paused = signal(false);
  readonly held = signal<number | null>(null);
  private drag?: {
    id: number;
    dx: number;
    dy: number;
    samples: { x: number; y: number; time: number }[];
  };
  private frame = 0;
  private last = 0;
  private limits() {
    return {
      right: Math.max(0, this.document.documentElement.clientWidth - 93),
      bottom: Math.max(0, window.innerHeight - 45),
    };
  }
  switchCats() {
    if (this.cats().length) {
      this.closeCats();
      return;
    }
    for (let i = 0; i < this.copy.cats.length; i++) this.add();
    this.paused.set(matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!this.paused()) this.start();
  }
  @HostListener("document:keydown.escape")
  closeCats() {
    this.stop();
    this.drag = undefined;
    this.held.set(null);
    this.cats.set([]);
  }
  @HostListener("window:resize")
  resize() {
    const { right, bottom } = this.limits();
    this.cats.update((list) =>
      list.map((cat) => ({
        ...cat,
        x: Math.min(right, cat.x),
        y: Math.min(bottom, cat.y),
      })),
    );
  }
  grab(e: PointerEvent, index: number) {
    if (this.drag || e.button !== 0) return;
    const cat = this.cats()[index];
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this.drag = {
      id: e.pointerId,
      dx: e.clientX - cat.x,
      dy: e.clientY - cat.y,
      samples: [{ x: e.clientX, y: e.clientY, time: e.timeStamp }],
    };
    this.held.set(index);
  }
  move(e: PointerEvent) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    const { right, bottom } = this.limits();
    const x = Math.min(right, Math.max(0, e.clientX - d.dx));
    const y = Math.min(bottom, Math.max(0, e.clientY - d.dy));
    d.samples.push({ x: e.clientX, y: e.clientY, time: e.timeStamp });
    while (d.samples.length > 1 && d.samples[0].time < e.timeStamp - 90)
      d.samples.shift();
    this.cats.update((list) =>
      list.map((cat, i) => (i === this.held() ? { ...cat, x, y } : cat)),
    );
  }
  release(e: PointerEvent) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    if (e.type === "pointerup") this.move(e);
    // Recent movement determines the throw, independent of the frame rate.
    const first = d.samples[0];
    const elapsed = e.timeStamp - first.time;
    const speed = (distance: number) =>
      e.type === "pointerup" && elapsed < 180
        ? Math.max(
            -2400,
            Math.min(2400, (1250 * distance) / Math.max(16, elapsed)),
          )
        : 0;
    const vx = speed(e.clientX - first.x),
      vy = speed(e.clientY - first.y);
    this.cats.update((list) =>
      list.map((cat, i) => (i === this.held() ? { ...cat, vx, vy } : cat)),
    );
    this.drag = undefined;
    this.held.set(null);
  }
  add() {
    const { right, bottom } = this.limits();
    this.cats.update((list) => [
      ...list,
      {
        x: Math.random() * right,
        y: Math.random() * bottom * 0.6,
        vx: (Math.random() > 0.5 ? 1 : -1) * (80 + Math.random() * 140),
        vy: -100 - Math.random() * 180,
      },
    ]);
  }
  toggle() {
    this.paused.update((value) => !value);
    if (this.paused()) this.stop();
    else this.start();
  }
  private start() {
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }
  stop() {
    cancelAnimationFrame(this.frame);
  }
  private tick = (now: number) => {
    const dt = Math.min(0.04, (now - this.last) / 1000);
    this.last = now;
    const { right, bottom } = this.limits();
    this.cats.update((list) =>
      list.map((cat, index) => {
        if (index === this.held()) return cat;
        let { x, y, vx, vy } = cat;
        vx *= Math.exp(-dt * 0.14);
        x += vx * dt;
        vy += 900 * dt;
        y += vy * dt;
        if (x < 0 || x > right) {
          vx = -vx * 0.84;
          x = Math.max(0, Math.min(x, right));
        }
        if (y >= bottom) {
          y = bottom;
          vy = -Math.max(
            Math.abs(vy) * 0.8,
            Math.sqrt(1800 * bottom * (0.42 + 0.54 * Math.random())),
          );
          if (Math.abs(vx) < 65)
            vx = (Math.random() > 0.5 ? 1 : -1) * (100 + Math.random() * 160);
        }
        if (y < 0) {
          y = 0;
          vy = Math.abs(vy) * 0.72;
        }
        return { x, y, vx, vy };
      }),
    );
    this.frame = requestAnimationFrame(this.tick);
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.frame) this.stop();
    });
    const title = this.about ? "Over Adriaan | BASX" : this.copy.title;
    const description = this.about ? this.copy.bio : this.copy.description;
    inject(Title).setTitle(title);
    this.document.documentElement.lang = this.copy.language;
    const meta = inject(Meta);
    meta.updateTag({ name: "description", content: description });
    meta.updateTag({ property: "og:title", content: title });
    meta.updateTag({
      property: "og:description",
      content: description,
    });
    meta.updateTag({ property: "og:locale", content: this.copy.locale });
  }
}
