import { Routes } from "@angular/router";
import { HomePage } from "./home-page";

export const routes: Routes = [
  { path: "", pathMatch: "full", component: HomePage },
  { path: "en", pathMatch: "full", redirectTo: "" },
  { path: "nl", pathMatch: "full", redirectTo: "" },
  { path: "**", redirectTo: "" },
];
