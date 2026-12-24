import {
  bootstrapApplication,
  BootstrapContext,
  provideClientHydration,
} from "@angular/platform-browser";
import { provideServerRendering, withRoutes, RenderMode } from "@angular/ssr";
import {
  TitleStrategy,
  provideRouter,
  withInMemoryScrolling,
} from "@angular/router";
import { App, routes, StudioTitles } from "./app";
export default (context: BootstrapContext) =>
  bootstrapApplication(
    App,
    {
      providers: [
        provideRouter(
          routes,
          withInMemoryScrolling({
            scrollPositionRestoration: "enabled",
            anchorScrolling: "enabled",
          }),
        ),
        provideClientHydration(),
        { provide: TitleStrategy, useClass: StudioTitles },
        provideServerRendering(
          withRoutes([{ path: "**", renderMode: RenderMode.Prerender }]),
        ),
      ],
    },
    context,
  );
