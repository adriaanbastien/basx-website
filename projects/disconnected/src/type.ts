import { Component } from "@angular/core";

@Component({
  styleUrl: "./type.css",
  template: ` <div class="tools">
      <b>Typography</b>
      <button [attr.aria-pressed]="large" (click)="large = !large">
        {{ large ? "Side by side" : "Enlarge" }}
      </button>
      <button (click)="dark = !dark">
        {{ dark ? "Light mode" : "Dark mode" }}
      </button>
    </div>
    <div class="grid" [class.large]="large" [class.dark]="dark">
      @for (pair of pairs; track pair[0]; let i = $index) {
        <div
          class="sample"
          [style.--title]="pair[1]"
          [style.--copy]="pair[2]"
          [style.--line]="pair[3]"
        >
          <div class="label">0{{ i + 1 }} / {{ pair[0] }}</div>
          <div class="page" lang="en">
            <div class="row">Studio　Apps　Philosophy　Contact ↗</div>
            <div class="word">Disconnected.</div>
            <div class="line">
              Getting connected with Disconnected.<br />
              Less online. More offline.
            </div>
            <div class="copy">
              We build apps for the world beyond the screen.<br />A Belgian
              creative and technology studio.
            </div>
          </div>
        </div>
      }
    </div>`,
})
export class TypePage {
  dark = false;
  large = false;
  pairs = [
    ["Inter Tight", "Inter Tight", "Inter Tight", "Inter Tight"],
    [
      "Space Grotesk + Space Mono",
      "Space Grotesk",
      "Space Grotesk",
      "Space Mono",
    ],
    ["Manrope + DM Sans", "Manrope", "DM Sans", "DM Sans"],
    [
      "Space Grotesk + volledig mono",
      "Space Grotesk",
      "Space Mono",
      "Space Mono",
    ],
  ];
}
