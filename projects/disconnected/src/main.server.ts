import {
  bootstrapApplication,
  BootstrapContext,
  provideClientHydration,
} from "@angular/platform-browser";
import { provideServerRendering, withRoutes, RenderMode } from "@angular/ssr";
import { provideRouter, withInMemoryScrolling } from "@angular/router";
import { App, routes } from "./app";
export default (context: BootstrapContext) =>
  bootstrapApplication(
    App,
    {
      providers: [
        provideRouter(
          routes,
          withInMemoryScrolling({ scrollPositionRestoration: "enabled" }),
        ),
        provideClientHydration(),
        provideServerRendering(
          withRoutes([{ path: "**", renderMode: RenderMode.Prerender }]),
        ),
      ],
    },
    context,
  );
