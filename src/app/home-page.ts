import { DOCUMENT } from "@angular/common";
import {
  Component,
  inject,
  signal,
  ElementRef,
  viewChild,
  DestroyRef,
} from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { content } from "./content";

@Component({
  selector: "app-home-page",
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class HomePage {
  private readonly document = inject(DOCUMENT);
  readonly copy = content;
  readonly year = new Date().getFullYear();
  readonly cats = signal<
    { x: number; y: number; vx: number; vy: number; tint: number }[]
  >([]);
  readonly paused = signal(false);
  private field = viewChild.required<ElementRef<HTMLElement>>("field");
  private frame = 0;
  private last = 0;
  open(panel: HTMLDialogElement) {
    panel.showModal();
    this.cats.set([]);
    for (let i = 0; i < 5; i++) this.add();
    this.paused.set(matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!this.paused()) this.start();
  }
  add() {
    const area = this.field().nativeElement;
    this.cats.update((list) => [
      ...list,
      {
        x: Math.random() * (area.clientWidth - 93),
        y: Math.random() * Math.max(0, area.clientHeight - 150) + 90,
        vx: (Math.random() > 0.5 ? 1 : -1) * (80 + Math.random() * 140),
        vy: -100 - Math.random() * 180,
        tint: list.length * 71,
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
    const area = this.field().nativeElement;
    const right = area.clientWidth - 93,
      bottom = area.clientHeight - 45;
    this.cats.update((list) =>
      list.map((cat) => {
        let { x, y, vx, vy, tint } = cat;
        x += vx * dt;
        vy += 900 * dt;
        y += vy * dt;
        if (x < 0 || x > right) {
          vx = -vx;
          x = Math.max(0, Math.min(x, right));
        }
        if (y >= bottom) {
          y = bottom;
          vy = -Math.sqrt(1800 * bottom * (0.45 + 0.53 * Math.random()));
        }
        if (y < 0) {
          y = 0;
          vy = Math.abs(vy);
        }
        return { x, y, vx, vy, tint };
      }),
    );
    this.frame = requestAnimationFrame(this.tick);
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.frame) this.stop();
    });
    const title = this.copy.title;
    inject(Title).setTitle(title);
    this.document.documentElement.lang = this.copy.language;
    const meta = inject(Meta);
    meta.updateTag({ name: "description", content: this.copy.description });
    meta.updateTag({ property: "og:title", content: title });
    meta.updateTag({
      property: "og:description",
      content: this.copy.description,
    });
    meta.updateTag({ property: "og:locale", content: this.copy.locale });
  }
}
