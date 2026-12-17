// Draw on an integer grid, then combine horizontal runs into crisp SVG paths.
import { writeFileSync } from "node:fs";
const ink = "#191b33",
  white = "#fffdf0",
  cream = "#f2e7cb",
  shade = "#c6bda8",
  dark = "#938e8b",
  blue = "#294ef5",
  sky = "#88caff",
  orange = "#ff9846",
  ginger = "#d5612b",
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
function save(name, w, h) {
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
  writeFileSync(
    "public/images/" + name + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      w +
      " " +
      h +
      '" shape-rendering="crispEdges">' +
      [...paths]
        .map(([c, d]) => '<path fill="' + c + '" d="' + d + '"/>')
        .join("") +
      "</svg>",
  );
  grid = [];
}
function sprite(x, y, rows) {
  rows.forEach((r, j) =>
    [...r].forEach((ch, i) => {
      const c = {
        k: ink,
        o: orange,
        g: ginger,
        w: white,
        s: cream,
        b: blue,
        y: yellow,
      }[ch];
      if (c) box(x + i, y + j, 1, 1, c);
    }),
  );
}
const cat = [
  "...kk........kk..............",
  "...kok......kok..............",
  "...kookkkkkkook...kkkkkk.....",
  "...kogogogogookkkkoogoookk...",
  "..koooogogoooookooogogoogok..",
  "..kooooooooooookooogogooook..",
  "..koookooookoookoooooooooook.",
  "..kwookowwokowwkoookkkkkoook.",
  "kkkwwwowkkwowwwkkkkoooooookk.",
  "..kkwwwwwwwwwwkoookkkkkkkk...",
  "kk..kkkkkkkkkkkoook..........",
  "....kwwk...kwwkkkk...........",
  ".....kk.....kk...............",
];
sprite(1, 1, cat);
save("cat", 31, 15);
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
star(102, 57, "y");
star(18, 9, "b");
for (const [x, y] of [
  [5, 54],
  [88, 6],
  [99, 39],
  [15, 66],
  [32, 3],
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
// Tail draped over the side.
round(48, 6, 32, 14, ink, 6);
round(50, 8, 28, 11, orange, 5);
for (let i = 0; i < 3; i++) box(60 + i * 5, 8, 2, 4, ginger);
round(72, 13, 13, 22, ink, 4);
round(74, 14, 9, 19, orange, 3);
box(73, 15, 7, 4, orange);
for (let y of [20, 25]) box(74, y, 9, 2, ginger);
round(75, 29, 7, 4, white, 1);
sprite(31, 2, [
  "...kk..............kk..",
  "...kok............kok..",
  "...kook..........kook..",
  "...kowokkkkkkkkkkowok..",
  "...kowooogogogoooowok..",
  "..koooooogogogoooooook.",
  "..koooooooooooooooooook",
  ".kooooooooooooooooooook",
  ".kooooooooooooooooooook",
  ".koooooooooowooooooooowk",
  ".kwookkkkoowwwookkkkoowk",
  ".kwwkooo kwwwwwkooo kwwk".replaceAll(" ", "o"),
  "kkwwwwwwwwwkkwwwwwwwwwkk",
  ".kwwwwwwwwwwwwwwwwwwwwk",
  "..kkwwwwwwwwwwwwwwwwkk.",
  "....kkkkkkkkkkkkkkkk...",
]);
for (let x of [35, 53]) {
  round(x, 17, 9, 6, ink);
  round(x + 1, 18, 7, 4, white, 1);
  box(x + 3, 20, 1, 2, shade);
  box(x + 5, 20, 1, 2, shade);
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
sprite(89, 75, [
  "..kkkkk",
  ".......kk",
  ".........k",
  ".........k",
  ".......kk",
  "..kkkkk",
  "kk",
  "k",
]);
round(80, 82, 16, 10, ink, 4);
round(82, 84, 12, 6, shade, 2);
round(82, 84, 10, 5, cream, 2);
box(87, 84, 1, 3, ink);
box(82, 87, 11, 1, ink);
save("computer", 112, 99);
