import {
  ActivatedRoute,
  RouterLinkActive,
  RouterLink,
  RouterOutlet,
  Routes,
} from "@angular/router";
import {
  Component,
  ElementRef,
  viewChild,
  inject,
  afterNextRender,
  signal,
} from "@angular/core";

interface StudioApp {
  slug: string;
  name: string;
  store?: string;
  website?: string;
}

const prints = [
  {
    id: "01",
    name: "Audience",
    line: "Who are you without an audience?",
    face: "Smiley op de plaats van de O",
  },
  {
    id: "02",
    name: "Pause",
    line: "Is a pause a waste of time?",
    face: "Knipoog tussen de stippen",
  },
  {
    id: "03",
    name: "Sky",
    line: "The sky has no refresh button.",
    face: "Vierkante smiley tussen de pixels",
  },
];
function mail(subject: string) {
  return (
    "mailto:hallo@basx.be?subject=" +
    encodeURIComponent("Disconnected — " + subject)
  );
}

@Component({
  selector: "dc-root",
  host: {
    "(document:click)": "closeOutside($event)",
    "(document:focusin)": "closeOutside($event)",
  },
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: "./app.html",
})
export class App {
  readonly apps = apps;
  private readonly menu =
    viewChild.required<ElementRef<HTMLDetailsElement>>("menu");
  closeOutside(event: Event) {
    const menu = this.menu().nativeElement;
    if (menu.open && !event.composedPath().includes(menu)) menu.open = false;
  }
  readonly mail = mail;
}

@Component({ imports: [RouterLink], templateUrl: "./home.html" })
class Home {
  readonly prints = prints;
  readonly index = signal(0);
  readonly mail = mail;

  constructor() {
    afterNextRender(() => {
      try {
        this.index.set(
          Number(sessionStorage.getItem("dc-print")) % prints.length || 0,
        );
      } catch {
        /* Storage is optional. */
      }
      this.rememberNext();
    });
  }

  next() {
    this.index.update((i) => (i + 1) % prints.length);
    this.rememberNext();
  }

  private rememberNext() {
    try {
      sessionStorage.setItem(
        "dc-print",
        String((this.index() + 1) % prints.length),
      );
    } catch {
      /* Buttons also work without storage. */
    }
  }
}

@Component({ imports: [RouterLink], templateUrl: "./about.html" })
class About {
  readonly founders = [
    { name: "Adriaan", role: "Tech Lead", profile: "" },
    { name: "Janosch", role: "Creative Director", profile: "" },
  ];

  readonly mail = mail;
}
const apps: StudioApp[] = [
  { name: "SHOUT", slug: "shout" },
  { name: "KEYS", slug: "keys" },
];
@Component({ imports: [RouterLink], templateUrl: "./apps.html" })
class Apps {
  readonly detail: StudioApp | undefined =
    inject(ActivatedRoute).snapshot.data["app"];
  readonly visibleApps = this.detail ? [this.detail] : apps;
  readonly mail = mail;
}
@Component({ templateUrl: "./art.html" })
class Art {
  readonly prints = prints;
}

export const routes: Routes = [
  {
    path: "",
    component: Home,
    pathMatch: "full",
    title: "Disconnected Apps — SHOUT & KEYS",
  },
  { path: "about", component: About, title: "About — Disconnected" },
  { path: "apps", component: Apps, title: "Apps — Disconnected" },
  ...apps.map((app) => ({
    path: "apps/" + app.slug,
    component: Apps,
    data: { app },
    title: app.name + " — Disconnected",
  })),
  { path: "kunst", component: Art, title: "QR-kunst — Disconnected" },
  {
    path: "typografie",
    loadComponent: () => import("./type").then((m) => m.TypePage),
    title: "Typografie — Disconnected",
  },
];
