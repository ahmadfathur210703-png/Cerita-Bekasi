// KUROGANE story (music + SFX only). The "VO" is a silent 36 s clock track; words are silent cue markers.
import fs from "node:fs";
const cues = [["fajar",0.2],["derek",2.4],["gerbang",3.9],["ren",5.3],["masuk",8.1],["aula",10.7],["jalan",11.6],["tribun",13.0],["diam",14.8],["papan",16.0],["shiba",17.3],
 ["tarik",18.4],["jatuh",19.2],["kaget",20.0],["debu",21.0],["tatap",22.4],["ukir",23.6],["pahat",23.9],
 ...[1,2,3,4,5,6,7,8].map((i)=>[`h${i}`,24.4+(i-1)*0.5]),["naik",28.7],["berbalik",30.2],["rendah",31.6],["fajar2",33.5],["sirene",34.0],["akhir",35.6]];
fs.writeFileSync("stories/kurogane/words.json", JSON.stringify(cues.map(([w,t])=>[w,t,+(t+0.25).toFixed(2)])));
const letter = (i) => ({ at: `h${i}`, set: { [`papan-baru.h${i}`]: 1, ...(i===1?{"papan-baru.serpih":1}:{}) }, fade: 0, sfx: i%2 ? ["tick","click"] : ["stamp"] });
const story = {
  id: "kurogane", title: "KUROGANE",
  vo: { file: "audio/kurogane.wav", offset: 0.8 }, words: "words.json", world: "tetsuya",
  captions: "off", tail: 1.0,
  cast: [
    { id: "ren", look: "pemuda", name: "Kurogane Ren", custom: { hairStyle: "messy", hair: "#0e0e10", top: "jacket", topColor: "#6a6f76", trim: "#e6e2da", legs: "#24272d", feet: "shoe", sandal: "#1a1a1c", skin: "#c99a74", face: { jaw: 0.7, cheek: 0.3, brow: 0.8, chin: 0.6 } } },
    { id: "siswa1", look: "pemuda-kaos", name: "Siswa", custom: { top: "jacket", topColor: "#2a3142", trim: "#1a1e28", legs: "#1d2028", feet: "shoe" } },
    { id: "siswa2", look: "pemuda", name: "Siswa", custom: { hairStyle: "crop", top: "jacket", topColor: "#6a3a22", trim: "#3a2014", legs: "#1d2028", feet: "shoe" } },
  ],
  titleCard: { at: 0.6, until: 4.6, text: "KUROGANE" },
  endCard: { text: "PENGUASA GERBANG", seconds: 3.5 },
  scenes: [
    { at: 0, place: "pelabuhan", time: "dawn", mood: "mystery", cast: {}, beats: [
      { at: "fajar", shot: "drone", sfx: "wind-gust" },
      { at: "derek", sfx: "foghorn" },
      { at: "gerbang", sfx: "wind-gust" } ] },
    { at: "ren", place: "gerbang", mood: "tense", cast: { ren: { at: "jalan" } }, beats: [
      { at: "ren", do: "walk", to: "gerbang-dalam", face: "serious" },
      { at: "masuk", do: "walk", to: "halaman", face: "serious" } ] },
    { at: "aula", place: "aula", time: "night", mood: "tense", cast: { ren: { at: "masuk" }, siswa1: { at: "siswa-1", do: "sit" }, siswa2: { at: "siswa-2", do: "sit" } }, beats: [
      { at: "aula", do: "stand", target: "papan-shiba", face: "serious", sfx: "door-close", shot: "medium" },
      { at: "jalan", do: "walk", to: "bawah-papan", face: "serious" },
      { at: "tribun", do: "look", who: ["siswa1", "siswa2"], target: "ren", face: "uneasy" },
      { at: "diam", do: "look", who: "siswa2", target: "ren", face: "serious", shot: "cu", quiet: true },
      { at: "papan", show: "papan-shiba", quiet: true },
      { at: "shiba", do: "look", target: "papan-shiba", face: "serious" },
      { at: "tarik", do: "reach", target: "rantai-tarik:grip", face: "serious", sfx: ["creak", "click"] },
      { at: "jatuh", show: "papan-shiba", shot: "wide", move: { obj: "papan-shiba", to: [100, -5.85], dur: 0.5 }, sfx: "whoosh" },
      { at: "kaget", do: "startle", who: ["siswa1", "siswa2"], target: "papan-shiba", hit: true, sfx: ["slam", "boom"], fade: 0,
        set: { "papan-shiba.up": 0, "papan-shiba.flat": 1, "rantai-tarik.visible": 0} },
      { at: "tatap", do: "turn", target: "siswa1", face: "serious", shot: "medium" } ] },
    { at: "ukir", place: "aula", mood: "tense", cut: "fade", set: { "papan-baru.visible": 1 }, cast: { ren: { at: "ukir" }, siswa1: { at: "siswa-1", do: "sit" }, siswa2: { at: "siswa-2", do: "sit" } }, beats: [
      { at: "ukir", do: "kneel", target: "papan-baru:ukir", face: "serious", shot: "profile" },
      letter(1), letter(2),
      { at: "h3", show: "papan-baru", shot: { type: "high", target: "papan-baru:top" }, set: { "papan-baru.h3": 1 }, fade: 0, sfx: ["tick", "click"] },
      letter(4), letter(5),
      { at: "h6", do: "kneel", target: "papan-baru:ukir", shot: "medium", set: { "papan-baru.h6": 1 }, fade: 0, sfx: ["stamp"] },
      letter(7), letter(8) ] },
    { at: "naik", place: "aula", mood: "reveal", set: { "papan-baru.visible": 0, "papan-kurogane.visible": 1 }, cast: { ren: { at: "ukir" }, siswa1: { at: "siswa-1", do: "sit" }, siswa2: { at: "siswa-2", do: "sit" } }, beats: [
      { at: "naik", show: "papan-kurogane", shot: { type: "long", target: "papan-kurogane" }, hit: true, sfx: ["creak"] },
      { at: "berbalik", do: "turn", target: "siswa1", face: "serious" },
      { at: "rendah", do: "stand", target: "siswa1", face: "serious", shot: "low" } ] },
    { at: "fajar2", place: "pelabuhan", time: "day", mood: "warm", cut: "fade", cast: {}, beats: [
      { at: "fajar2", shot: "drone" },
      { at: "sirene", sfx: ["foghorn", "wind-gust"] },
      { at: "akhir", sfx: "foghorn" } ] },
  ],
};
fs.writeFileSync("stories/kurogane/story.json", JSON.stringify(story, null, 1));
