import {
  bootstrapApplication,
  provideClientHydration,
} from "@angular/platform-browser";
import {
  TitleStrategy,
  provideRouter,
  withInMemoryScrolling,
} from "@angular/router";
import { App, routes, StudioTitles } from "./app";
bootstrapApplication(App, {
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
  ],
});
