// Draw on an integer grid, then combine horizontal runs into crisp SVG paths.
import { writeFileSync } from "node:fs";
const ink = "#191b33",
  white = "#fffdf0",
  cream = "#f2e7cb",
  shade = "#c6bda8",
  dark = "#938e8b",
  blue = "#294ef5",
  sky = "#88caff",
  fur = "#272831",
  gloss = "#424451",
  yellow = "#ffcb48";
let grid = [];
function box(x, y, w, h, c) {
  for (let j = y; j < y + h; j++)
    for (let i = x; i < x + w; i++) (grid[j] ??= [])[i] = c;
}
function round(x, y, w, h, c, r = 2) {
  for (let i = 0; i < h; i++) {
    let d = Math.max(0, r - Math.min(i, h - i - 1));
    box(x + d, y + i, w - 2 * d, 1, c);
  }
}
function pathsForFrame() {
  const paths = new Map();
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const c = row[x];
      let a = x++;
      while (x < row.length && row[x] === c) x++;
      if (c)
        paths.set(
          c,
          (paths.get(c) || "") +
            "M" +
            a +
            " " +
            y +
            "h" +
            (x - a) +
            "v1H" +
            a +
            "z",
        );
    }
  });
  return [...paths].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("");
}
function save(name, w, h, animation = "") {
  writeFileSync(
    "public/images/" + name + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${pathsForFrame()}${animation}</svg>`,
  );
  grid = [];
}
function sprite(x, y, rows) {
  rows.forEach((r, j) =>
    [...r].forEach((ch, i) => {
      const c = {
        k: ink,
        o: fur,
        g: gloss,
        p: "#eeaaa7",
        e: "#ccd988",
        f: "#10111b",
        w: "#f9fcff",
        h: "#c9d2dc",
        s: cream,
        b: blue,
        y: yellow,
      }[ch];
      if (c) box(x + i, y + j, 1, 1, c);
    }),
  );
}
// Two tuxedo coats, with and without a white blaze.
for (const blaze of [false, true]) {
  sprite(1, 1, [
    "...ff........ff..............",
    "...fof......fof..............",
    "...fpogffffgopf...ffffff.....",
    blaze ? "...fooogwwgoooffffgggoooff..." : "...foooggggoooffffgggoooff...",
    blaze ? "..fooooowwooooofgooooooooof.." : "..foooooooooooofgooooooooof..",
    blaze ? "..foeeoowwooeeofooooooooooof." : "..foeeooooooeeofooooooooooof.",
    blaze ? "..foefowwwwofeofooooooowwwwf." : "..foefoooooofeofooooooooooof.",
    blaze ? "..fwwewwwwwwwwwfwwwwwwwwwwwf." : "..foooooooooooofwooooooowwwf.",
    blaze ? "ffwwwwwffwwwwwwffwwffffffwf.." : "ffowwwwffooooooffooffffffwf..",
    "..ffwwwwwwwwwwfoooffffffff...",
    "ff..fffffffffffooof..........",
    "....fwwf...fwwffff...........",
    ".....ff.....ff...............",
  ]);
  save(blaze ? "cat-blaze" : "cat", 31, 15);
}
function star(x, y, c) {
  sprite(
    x,
    y,
    [
      "...k...",
      "...k...",
      "..kck..",
      "kkccckk",
      "..kck..",
      "...k...",
      "...k...",
    ].map((r) => r.replaceAll("c", c)),
  );
}
star(8, 27, "y");
star(94, 18, "b");
star(106, 44, "y");
star(18, 9, "b");
for (const [x, y] of [
  [5, 54],
  [88, 6],
  [99, 39],
  [15, 66],
  [12, 4],
]) {
  box(x, y, 3, 1, blue);
  box(x + 1, y - 1, 1, 3, blue);
}
round(5, 89, 101, 6, "#dedace", 3);
// Monitor casing and recessed CRT.
round(23, 19, 66, 50, ink, 4);
round(25, 21, 62, 46, shade, 3);
round(19, 19, 60, 50, ink, 3);
round(21, 21, 56, 46, cream, 2);
box(22, 21, 53, 1, white);
box(21, 23, 1, 42, white);
box(76, 23, 1, 43, shade);
box(23, 66, 53, 1, shade);
for (let i = 0; i < 4; i++) box(81, 28 + i * 3, 5, 1, ink);
round(25, 25, 48, 35, dark, 3);
round(26, 26, 47, 34, white, 3);
round(27, 27, 45, 32, ink, 4);
round(29, 29, 41, 28, "#142984", 3);
round(30, 30, 40, 27, blue, 3);
for (let y = 33; y < 55; y += 3) box(31, y, 38, 1, "#2547e7");
box(33, 32, 6, 1, sky);
box(32, 33, 1, 3, sky);
for (let x of [42, 55]) round(x, 38, 3, 7, white, 1);
sprite(42, 47, ["ww...........ww", ".ww.........ww.", "..wwwwwwwwwww.."]);
box(25, 62, 6, 2, ink);
box(26, 62, 4, 1, blue);
box(61, 63, 3, 1, ink);
box(67, 62, 5, 3, ink);
box(68, 63, 3, 1, "#53e29d");
round(26, 69, 55, 4, ink, 1);
box(28, 69, 51, 2, dark);
round(17, 71, 74, 13, ink, 2);
box(19, 73, 70, 9, shade);
box(19, 73, 58, 8, cream);
box(19, 73, 58, 1, white);
box(77, 73, 2, 9, ink);
for (let x = 22; x < 38; x += 3) box(x, 76, 1, 4, dark);
box(52, 76, 20, 2, ink);
box(66, 79, 5, 1, dark);
box(81, 75, 6, 1, dark);
// Sleeping tuxedo, with a white half-moustache and sock tips.
const black = "#10111b",
  coat = "#20212b",
  bib = "#f9fcff",
  silver = "#c9d2dc";
round(44, 5, 36, 15, black, 7);
round(46, 7, 32, 12, coat, 6);
box(55, 7, 14, 1, gloss);
sprite(29, 1, [
  "...ff..............ff...",
  "...fof............fof...",
  "...fpof..........fopf...",
  "...fppofffffffffooppf...",
  "..fooooggggggggoooooof..",
  "..foooooooooooooooooof..",
  ".foooooooooooooooooooof.",
  ".foooooooooooooooooooof.",
  ".foooooooooooooooooooof.",
  ".foohhhhoooooooohhhhoof.",
  ".fohoooohoooooohoooo hof.".replace(" ", ""),
  ".fooooooooogggoooooooof.",
  "ffoowwwwwwoffoooooooooff",
  ".foowwwwwwwwwooooooooof.",
  "..ffwwwwwwwwwwwoooooff..",
  "....fffwwwwwwwwwwfff....",
  ".......ffffffffff.......",
]);
for (const x of [33, 54]) {
  round(x, 16, 8, 7, black, 2);
  round(x + 1, 17, 6, 5, coat, 1);
  round(x + 1, 19, 6, 3, bib, 1);
  box(x + 4, 21, 1, 1, silver);
}
// Keyboard and wired mouse.
for (let i = 0; i < 10; i++) {
  let x = 15 - Math.floor(i / 2);
  box(x, 83 + i, 57, 1, ink);
  if (i > 0 && i < 8) box(x + 2, 83 + i, 53, 1, i === 7 ? shade : cream);
}
for (let j = 0; j < 3; j++)
  for (let i = 0; i < 13; i++)
    if (j !== 2 || i < 3 || i > 8) box(17 + i * 4 - j, 85 + j * 2, 3, 1, ink);
box(27, 89, 23, 1, ink);
// A seated cat with a white blaze, chest and hind legs.
round(76, 89, 44, 6, "#dedace", 3);
round(80, 64, 28, 28, black, 8);
round(82, 66, 24, 24, coat, 7);
round(94, 74, 16, 18, black, 6);
round(96, 76, 12, 14, coat, 5);
round(81, 65, 17, 17, bib, 5);
round(84, 69, 11, 15, bib, 3);
round(96, 81, 10, 10, bib, 3);
for (const x of [82, 90]) {
  round(x, 78, 8, 14, black, 2);
  box(x + 1, 78, 6, 12, bib);
  box(x + 1, 79, 6, 4, coat);
  box(x + 6, 84, 1, 6, silver);
  box(x + 3, 89, 1, 1, silver);
}
round(97, 87, 20, 5, black, 2);
round(106, 85, 12, 5, black, 2);
round(114, 79, 5, 10, black, 2);
box(100, 88, 11, 1, gloss);
sprite(76, 48, [
  "..ff..................ff..",
  "..fof................fof..",
  "..fpof..............fopf..",
  "..fppofffffffffffffooppf..",
  "..fpppoogggoowwoggoopppf..",
  ".fooooooooooowwooooooooof.",
  ".foooooooooowwwooooooooof.",
  "fooooooooooowwwwooooooooof",
  "foooeeeoooowwwwwoooeeeooof",
  "fooeeffeeoowwwwwoeeffeeoof",
  "fooewffeeoowwwwwoewffeeoof",
  "fwooefeeooowwwwwooefeeoowf",
  "fwwwooooowwwwwwwwooooowwwf",
  "ffwwwwwoowwwfffwwwwwwwwwff",
  ".fwwwwwwwwwwwfwwwwwwwwwwf.",
  "ffwwwwwwwwwffwffwwwwwwwwff",
  "...ffwwwwwwwwwwwwwwwwff...",
  ".....fffwwwwwwwwwwfff.....",
  "........fwwwwwwwwf........",
]);
// Render only the moving pixels on separate transparent layers.
function layer(draw) {
  const background = grid;
  grid = [];
  draw();
  const svg = pathsForFrame();
  grid = background;
  return svg;
}
function sequence(name, seconds, frames, keys) {
  return frames
    .map((frame, i) => {
      const stops = keys
        .map(([time, index]) => `${time}%{opacity:${i === index ? 1 : 0}}`)
        .join("");
      return `<style>@keyframes ${name}${i}{${stops}}@media(prefers-reduced-motion:no-preference){#${name}${i}{animation:${name}${i} ${seconds}s steps(1,end) infinite}}</style><g id="${name}${i}" opacity="${i === 0 ? 1 : 0}">${frame}</g>`;
    })
    .join("");
}
const tails = [0, 1, 2, 3, 4, -1, -2].map((bend) =>
  layer(() => {
    round(72, 12, 10, 22, black, 4);
    round(74, 13, 6, 19, coat, 2);
    box(75, 13, 2, 9, gloss);
    box(71, 13, 6, 6, coat);

    // Keep the root still and curl progressively towards the tip.
    for (let y = 19; y <= 33; y++) {
      const shift = Math.round(bend * ((y - 19) / 14) ** 2);
      const row = grid[y];
      grid[y] = [];
      row.forEach((c, x) => (grid[y][x + shift] = c));
    }
  }),
);
const lids = [0, 1, 2].map((stage) =>
  layer(() => {
    if (!stage) return;
    for (const x of [79, 93]) {
      box(x, 56, 6, stage === 1 ? 1 : 4, fur);
      if (stage === 1) box(x + 1, 59, 4, 1, fur);
      else {
        box(x + 1, 58, 4, 1, silver);
        box(x, 57, 1, 1, silver);
        box(x + 5, 57, 1, 1, silver);
      }
    }
  }),
);
const swish = sequence("tail", 7.6, tails, [
  [0, 0],
  [24, 1],
  [25, 2],
  [26, 3],
  [27, 4],
  [29, 3],
  [30, 2],
  [31, 1],
  [32, 0],
  [33, 5],
  [34, 6],
  [36, 5],
  [37, 0],
  [38, 1],
  [40, 0],
  [100, 0],
]);
const blink = sequence("eyes", 6.3, lids, [
  [0, 0],
  [19, 1],
  [19.7, 2],
  [21.4, 1],
  [22.1, 0],
  [82, 1],
  [82.7, 2],
  [84, 1],
  [84.7, 0],
  [100, 0],
]);
save("computer", 121, 99, swish + blink);
