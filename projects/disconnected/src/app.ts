import { Disco } from "./disco";
import { Component, Injectable, inject, input } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import {
  ActivatedRoute,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  RouterStateSnapshot,
  Routes,
  TitleStrategy,
} from "@angular/router";
import { prints } from "./artwork";
import { products, Product } from "./products";

@Injectable()
export class StudioTitles extends TitleStrategy {
  private title = inject(Title);
  private meta = inject(Meta);
  override updateTitle(state: RouterStateSnapshot) {
    const title = this.buildTitle(state) ?? "Disconnected Studio";
    const data = state.root.firstChild?.data;
    const description =
      data?.["description"] ?? "A Belgian creative and technology studio.";
    this.title.setTitle(title);
    this.meta.updateTag({ name: "description", content: description });
    this.meta.updateTag({ property: "og:title", content: title });
    this.meta.updateTag({ property: "og:description", content: description });
    this.meta.updateTag({
      name: "robots",
      content: data?.["internal"] ? "noindex" : "index,follow",
    });
  }
}

function mail(subject: string) {
  return (
    "mailto:hallo@basx.be?subject=" +
    encodeURIComponent("Disconnected — " + subject)
  );
}

@Component({
  selector: "dc-root",
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: "./app.html",
})
export class App {
  readonly contact = mail("Hello");
  readonly year = new Date().getFullYear();
  private initialPage = true;

  routeActivated(content: HTMLElement) {
    if (!this.initialPage) content.focus({ preventScroll: true });
    this.initialPage = false;
  }
}

@Component({
  selector: "dc-apps",
  imports: [RouterLink],
  templateUrl: "./app-list.html",
})
class AppList {
  readonly detail = input<Product>();
  readonly products = products;
}

@Component({ imports: [RouterLink, Disco], templateUrl: "./home.html" })
class Home {}

@Component({ imports: [RouterLink], templateUrl: "./about.html" })
class About {
  readonly mail = mail;
}

@Component({ imports: [RouterLink, AppList], templateUrl: "./apps.html" })
class Apps {
  readonly detail: Product | undefined =
    inject(ActivatedRoute).snapshot.data["app"];
  readonly mail = mail;
}

@Component({ templateUrl: "./art.html" })
class Art {
  readonly prints = prints;
}

@Component({ templateUrl: "./philosophy.html" })
class Philosophy {
  readonly contact = mail("Creative collaboration");
}

export const routes: Routes = [
  {
    path: "",
    component: Home,
    pathMatch: "full",
    title: "Disconnected. — Belgian creative and technology studio",
    data: {
      description:
        "Getting connected with Disconnected. We build apps for the world beyond the screen. Discover SHOUT and the people behind our Belgian studio.",
    },
  },
  {
    path: "about",
    component: About,
    title: "Studio — Disconnected.",
    data: {
      description:
        "Meet Janosch Nemes and Adriaan Bastien, the creative and technology leads behind Disconnected Studio in Belgium.",
    },
  },
  {
    path: "apps",
    component: Apps,
    title: "Apps — Disconnected.",
    data: {
      description:
        "Explore SHOUT and KEYS, two apps in development at Disconnected Studio.",
    },
  },
  ...products.map((app) => ({
    path: "apps/" + app.slug,
    component: Apps,
    data: { app, description: app.description + " " + app.status + "." },
    title: app.name + " — " + app.tagline + " — Disconnected.",
  })),
  {
    path: "philosophy",
    component: Philosophy,
    title: "Philosophy — Disconnected.",
    data: {
      description:
        "We keep it simple, build for offline use, respect your privacy and make apps for humans.",
    },
  },
  {
    path: "kunst",
    component: Art,
    title: "QR art — Disconnected.",
    data: {
      description:
        "Ten codes, ten letters, ten messages. Explore the hidden details in Disconnected Studio’s QR series.",
    },
  },
  {
    path: "typografie",
    loadComponent: () => import("./type").then((m) => m.TypePage),
    title: "Typography — Disconnected.",
    data: { internal: true },
  },
];
