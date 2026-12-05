// Generates the KUROGANE world + objects (data only). Run: node stories/kurogane/gen-world.mjs
import fs from "node:fs";
const P = Math.PI;
const W = (f, o) => fs.writeFileSync(f, JSON.stringify(o, null, 1));
const rust = (c) => ({ color: c, roughness: 0.85, metal: 0.35, texture: "noise" });

// ── objects ──
const objs = [];
// shipping containers
for (const [id, c] of [["kontainer-karat", "#9a4a24"], ["kontainer-biru", "#34536e"], ["kontainer-abu", "#6b7279"], ["kontainer-merah", "#7a2e22"]]) {
  objs.push({ id, doc: "20 ft shipping container, corrugated sides", parts: [
    { shape: "box", size: [6.06, 2.59, 2.44], at: [0, 1.295, 0], mat: rust(c) },
    { shape: "box", size: [0.06, 2.35, 0.05], at: [-2.85, 1.29, 1.235], mat: rust(c), repeat: { n: 29, step: [0.2, 0, 0] }, mirror: "z" },
    { shape: "box", size: [6.1, 0.12, 2.48], at: [0, 2.56, 0], mat: rust("#3a3430") },
    { shape: "box", size: [6.1, 0.12, 2.48], at: [0, 0.06, 0], mat: rust("#3a3430") },
    { shape: "rod", from: [3.04, 0.2, 0.5], to: [3.04, 2.4, 0.5], r: 0.03, mat: "steel", mirror: "z" },
  ] });
}
// ship-to-shore gantry crane, boom reaching toward +z (sea)
objs.push({ id: "derek-pelabuhan", doc: "ship-to-shore gantry crane, rust orange, boom over the water (+z)", parts: [
  { shape: "box", size: [1.2, 30, 1.2], at: [-7, 15, -6], mat: rust("#a8502a"), mirror: "x" },
  { shape: "box", size: [1.2, 30, 1.2], at: [-7, 15, 6], mat: rust("#a8502a"), mirror: "x" },
  { shape: "box", size: [15.2, 1.4, 1.4], at: [0, 12, -6], mat: rust("#a8502a"), repeat: { n: 2, step: [0, 0, 12] } },
  { shape: "box", size: [1.4, 1.4, 13.2], at: [-7, 12, 0], mat: rust("#a8502a"), mirror: "x" },
  { shape: "box", size: [2.2, 2.2, 62], at: [-3.5, 31, 8], mat: rust("#b5562a"), mirror: "x" },
  { shape: "box", size: [9, 1.2, 1.2], at: [0, 31, -22], mat: rust("#b5562a"), repeat: { n: 5, step: [0, 0, 12] } },
  { shape: "rod", from: [-3.5, 31, -6], to: [0, 44, 0], r: 0.45, mat: rust("#a8502a"), mirror: "x" },
  { shape: "rod", from: [-3.5, 31, 6], to: [0, 44, 0], r: 0.45, mat: rust("#a8502a"), mirror: "x" },
  { shape: "rod", from: [0, 44, 0], to: [0, 32, 36], r: 0.12, mat: "steel" },
  { shape: "rod", from: [0, 44, 0], to: [0, 32, -20], r: 0.12, mat: "steel" },
  { shape: "box", size: [3, 2.6, 3.4], at: [0, 28.4, 14], mat: rust("#3c4a58") },
  { shape: "box", size: [2.4, 0.9, 0.1], at: [0, 28.7, 15.72], mat: "glass" },
  { shape: "box", size: [6, 3.5, 7], at: [0, 33.5, -18], mat: rust("#59626c") },
  { shape: "box", size: [2.2, 1.2, 2.2], at: [-7, 0.6, -6], mat: rust("#2e3236"), mirror: "x", repeat: { n: 2, step: [0, 0, 12] } },
] });
// cargo ship
objs.push({ id: "kapal-kargo", doc: "cargo ship moored along the quay (long axis x), containers on deck", parts: [
  { shape: "box", size: [76, 7, 13], at: [0, 3.5, 0], mat: rust("#2c3844"), round: 0.3 },
  { shape: "box", size: [76.2, 1.4, 13.2], at: [0, 1.2, 0], mat: rust("#6a2a1e") },
  { shape: "box", size: [11, 11, 12], at: [-29, 12.5, 0], mat: rust("#b9bdbf") },
  { shape: "box", size: [11.2, 1.0, 12.2], at: [-29, 16.2, 0], mat: "glass" },
  { shape: "cyl", r: 1.6, h: 6, at: [-32, 21, 0], mat: rust("#8a3a22") },
  { shape: "box", size: [6, 2.6, 11], at: [-15, 8.3, 0], mat: rust("#9a4a24"), repeat: { n: 7, step: [7, 0, 0] } },
  { shape: "box", size: [6, 2.6, 11], at: [-11.5, 10.9, 0], mat: rust("#34536e"), repeat: { n: 5, step: [7, 0, 0] } },
  { shape: "box", size: [6, 2.6, 11], at: [-8, 13.5, 0], mat: rust("#6b7279"), repeat: { n: 3, step: [7, 0, 0] } },
] });
// school gate + boundary wall
objs.push({ id: "gerbang-sekolah", doc: "rusted iron school gate, open inward (-z), concrete pillars, sign SMA TETSUYA, wall on both sides", anchors: { front: [0, 0, 1.5] }, parts: [
  { shape: "box", size: [0.8, 3.4, 0.8], at: [2.6, 1.7, 0], mat: "concrete:#7d8288", mirror: "x" },
  { shape: "box", size: [1.0, 0.2, 1.0], at: [2.6, 3.5, 0], mat: "concrete:#5d6268", mirror: "x" },
  { shape: "box", size: [6.0, 0.16, 0.16], at: [0, 4.3, 0], mat: rust("#4a3428") },
  { shape: "rod", from: [2.6, 3.6, 0], to: [2.6, 4.4, 0], r: 0.06, mat: rust("#4a3428"), mirror: "x" },
  { shape: "box", size: [3.6, 0.7, 0.06], at: [0, 4.75, 0], mat: rust("#3a2c24") },
  { shape: "text", size: [3.4, 0.55], text: "SMA TETSUYA", ink: "#d9cbb4", bg: "#3a2c24", at: [0, 4.75, 0.035] },
  { shape: "rod", from: [-2.15, 0.08, -0.15], to: [-2.15, 0.08, -2.3], r: 0.035, mat: rust("#5a3a28"), mirror: "x" },
  { shape: "rod", from: [-2.15, 1.1, -0.15], to: [-2.15, 1.1, -2.3], r: 0.03, mat: rust("#5a3a28"), mirror: "x" },
  { shape: "rod", from: [-2.15, 2.2, -0.15], to: [-2.15, 2.2, -2.3], r: 0.035, mat: rust("#5a3a28"), mirror: "x" },
  { shape: "rod", from: [-2.15, 0.05, -0.2], to: [-2.15, 2.35, -0.2], r: 0.022, mat: rust("#5a3a28"), mirror: "x", repeat: { n: 15, step: [0, 0, -0.14] } },
  { shape: "box", size: [36, 2.6, 0.35], at: [21, 1.3, 0], mat: "concrete:#6d7278", mirror: "x" },
  { shape: "box", size: [36.1, 0.12, 0.45], at: [21, 2.62, 0], mat: "concrete:#4d5258", mirror: "x" },
] });
// bleachers: 4 tiers, front faces +z
objs.push({ id: "tribun", doc: "old wooden gym bleachers, 4 tiers 14 m long, front faces +z", anchors: { front: [0, 0, 2.2] }, parts: [
  ...[0, 1, 2, 3].map((i) => ({ shape: "box", size: [14, 0.45 * (i + 1) - 0.06, 0.8], at: [0, (0.45 * (i + 1) - 0.06) / 2, 1.2 - 0.8 * i], mat: "paint:#2c333b" })),
  ...[0, 1, 2, 3].map((i) => ({ shape: "box", size: [14, 0.06, 0.82], at: [0, 0.45 * (i + 1) - 0.03, 1.2 - 0.8 * i], mat: "planks:#6b4a30" })),
  { shape: "rod", from: [-7, 2.0, -1.55], to: [7, 2.0, -1.55], r: 0.03, mat: rust("#4a4f55") },
  { shape: "rod", from: [-7, 1.8, -1.55], to: [-7, 2.85, -1.55], r: 0.03, mat: rust("#4a4f55"), repeat: { n: 8, step: [2, 0, 0] } },
] });
// seated student stand-in (silhouette in the dark), origin on the sitting surface; front +z
objs.push({ id: "siswa-duduk", doc: "stand-in: a seated student in a dark uniform, seen as a silhouette in the dark tribune", parts: [
  { shape: "box", size: [0.34, 0.14, 0.36], at: [0, 0.07, 0.0], mat: "fabric:#262b36", round: 0.05 },
  { shape: "box", size: [0.3, 0.13, 0.42], at: [0, 0.1, 0.36], mat: "fabric:#1f232c", round: 0.05 },
  { shape: "box", size: [0.26, 0.44, 0.12], at: [0, -0.15, 0.56], mat: "fabric:#1f232c", round: 0.04 },
  { shape: "capsule", r: 0.17, h: 0.28, at: [0, 0.42, -0.02], mat: "fabric:#2a303c", scale: [1.05, 1, 0.75] },
  { shape: "capsule", r: 0.055, h: 0.3, at: [0.2, 0.36, 0.06], rot: [-25, 0, 0], mat: "fabric:#2a303c", mirror: "x" },
  { shape: "sphere", r: 0.11, at: [0, 0.8, 0.0], mat: { color: "#5a4234", roughness: 0.7 }, scale: [0.9, 1.08, 0.95] },
  { shape: "sphere", r: 0.115, at: [0, 0.84, -0.025], mat: { color: "#121316", roughness: 0.9 }, scale: [0.95, 0.85, 0.95] },
] });
// hanging chains from the ceiling (two), origin = bottom ends
const chain = (x, h, extra = {}) => ({ shape: "torus", R: 0.045, r: 0.011, at: [x, 0.04, 0], rot: [0, 0, 90], mat: rust("#4b4440"), repeat: { n: Math.round(h / 0.08), step: [0, 0.08, 0], stepRot: [0, 90, 0] }, ...extra });
objs.push({ id: "gantungan-rantai", doc: "two rusty chains from the ceiling holding the name board", parts: [
  chain(-1.3, 3.72), chain(1.3, 3.72),
  { shape: "box", size: [3.2, 0.1, 0.25], at: [0, 3.75, 0], mat: rust("#3a3d42") },
] });
objs.push({ id: "rantai-tarik", doc: "a loose chain hanging from the board's corner down to hand height", anchors: { grip: [0, 0.2, 0] }, parts: [chain(0, 2.04)] });
// name boards: up (hanging / standing) or flat (lying on the floor). origin = bottom centre.
const board = (id, text, col, doc, extra = []) => ({ id, doc, bounds: [3.32, 0.99, 0.14], states: { up: 1, flat: 0 }, parts: [
  { shape: "box", size: [3.2, 0.9, 0.12], at: [0, 0.45, 0], mat: `wood:${col}`, when: "up" },
  { shape: "box", size: [3.32, 0.08, 0.14], at: [0, 0.04, 0], mat: "darkwood", when: "up", repeat: { n: 2, step: [0, 0.82, 0] } },
  { shape: "text", size: [2.95, 0.62], text, ink: "#1a0e08", bg: col, at: [0, 0.45, 0.062], when: "up" },
  { shape: "torus", R: 0.05, r: 0.012, at: [1.3, 0.93, 0], mat: rust("#4b4440"), mirror: "x", when: "up" },
  { shape: "box", size: [3.2, 0.12, 0.9], at: [0, 0.06, 0], mat: `wood:${col}`, rot: [0, 4, 0], when: "flat" },
  { shape: "text", size: [2.95, 0.62], text, ink: "#1a0e08", bg: col, at: [0, 0.123, 0], rot: [-90, 4, 0], when: "flat" },
  ...extra,
] });
objs.push(board("papan-shiba", "SHIBA DAIGO", "#7a4e2c", "the old carved name board of the current ruler, SHIBA DAIGO"));
objs.push(board("papan-kurogane", "KUROGANE", "#a2703f", "the new carved name board KUROGANE"));
// the blank board lying on the floor that Ren carves letter by letter
const L = "KUROGANE".split("");
objs.push({ id: "papan-baru", doc: "a fresh wooden board lying on the floor, letters K-U-R-O-G-A-N-E appear as they are carved, wood chips", anchors: { ukir: [0, 0.13, 0.3], top: [0, 0.12, 0] },
  states: Object.fromEntries([...L.map((_, i) => [`h${i + 1}`, 0]), ["serpih", 0]]),
  parts: [
    { shape: "box", size: [3.2, 0.12, 0.9], at: [0, 0.06, 0], mat: "wood:#a2703f" },
    ...L.map((ch, i) => ({ shape: "text", size: [0.34, 0.6], text: ch, ink: "#1a0e08", bg: "#a2703f", at: [1.225 - i * 0.35, 0.123, -0.02], rot: [90, 180, 0], when: `h${i + 1}` })),
    { shape: "pile", size: [3.4, 0.015, 0.6], count: 90, r: 0.006, colors: ["#d8b080", "#c89a68"], at: [0, 0.012, 0.75], when: "serpih" },
  ] });
// dust burst after the board hits the floor
const puff = (s, op, rr) => [[-1.2, 0.3, 0.1, rr], [0, 0.35, -0.1, rr * 1.15], [1.2, 0.3, 0.1, rr], [-0.6, 0.6, 0, rr * 0.8], [0.7, 0.6, 0, rr * 0.8]].map(([x, y, z, r]) => ({ shape: "sphere", r, at: [x, y, z], scale: [1.4, 0.6, 0.8], mat: { color: "#9a8a76", roughness: 1, opacity: op }, when: s }));
objs.push({ id: "debu", doc: "dust cloud on impact (states d1 dense, d2 spreading)", states: { d1: 0, d2: 0 }, parts: [...puff("d1", 0.42, 0.55), ...puff("d2", 0.2, 0.8)] });
// harbour bits
objs.push({ id: "laut", doc: "dark harbour water", walkable: true, parts: [{ shape: "box", size: [260, 0.1, 70], at: [0, 0.05, 0], mat: { color: "#1b2a36", roughness: 0.25, metal: 0.4 } }] });
objs.push({ id: "bolder", doc: "mooring bollard", parts: [{ shape: "cyl", r: 0.22, r2: 0.28, h: 0.6, at: [0, 0.3, 0], mat: rust("#2e3236") }, { shape: "cyl", r: 0.3, h: 0.08, at: [0, 0.64, 0], mat: rust("#2e3236") }] });
for (const o of objs) W(`assets/objects/${o.id}.json`, o);

// ── world ──
const objects = [];
objects.push({ use: "laut", id: "laut", at: [0, 92] });
objects.push({ use: "kapal-kargo", id: "kapal", at: [10, 66] });
for (const [i, x] of [-34, 0, 34].entries()) objects.push({ use: "derek-pelabuhan", id: `derek-${i + 1}`, at: [x, 48] });
for (const x of [-48, -20, -14, 14, 20, 48]) objects.push({ use: "bolder", at: [x, 56.3] });
const cols = ["kontainer-karat", "kontainer-biru", "kontainer-abu", "kontainer-merah"];
let k = 0;
for (const z of [20, 23, 32, 35]) for (let x = -46; x <= 46; x += 6.6) {
  if (Math.abs(x) < 14 && z < 25) continue; // keep the road view open
  const h = 1 + ((k * 7 + Math.round(x)) % 3 === 0 ? 1 : 0) + (k % 5 === 0 ? 1 : 0);
  for (let j = 0; j < h; j++) objects.push({ use: cols[(((k + j * 3 + Math.round(x / 6.6)) % 4) + 4) % 4], at: [x, j * 2.6, z] });
  k++;
}
objects.push({ use: "gerbang-sekolah", id: "gerbang", at: [0, 0] });
// gym
const GX = 100;
objects.push({ use: "tribun", id: "tribun", at: [91.7, 0], yaw: P / 2 });
const sil = [];
const tiers = [[1, 0.9, 92.1], [2, 1.35, 91.3], [3, 1.8, 90.5]];
let s = 0;
for (const [ti, y, x] of tiers) for (let z = -6.3; z <= 6.3; z += 1.05) { s++; if ((s * 5) % 7 === 0) continue; sil.push({ use: "siswa-duduk", at: [x, y, z + (ti % 2) * 0.35], yaw: P / 2 }); }
for (const z of [-6.2, -5.2, 5.3, 6.3]) sil.push({ use: "siswa-duduk", at: [92.9, 0.45, z], yaw: P / 2 });
objects.push(...sil);
objects.push({ use: "gantungan-rantai", id: "rantai", at: [GX, 4.2, -6] });
objects.push({ use: "papan-shiba", id: "papan-shiba", at: [GX, 3.3, -5.85] });
objects.push({ use: "rantai-tarik", id: "rantai-tarik", at: [GX + 1.3, 1.26, -5.79] });
objects.push({ use: "papan-kurogane", id: "papan-kurogane", at: [GX, 3.3, -6.12], states: { visible: 0 } });
objects.push({ use: "papan-baru", id: "papan-baru", at: [104.5, -0.4], states: { visible: 0 } });


const world = {
  id: "tetsuya",
  doc: "SMA Tetsuya on a foggy harbour: container stacks, gantry cranes, a cargo ship, the rusted school gate in a concrete wall; and the school's old dark gym hall with wooden bleachers and a hanging name board",
  times: ["dawn", "day", "dusk", "night"],
  fog: 0.45,
  ambient: "#b8c6dc",
  ground: { size: 260, material: "concrete:#6a6f75", hills: 0 },
  paths: [{ id: "jalan", points: [[-120, 7], [120, 7]], width: 9, material: "asphalt" }, { id: "halaman", points: [[0, 2], [0, -14]], width: 5, material: "concrete:#80858a" }],
  buildings: [
    { rect: [-26, -40, 26, -18], height: 13, color: "#58616b", windows: false },
    { rect: [-60, -36, -32, -16], height: 9, color: "#4f5761", windows: false },
    { rect: [32, -38, 64, -16], height: 10, color: "#4a525b", windows: false },
    { rect: [-110, 13, -62, 30], height: 14, color: "#5d5a56", sign: "GUDANG 7", windows: false },
    { rect: [62, 13, 110, 30], height: 12, color: "#56595e", sign: "GUDANG 9", windows: false },
    { rect: [66, -70, 120, -10], height: 16, color: "#4d545c", windows: false },
    { rect: [-70, -100, 70, -60], height: 20, color: "#454c54", windows: false },
    { rect: [-120, -70, -66, -10], height: 15, color: "#50565d", windows: false },
  ],
  rooms: [{
    id: "aula", rect: [90, -10, 110, 10], height: 8, floor: "planks:#8a6444", walls: "concrete:#a2acb6", wainscot: "#4e5a66", ceiling: "paint:#6a737e",
    openings: [
      { wall: "south", at: 100, type: "double-door", id: "pintu-aula" },
      ...[-6, -1, 4].map((z) => ({ wall: "east", at: z, type: "window", w: 3, h: 2.2, sill: 4.4 })),
      ...[-6, 0, 6].map((z) => ({ wall: "west", at: z, type: "window", w: 2.6, h: 1.8, sill: 4.8 })),
    ],
  }],
  objects,
  lights: [
    { type: "spot", id: "sinar-jendela", at: [109.2, 6.2, -1], target: [102, 0, -2], color: "#ffc48a", i: 1.4 },
    { type: "tube", id: "lampu-rusak", at: [100, 7.9, 3], color: "#a8c4e0", i: 1.8 },
    { type: "panel", id: "lampu-atap", at: [102, 7.9, -1.5], color: "#b8cce4", i: 1.3 },
    { type: "bulb", id: "lampu-tribun", at: [94.2, 4.3, -0.4], i: 2.8, color: "#ffb070" },
    { type: "bulb", id: "lampu-papan", at: [100, 6.8, -4.6], i: 1.7, color: "#ffc080" },
    { type: "bulb", id: "lampu-ukir", at: [104.5, 5.2, 1.2], i: 1.8, color: "#ffb878" },
    { type: "lamp-post", id: "lampu-jalan-1", at: [-8, 0, 11.8] },
    { type: "lamp-post", id: "lampu-jalan-2", at: [8, 0, 11.8] },
    { type: "lamp-post", id: "lampu-dermaga", at: [-16, 0, 52] },
    { type: "lamp-post", id: "lampu-dermaga-2", at: [18, 0, 52] },
  ],
  places: {
    pelabuhan: { doc: "the foggy harbour: cranes, container stacks, the ship, the road along the school wall", kind: "exterior", area: [-60, -12, 60, 58], view: "gerbang", ambience: "sea", surface: "stone",
      marks: { dermaga: { at: [0, 44], yaw: P, doc: "on the quay" } }, establish: [0, 3, 2, 34, 26, 0] },
    gerbang: { doc: "in front of and just inside the rusted school gate", kind: "exterior", area: [-14, -14, 14, 16], view: "gerbang", ambience: "sea", surface: "stone",
      marks: { jalan: { at: [0.3, 3.4], yaw: P, doc: "on the road outside the gate, facing it" }, "gerbang-dalam": { at: [0.3, 0.3], yaw: P, doc: "between the pillars" }, halaman: { at: [0.3, -2.7], yaw: P, doc: "inside the school yard, facing the school" } } },
    aula: { doc: "the dark old gym hall: bleachers with students along the west wall, the name board hanging on chains in the middle near the north end, broken high windows east", kind: "interior", rooms: ["aula"], view: "papan-shiba", ambience: "hall", surface: "wood",
      marks: {
        masuk: { at: [101.2, 3.2], yaw: P, doc: "inside the hall, facing the board" },
        "bawah-papan": { at: [101.55, -4.9], yaw: P, doc: "under the board, at the pull chain" },
        ukir: { at: [104.5, 0.75], yaw: P, doc: "kneeling at the new board on the floor" },
        "siswa-1": { at: [92.95, 1.0], yaw: P / 2, seat: 0.45, doc: "front row of the bleachers" },
        "siswa-2": { at: [92.95, -2.4], yaw: P / 2, seat: 0.45, doc: "front row of the bleachers" },
      } },
  },
};
W("stories/kurogane/tetsuya.world.json", world);
console.log(`objects ${objs.length}, world objects ${objects.length}`);
