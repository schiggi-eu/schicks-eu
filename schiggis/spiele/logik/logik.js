/* Logikspiele: gemeinsame Basis und fünf Spiele. Texte in T, Level in level-<spiel>.js */
(function () {
"use strict";
const ID = document.documentElement.dataset.game, LV = window.LEVELS;
const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], LANGS = ["en", "de", "pl"];

// ---------- Texte
const T = {
  en: { all: "All games", levels: "Levels", level: "Level", play: "Play level", solved: "solved", of: "of", e: "Deep sea", f: "Workshop", design: "Design", lang: "Language", sound: "Sound",
    start: "Warm-up", hard: "Hard", vhard: "Very hard", ext: "Extreme", toext: "Up to extreme", sub: "The deeper you go, the harder it gets.", undo: "Undo", reset: "Start over", rules: "Rules", ok: "Got it",
    win: "Solved!", winm: "You needed {n} moves. The shortest solution takes {b}.", winb: "{n} moves. That is the shortest solution possible!", winx: "Level {l} is done.", next: "Next level", list: "All levels", again: "Play again", last: "That was the last level. Outstanding!",
    moves: "moves", best: "shortest solution", turns: "turns", sup: "outlets supplied", left: "mirrors left", hit: "targets hit", stars: "stars placed", per: "per row, column, region", up: "Up", down: "Down", lft: "Left", rgt: "Right" },
  de: { all: "Alle Spiele", levels: "Levels", level: "Level", play: "Spiele Level", solved: "geschafft", of: "von", e: "Tiefsee", f: "Werkstück", design: "Design", lang: "Sprache", sound: "Ton",
    start: "Einstieg", hard: "Schwer", vhard: "Sehr schwer", ext: "Extrem", toext: "Bis extrem", sub: "Je tiefer, desto schwerer.", undo: "Rückgängig", reset: "Neu starten", rules: "Regeln", ok: "Alles klar",
    win: "Geschafft!", winm: "Du hast {n} Züge gebraucht. Die kürzeste Lösung hat {b}.", winb: "{n} Züge. Kürzer geht es nicht!", winx: "Level {l} ist gelöst.", next: "Nächstes Level", list: "Alle Levels", again: "Noch einmal", last: "Das war das letzte Level. Großartig!",
    moves: "Züge", best: "kürzeste Lösung", turns: "Drehungen", sup: "Abnehmer versorgt", left: "Spiegel übrig", hit: "Ziele getroffen", stars: "Sterne gesetzt", per: "je Zeile, Spalte, Gebiet", up: "Hoch", down: "Runter", lft: "Links", rgt: "Rechts" },
  pl: { all: "Wszystkie gry", levels: "Poziomy", level: "Poziom", play: "Graj: poziom", solved: "ukończone", of: "z", e: "Głębia", f: "Warsztat", design: "Wygląd", lang: "Język", sound: "Dźwięk",
    start: "Na początek", hard: "Trudne", vhard: "Bardzo trudne", ext: "Ekstremalne", toext: "Aż do ekstremalnych", sub: "Im głębiej, tym trudniej.", undo: "Cofnij", reset: "Od nowa", rules: "Zasady", ok: "Jasne",
    win: "Udało się!", winm: "Liczba ruchów: {n}. Najkrótsze rozwiązanie: {b}.", winb: "Liczba ruchów: {n}. Krócej się nie da!", winx: "Poziom {l} ukończony.", next: "Następny poziom", list: "Wszystkie poziomy", again: "Jeszcze raz", last: "To był ostatni poziom. Znakomicie!",
    moves: "ruchy", best: "najkrótsze rozwiązanie", turns: "obroty", sup: "zasilone odbiorniki", left: "pozostałe lustra", hit: "trafione cele", stars: "ustawione gwiazdy", per: "na wiersz, kolumnę, obszar", up: "W górę", down: "W dół", lft: "W lewo", rgt: "W prawo" }
};
const N = {
  kisten: { en: ["Crates on Ice", "Push every crate onto a ring. Wooden crates slide until something stops them. The heavy crate only moves one square, and only if you take a run-up: one step in the same direction right before the push."],
    de: ["Kisten auf Eis", "Schiebe jede Kiste auf einen Ring. Holzkisten rutschen, bis etwas sie stoppt. Die schwere Kiste bewegt sich nur ein Feld und nur mit Anlauf: Geh direkt davor einen Schritt in dieselbe Richtung."],
    pl: ["Skrzynie na lodzie", "Przesuń każdą skrzynię na pierścień. Drewniane skrzynie ślizgają się, aż coś je zatrzyma. Ciężka skrzynia przesuwa się tylko o jedno pole i tylko z rozbiegu: tuż przed pchnięciem zrób krok w tym samym kierunku."],
    tip: { en: "Too heavy! Take a run-up.", de: "Zu schwer! Nimm Anlauf.", pl: "Za ciężka! Weź rozbieg." } },
  zwei: { en: ["Two at Once", "One move steers both robots. Orange follows you, blue does the opposite left and right. Use the blocks to get them out of step, avoid the holes, and bring both onto their targets at the same time."],
    de: ["Zwei auf einmal", "Ein Zug bewegt beide Roboter. Orange folgt dir, Blau geht links und rechts genau umgekehrt. Bring sie an den Blöcken aus dem Takt, meide die Löcher und stelle beide gleichzeitig auf ihr Ziel."],
    pl: ["Dwóch naraz", "Jeden ruch porusza oba roboty. Pomarańczowy idzie za tobą, niebieski w lewo i w prawo robi odwrotnie. Wykorzystaj bloki, żeby zgubiły wspólny krok, omijaj dziury i ustaw oba jednocześnie na ich celach."],
    tip: { en: "Careful, a hole!", de: "Vorsicht, Loch!", pl: "Uwaga, dziura!" } },
  rohre: { en: ["Pipes under Pressure", "Tap a pipe to turn it. Every fork splits the pressure in half. Each circle needs exactly its number in its own colour. No pipe may stay open, and every piece is used."],
    de: ["Rohre unter Druck", "Tippe auf ein Rohr, um es zu drehen. Jede Gabelung halbiert den Druck. Jeder Kreis braucht genau seine Zahl in seiner Farbe. Kein Rohr bleibt offen, und jedes Teil wird gebraucht."],
    pl: ["Rury pod ciśnieniem", "Dotknij rury, aby ją obrócić. Każde rozgałęzienie dzieli ciśnienie na pół. Każde koło potrzebuje dokładnie swojej liczby w swoim kolorze. Żadna rura nie może zostać otwarta i każdy element jest potrzebny."] },
  laser: { en: ["Laser Lab", "Tap an empty square to place a mirror, tap again to turn it, and once more to remove it. Yellow splitters let the beam through and also deflect it. A coloured filter only lets its own colour pass. Violet needs red and blue together."],
    de: ["Laserlabor", "Tippe auf ein leeres Feld, um einen Spiegel zu setzen, noch einmal zum Drehen, ein drittes Mal zum Entfernen. Gelbe Teiler lassen den Strahl durch und lenken ihn zugleich ab. Ein Farbfilter lässt nur seine Farbe durch. Violett braucht Rot und Blau zusammen."],
    pl: ["Laboratorium laserowe", "Dotknij pustego pola, aby ustawić lustro, jeszcze raz, aby je obrócić, i trzeci raz, aby je usunąć. Żółty rozdzielacz przepuszcza promień i jednocześnie go odbija. Filtr przepuszcza tylko swój kolor. Fioletowy cel potrzebuje naraz czerwonego i niebieskiego."],
    tip: { en: "No mirrors left.", de: "Kein Spiegel mehr übrig.", pl: "Nie ma już luster." } },
  sterne: { en: ["Star Battle", "Every row, every column and every region gets exactly {k}. Stars never touch, not even diagonally. Tap once for a cross (no star here), twice for a star. Drag to draw several crosses."],
    de: ["Sternenschlacht", "Jede Zeile, jede Spalte und jedes Gebiet bekommt genau {k}. Sterne berühren sich nie, auch nicht schräg. Einmal tippen: Kreuz (hier kein Stern), zweimal: Stern. Ziehen setzt mehrere Kreuze."],
    pl: ["Gwiezdna bitwa", "W każdym wierszu, każdej kolumnie i każdym obszarze: {k}. Gwiazdy nigdy się nie stykają, nawet na ukos. Jedno dotknięcie: krzyżyk (tu nie ma gwiazdy), dwa: gwiazda. Przeciągnij, aby postawić kilka krzyżyków."],
    k: { en: ["one star", "two stars"], de: ["einen Stern", "zwei Sterne"], pl: ["dokładnie jedna gwiazda", "dokładnie dwie gwiazdy"] } }
};

// ---------- Speicher
const mem = {}, get = (k, d) => { try { const v = localStorage.getItem("logik." + k); return v === null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } };
const put = (k, v) => { mem[k] = v; try { localStorage.setItem("logik." + k, JSON.stringify(v)); } catch (e) { /* privater Modus */ } };
const drop = k => { delete mem[k]; try { localStorage.removeItem("logik." + k); } catch (e) { /* privater Modus */ } };
let lang = get("lang", null); if (!LANGS.includes(lang)) { const n = (navigator.language || "de").slice(0, 2); lang = LANGS.includes(n) ? n : "de"; }
let skin = get("skin", "e") === "f" ? "f" : "e", snd = get("sound", true) !== false;
const t = k => T[lang][k], name = () => N[ID][lang][0];
const rule = l => { let r = N[ID][lang][1]; if (N[ID].k) r = r.replace("{k}", N[ID].k[lang][(l ? l.k : 2) - 1]); return r; };
const tier = n => n <= 3 ? t("start") : n <= 20 ? t("hard") : n <= 27 ? t("vhard") : t("ext");

// ---------- Ton
let ac;
function tone(f, d, type, v, w) { if (!snd) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + (w || 0); o.type = type || "sine"; o.frequency.setValueAtTime(f, s); g.gain.setValueAtTime(v || .06, s); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); } catch (e) { /* ohne Ton */ } }
const S = { step: () => tone(300, .06, "sine", .035), turn: () => tone(520, .07, "triangle", .05), slide: () => { tone(190, .22, "triangle", .07); tone(130, .12, "sine", .08, .16); }, no: () => tone(120, .13, "square", .025), good: () => tone(880, .18, "sine", .05), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .5, "sine", .07, i * .11)) };

// ---------- Zeichnen
const R = (x, y, w, h, f, r, e) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" fill="${f}" ${e || ""}/>`;
const P = (d, c, w, e, cap) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap || "butt"}" stroke-linejoin="round" ${e || ""}/>`;
const C = (x, y, r, f, e) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e || ""}/>`;
const X = (x, y, s, z, f) => `<text x="${x}" y="${y + z * .355}" font-size="${z}" font-weight="700" text-anchor="middle" fill="${f}" font-family="inherit">${s}</text>`;
const G = (x, y, b, e) => `<g transform="translate(${x * 100} ${y * 100})" ${e || ""}>${b}</g>`;
const lg = (id, cs, h) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${cs.map(c => `<stop offset="${c[0]}" stop-color="${c[1]}"/>`).join("")}</linearGradient>`;
const two = (id, a, b) => lg(id, [[0, a], [1, b]]);
const METAL = [[0, "#23404f"], [.28, "#a9c6d3"], [.5, "#5c7d8d"], [1, "#142a37"]];
const DEF = {
  e: lg("mv", METAL) + lg("mh", METAL, 1) + two("ti", "#123b51", "#0b2a3c") + two("s0", "#5fe0ff", "#0a8fb5") + two("s1", "#ffc56b", "#e07a00") + two("s2", "#dcc2ff", "#9a63e0") + two("fl", "#17506b", "#103f57") + two("fm", "#1a5774", "#124660") + two("wf", "#3c7f9d", "#1d5069") + two("cr", "#ffc56b", "#e88a12") + two("cf", "#b45f00", "#7d3e00") + two("sl", "#8ea6b3", "#4e6675") + two("sf", "#354c5a", "#1c2f3a") + two("bl", "#8fdcff", "#1583b5"),
  f: two("ti", "#fffdf8", "#f1e8d8") + two("s0", "#2fc0e2", "#007c9e") + two("s1", "#ffab45", "#d96a00") + two("s2", "#b98ae8", "#7a3fb5") + two("fl", "#e9f7fb", "#d6eef6") + two("fm", "#dff2f8", "#cbe8f2") + two("wf", "#cdbd9f", "#b19f7e") + two("cr", "#e9b178", "#d08f50") + two("cf", "#99602b", "#7a481a") + two("sl", "#5e7482", "#3d525f") + two("sf", "#2b3d48", "#1b2932") + two("bl", "#4fc4e6", "#0076a3")
};
const E = () => skin === "e";
const LIQ = { e: ["#12c4ef", "#ff9f1c", "#b98cff"], f: ["#0094ba", "#f07d00", "#8a4fc4"] }, LHI = { e: ["#a6f0ff", "#ffe0a8", "#ead9ff"], f: ["#7fd8ee", "#ffc98a", "#d3b3f2"] }, LDK = ["#00566f", "#a34d00", "#532a80"];
function bot(blue, face) {
  const m = blue ? "bl" : "s1", d = blue ? "#003f5e" : "#8a4300", o = face || 0;
  return `<ellipse cx="50" cy="84" rx="30" ry="8" fill="#021019" opacity=".4"/><path d="M20 62V44A30 32 0 0 1 80 44V62Q80 82 50 82Q20 82 20 62Z" fill="url(#${m})"/><path d="M20 62Q20 82 50 82Q80 82 80 62Q66 72 50 72Q34 72 20 62Z" fill="${d}" opacity=".55"/>` +
    R(28, 33, 44, 28, "#06202f", 14) + R(28, 33, 44, 28, "none", 14, `stroke="${blue ? "#e3f9ff" : "#ffe0b0"}" stroke-width="3"`) + C(42 + o, 47, 4.6, "#8cecff") + C(58 + o, 47, 4.6, "#8cecff") + P("M34 41Q38 37 46 37", "#fff", 2.6, 'opacity=".8"', "round") + P("M28 27Q36 17 48 15", "#fff", 4, 'opacity=".6"', "round") + R(47, 2, 6, 11, d, 3) + C(50, 2, 5, blue ? "#ffc56b" : "#8cecff");
}
// Wände als zusammenhängende Blöcke; is(x,y) = Wand sichtbar
function wall(x, y, is) {
  const L = is(x - 1, y), Q = is(x + 1, y), D = is(x, y + 1), U = is(x, y - 1);
  return G(x, y, R(-.5, -18, 101, 101, E() ? "#a9d9ea" : "#f7efe1") + (D ? "" : R(-.5, 82, 101, 22, "url(#wf)")) + (L ? "" : P(`M1.5 -18V${D ? 82 : 83}`, "#fff", 3, 'opacity=".55"')) + (U ? "" : P("M0 -16.5H100", "#fff", 4, 'opacity=".9"')) + (Q ? "" : R(96, -18, 4.5, 101, "#04202f", 0, 'opacity=".13"')));
}
const ice = (x, y, sh) => R(-.5, -.5, 101, 101, (x + y) % 2 ? "url(#fl)" : "url(#fm)") + ((x * 5 + y * 3) % 7 < 2 ? P("M18 42L42 18M30 50L50 30", "#fff", 3.4, `opacity="${E() ? .2 : .9}"`, "round") : "") + (sh ? R(-.5, -.5, 101, 26, E() ? "#021019" : "#5b8494", 0, 'opacity=".28"') : "");
const ring = c => (E() ? C(50, 50, 42, "#ff9f1c", 'opacity=".14"') : "") + C(50, 50, 27, "none", `stroke="${c}" stroke-width="5"`) + C(50, 50, 7, c);

// ---------- Spiele: init, act → neuer Zustand | {no:…} | null, won, base (fest), dyn (neu gezeichnet), pcs (bewegte Figuren), stats
const GAMES = {};
GAMES.kisten = {
  dir: true, open: true, vb: l => [0, -20, l.w * 100, l.h * 100 + 26],
  init: l => ({ p: l.p, l: l.l.slice(), s: l.s.slice(), d: -1, n: 0 }),
  act(l, s, a) {
    const o = DX[a.d] + DY[a.d] * l.w, n = s.p + o, occ = i => l.m[i] === "#" || s.l.includes(i) || s.s.includes(i);
    if (l.m[n] === "#") return null;
    const z = { p: n, l: s.l.slice(), s: s.s.slice(), d: a.d, n: s.n + 1 }; let i = s.s.indexOf(n);
    if (i >= 0) { if (occ(n + o)) return { no: "s" + i }; if (s.d !== a.d) return { no: "s" + i, tip: 1 }; z.s[i] = n + o; z.fx = "slide"; return z; }
    i = s.l.indexOf(n);
    if (i >= 0) { let m = n; while (!occ(m + o)) m += o; if (m === n) return { no: "l" + i }; z.l[i] = m; z.len = Math.abs(m - n) / Math.abs(o); z.fx = "slide"; }
    return z;
  },
  won: (l, s) => s.l.concat(s.s).every(i => l.g.includes(i)),
  base(l) {
    let b = "", fl = i => l.m[i] === ".", W = l.w; const is = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= l.h || fl(y * W + x)) return false; for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) { const u = x + a, v = y + c; if (u >= 0 && v >= 0 && u < W && v < l.h && fl(v * W + u)) return true; } return false; };
    for (let i = 0; i < l.m.length; i++) if (fl(i)) { const x = i % W, y = i / W | 0; b += G(x, y, ice(x, y, is(x, y - 1)) + (l.g.includes(i) ? ring(E() ? "#ffc56b" : "#d96a00") : "")); }
    for (let i = 0; i < l.m.length; i++) if (is(i % W, i / W | 0)) b += wall(i % W, i / W | 0, is);
    return b;
  },
  pcs(l, s) {
    const on = i => l.g.includes(i), ok = `<g class="glow">${C(78, 6, 13, "#1c9c5b", 'stroke="#fff" stroke-width="3"')}${P("M72 6L77 11L85 1", "#fff", 4, "", "round")}</g>`;
    const crate = '<ellipse cx="50" cy="90" rx="42" ry="9" fill="#021019" opacity=".35"/>' + R(11, 66, 78, 22, "url(#cf)", 4) + R(11, -2, 78, 72, "url(#cr)", 5) + P("M37 0V68M63 0V68", "#8a4a0c", 2.4, 'opacity=".55"') + R(11, 6, 78, 11, "#c97a26") + R(11, 50, 78, 11, "#c97a26") + [18, 82].map(a => C(a, 11.5, 2.6, "#5e3306") + C(a, 55.5, 2.6, "#5e3306")).join("") + R(13, -1, 74, 2.6, "#fff", 1.3, 'opacity=".6"');
    const heavy = '<ellipse cx="50" cy="91" rx="44" ry="9" fill="#021019" opacity=".45"/>' + R(8, 64, 84, 26, "url(#sf)", 4) + R(8, -6, 84, 76, "url(#sl)", 6) + R(17, 3, 66, 58, "#263b47", 5, 'opacity=".55"') + P("M41 24A9 9 0 1 1 59 24", "#e8f1f5", 4) + '<path d="M36 26H64L70 52H30Z" fill="#e8f1f5"/>' + R(10, -5, 80, 2.6, "#fff", 1.3, 'opacity=".6"');
    return s.l.map((i, k) => ({ id: "l" + k, i, h: crate + (on(i) ? ok : ""), len: s.len })).concat(s.s.map((i, k) => ({ id: "s" + k, i, h: heavy + (on(i) ? ok : "") })), [{ id: "p", i: s.p, h: bot(false, s.d === 0 ? 5 : s.d === 2 ? -5 : 0) }]);
  },
  stats: (l, s) => [[s.n, "moves"], [l.n, "best"]]
};
GAMES.zwei = {
  dir: true, vb: l => [0, 0, l.w * 100, l.h * 100],
  init: l => ({ a: l.a, b: l.b, n: 0, d: -1 }),
  act(l, s, a) {
    const st = (p, d) => { const x = p % l.w + DX[d], y = (p / l.w | 0) + DY[d]; return x < 0 || y < 0 || x >= l.w || y >= l.h || l.m[y * l.w + x] === "#" ? p : y * l.w + x; };
    const A = st(s.a, a.d), B = st(s.b, a.d % 2 ? a.d : 2 - a.d);
    if (A === B || (A === s.b && B === s.a)) return { no: "a" }; if (A === s.a && B === s.b) return null;
    if (l.m[A] === "o") return { no: "a", tip: 1 }; if (l.m[B] === "o") return { no: "b", tip: 1 };
    return { a: A, b: B, n: s.n + 1, d: a.d };
  },
  won: (l, s) => s.a === l.ga && s.b === l.gb,
  base(l) {
    let b = "", W = l.w; const e = E(), is = (x, y) => x >= 0 && y >= 0 && x < W && y < l.h && l.m[y * W + x] === "#";
    for (let i = 0; i < l.m.length; i++) {
      const x = i % W, y = i / W | 0; let c = R(1.5, 1.5, 97, 97, "url(#ti)", 9, e ? 'stroke="#2a5b74" stroke-width="1.2"' : "");
      if (l.m[i] === "o") c += C(50, 50, 38, e ? "#2a5b74" : "#bfae8c") + C(50, 53, 34, "#010a11") + `<ellipse cx="50" cy="62" rx="26" ry="20" fill="#000"/>`;
      if (i === l.ga) c += R(17, 17, 66, 66, "none", 14, `stroke="${e ? "#ff9f1c" : "#d96a00"}" stroke-width="8"`) + R(42, 42, 16, 16, e ? "#ff9f1c" : "#d96a00", 3);
      if (i === l.gb) c += C(50, 50, 33, "none", `stroke="${e ? "#5fd4ff" : "#0076a3"}" stroke-width="8"`) + C(50, 50, 9, e ? "#5fd4ff" : "#0076a3");
      b += G(x, y, c);
    }
    for (let i = 0; i < l.m.length; i++) if (l.m[i] === "#") b += G(i % W, i / W | 0, `<ellipse cx="50" cy="92" rx="46" ry="9" fill="#021019" opacity=".35"/>` + R(4, 60, 92, 34, e ? "url(#wf)" : "#0b5268", 9) + R(4, 2, 92, 74, e ? "#a9d9ea" : "#2b8ba8", 9) + R(9, 3, 82, 3, "#fff", 2, `opacity="${e ? .9 : .5}"`));
    return b;
  },
  pcs: (l, s) => { const o = s.d === 0 ? 5 : s.d === 2 ? -5 : 0; return [{ id: "a", i: s.a, h: bot(false, o) }, { id: "b", i: s.b, h: bot(true, -o) }]; },
  stats: (l, s) => [[s.n, "moves"], [l.n, "best"]]
};
const rot = (m, k) => { k %= 4; return ((m << k) | (m >> (4 - k))) & 15; };
const EP = [[100, 50], [50, 100], [0, 50], [50, 0]];
function pathOf(m) {
  const ds = [0, 1, 2, 3].filter(d => m >> d & 1);
  if (ds.length === 2 && (ds[1] - ds[0]) % 2) { const a = EP[ds[0]], c = EP[ds[1]], f = p => [p[0] + (50 - p[0]) * .5523, p[1] + (50 - p[1]) * .5523]; return [ds, `M${a}C${f(a)} ${f(c)} ${c}`]; }
  if (ds.length === 2) return [ds, `M${EP[ds[0]]}L${EP[ds[1]]}`];
  return [ds, ds.map(d => `M50 50L${EP[d]}`).join("")];
}
// Wasserlauf: Farbe je Feld (Bitmaske), Druck je Abnehmer, offene Enden
function flow(l, r) {
  const m = l.m.map((x, i) => rot(x, r[i])), W = l.w, col = m.map(() => 0), amt = {}, max = 4096; let open = 0;
  const nb = (i, d) => { const x = i % W + DX[d], y = (i / W | 0) + DY[d]; return x < 0 || y < 0 || x >= W || y >= l.h ? -1 : y * W + x; };
  for (let i = 0; i < m.length; i++) for (let d = 0; d < 4; d++) if (m[i] >> d & 1) { const j = nb(i, d); if (j < 0 || !(m[j] >> ((d + 2) % 4) & 1)) open++; }
  l.s.forEach((src, k) => { const seen = {}, st = [[src, -1, l.q[k]]]; while (st.length) { const [i, f, q] = st.pop(); if (seen[i]) continue; seen[i] = 1; col[i] |= 1 << k; const ds = [0, 1, 2, 3].filter(d => m[i] >> d & 1 && d !== f); if (l.o[i] && i !== src) amt[i] = q; ds.forEach(d => { const j = nb(i, d); if (j >= 0 && m[j] >> ((d + 2) % 4) & 1) st.push([j, (d + 2) % 4, q / ds.length]); }); } });
  const good = Object.keys(l.o).filter(i => col[i] === 1 << l.o[i][0] && amt[i] === l.o[i][1]);
  return { m, col, amt, open, good, all: good.length === Object.keys(l.o).length && !open && col.every(c => c) };
}
GAMES.rohre = {
  vb: l => [0, 0, l.w * 100, l.h * 100], init: l => ({ r: l.m.map(() => 0), n: 0 }),
  act(l, s, a) { const r = s.r.slice(); r[a.i]++; return { r, n: s.n + 1, tap: a.i, fx: "turn" }; },
  won: (l, s) => flow(l, s.r).all, base: () => "",
  dyn(l, s) {
    const F = flow(l, s.r), e = E(); let b = "";
    F.m.forEach((m, i) => {
      const k = [0, 1, 0, 2, 0, 0, 0][F.col[i] - 1], mix = F.col[i] && ![1, 2, 4].includes(F.col[i]), wet = F.col[i] > 0, [ds, d] = pathOf(m), jn = ds.length !== 2; let bg = R(2, 2, 96, 96, "url(#ti)", 10), c = "";
      const L = mix ? "#8b8f7a" : LIQ[skin][k], H = mix ? "#c9ccb8" : LHI[skin][k], dot = (w, f, o) => jn ? C(50, 50, w / 2, f, o ? `opacity="${o}"` : "") : "";
      if (e) {
        bg += R(2.8, 2.8, 94.4, 94.4, "none", 9.5, 'stroke="#2a5b74" stroke-width="1.4"');
        if (wet) c += P(d, L, 66, 'opacity=".1"') + P(d, L, 52, 'opacity=".14"');
        c += P(d, "#6f98ab", 35) + dot(35, "#6f98ab") + P(d, "#0a2231", 29) + dot(29, "#0a2231");
        if (wet) c += P(d, L, 24) + dot(24, L) + P(d, H, 6, 'opacity=".6" transform="translate(-4 -4)"');
        if (!jn) c += P(d, "#fff", 2.4, 'opacity=".5" transform="translate(-10.5 -10.5)"');
        ds.forEach(q => { const [x, y] = EP[q]; c += q % 2 ? R(x - 23, y - 7, 46, 14, "url(#mh)", 2) : R(x - 7, y - 23, 14, 46, "url(#mv)", 2); });
      } else {
        const dk = mix ? "#5b5f4c" : wet ? LDK[k] : "#a8997e", bd = wet ? L : "#d8ccb6", hi = wet ? H : "#f3ebdc";
        bg += R(6, 2, 88, 4, "#fff", 2); c += P(d, "#7a6a4a", 38, 'opacity=".28" transform="translate(0 5)"') + P(d, dk, 36) + dot(36, dk) + P(d, bd, 29) + dot(29, bd) + P(d, hi, 5, 'opacity=".8" transform="translate(-6 -6)"');
        ds.forEach(q => { const [x, y] = EP[q]; c += q % 2 ? R(x - 23, y - 9, 46, 18, dk, 3) + R(x - 20, y - 9, 7, 18, hi, 2, 'opacity=".55"') : R(x - 9, y - 23, 18, 46, dk, 3) + R(x - 9, y - 20, 18, 7, hi, 2, 'opacity=".55"'); });
      }
      let top = ""; const O = l.o[i], si = l.s.indexOf(i);
      if (O) {
        const [o, q] = O, ok = F.good.includes(String(i)), part = !ok && wet, txt = part ? "#04202f" : ok ? "#04202f" : e ? "#fff" : "#1c2f3a";
        top = e ? C(50, 50, 33, "#02121c") + C(50, 50, 31, ok ? `url(#s${o})` : part ? "#cfdde4" : "#0a2231", `stroke="${LIQ.e[o]}" stroke-width="5"`) : `<ellipse cx="50" cy="56" rx="33" ry="33" fill="#7a6a4a" opacity=".35"/>` + C(50, 50, 33, LDK[o]) + C(50, 48, ok ? 30 : 26, ok ? `url(#s${o})` : part ? "#e9e2d2" : "#fffdf8");
        top += ok || !part ? X(50, 49, q, 30, txt) : X(50, 40, q, 24, txt) + X(50, 63, mix || F.col[i] !== 1 << o ? "×" : F.amt[i] >= 1 ? F.amt[i] : "<1", 17, "#a32d00");
      }
      if (si >= 0) top = (e ? R(15, 15, 70, 70, "#02121c", 14) : R(16, 18, 68, 70, LDK[si], 14)) + R(18, 16, 64, 64, `url(#s${si})`, 12) + R(24, 19, 52, 3.5, "#fff", 1.7, 'opacity=".6"') + X(50, 48, l.q[si], 30, "#04202f");
      const x = i % l.w * 100, y = (i / l.w | 0) * 100;
      b += `<svg x="${x}" y="${y}" width="100" height="100" viewBox="0 0 100 100">${bg}<g data-r="${i}" style="transform-origin:50px 50px">${c}</g>${top}</svg>`;
    });
    return b;
  },
  after(l, s, svg) { if (s.tap == null || !svg.animate) return; const g = svg.querySelector(`[data-r="${s.tap}"]`); if (g && g.animate) g.animate([{ transform: "rotate(-90deg)" }, { transform: "none" }], { duration: 150, easing: "ease-out" }); },
  stats: (l, s) => [[s.n, "turns"], [flow(l, s.r).good.length + " " + t("of") + " " + Object.keys(l.o).length, "sup"]]
};
// Laser: 1 Wand, 2 „/“, 3 „\“, 4/5 Teiler, 6 Filter rot, 7 Filter blau, 8 rot, 9 blau, 10 violett, 11 Quelle
function beams(l, m) {
  const g = l.g.map((x, i) => m[i] || x), seg = [[], []], hit = {};
  l.s.forEach((src, c) => {
    if (src < 0) return; const st = [[src, l.d[c]]], seen = {};
    while (st.length) {
      let [i, d] = st.pop(), x = i % l.w, y = i / l.w | 0, a = x, b = y;
      for (;;) {
        x += DX[d]; y += DY[d]; const cut = (f) => seg[c].push([a, b, x - DX[d] * f, y - DY[d] * f]);
        if (x < 0 || y < 0 || x >= l.w || y >= l.h) { cut(.5); break; }
        const j = y * l.w + x, k = g[j]; if (seen[j * 4 + d]) { cut(0); break; } seen[j * 4 + d] = 1;
        if (k === 1 || k === 11) { cut(.5); break; } if (k >= 8) { cut(0); hit[j] = (hit[j] || 0) | 1 << c; break; }
        if ((k === 6 && c) || (k === 7 && !c)) { cut(.2); break; }
        if (k >= 2 && k <= 5) { cut(0); a = x; b = y; if (k >= 4) st.push([j, d]); d = k % 2 ? d ^ 1 : 3 - d; }
      }
    }
  });
  const goals = l.g.map((k, i) => k >= 8 && k <= 10 ? i : -1).filter(i => i >= 0);
  return { seg, hit, goals, good: goals.filter(i => hit[i] === l.g[i] - 7) };
}
GAMES.laser = {
  vb: l => [0, 0, l.w * 100, l.h * 100], init: () => ({ m: {}, n: 0 }),
  act(l, s, a) { if (l.g[a.i]) return null; const m = Object.assign({}, s.m), u = m[a.i]; if (!u) { if (Object.keys(m).length >= l.k) return { no: "", tip: 1 }; m[a.i] = 2; } else if (u === 2) m[a.i] = 3; else delete m[a.i]; return { m, n: s.n + 1, fx: "turn" }; },
  won: (l, s) => { const b = beams(l, s.m); return b.good.length === b.goals.length; },
  base(l) { const e = E(); let b = ""; for (let i = 0; i < l.g.length; i++) b += G(i % l.w, i / l.w | 0, R(1.5, 1.5, 97, 97, e ? "url(#ti)" : "#12303f", 8, `stroke="${e ? "#1d4a61" : "#24495b"}" stroke-width="1.4"`)); return b; },
  dyn(l, s) {
    const B = beams(l, s.m), RC = "#ff4f4a", BC = "#3f8cff", VC = "#c07bff"; let b = "";
    l.g.forEach((k, i) => { if (k === 1) b += G(i % l.w, i / l.w | 0, R(5, 60, 90, 34, "url(#wf)", 9) + R(5, 4, 90, 72, E() ? "#a9d9ea" : "#f7efe1", 9) + R(10, 5, 80, 3, "#fff", 2, 'opacity=".9"')); });
    B.seg.forEach((q, c) => { const f = c ? BC : RC, o = c ? 5 : -5, d = q.map(a => `M${a[0] * 100 + 50 + o} ${a[1] * 100 + 50 + o}L${a[2] * 100 + 50 + o} ${a[3] * 100 + 50 + o}`).join(""); b += P(d, f, 34, 'opacity=".14"', "round") + P(d, f, 20, 'opacity=".22"', "round") + P(d, f, 9, "", "round") + P(d, "#fff", 3, 'opacity=".9"', "round"); });
    const mir = (k, sp) => { const u = k % 2 === 0 ? 1 : -1, d = `M22 ${50 + 28 * u}L78 ${50 - 28 * u}`; return P(d, "#02121c", 18, 'opacity=".6" transform="translate(0 4)"', "round") + P(d, sp ? "#7a5200" : "#5c7d8d", 16, "", "round") + P(d, sp ? "#ffcc4d" : "#e9f8ff", 9, sp ? 'stroke-dasharray="12 13"' : "", "round"); };
    l.g.forEach((k, i) => {
      let c = "";
      if (s.m[i]) c = R(6, 6, 88, 88, "none", 14, 'stroke="#ff9f1c" stroke-width="3" stroke-dasharray="8 8"') + mir(s.m[i], 0);
      if (k === 4 || k === 5) c = R(12, 12, 76, 76, "#ffcc4d", 12, 'opacity=".2"') + mir(k, 1);
      if (k === 6 || k === 7) c = R(36, 8, 28, 84, k === 6 ? RC : BC, 12, 'opacity=".75"') + R(36, 8, 28, 84, "none", 12, 'stroke="#e9f8ff" stroke-width="4"') + C(50, 50, 6, "#fff");
      if (k === 11) { const n = l.s.indexOf(i), f = n ? BC : RC; c = `<g transform="rotate(${l.d[n] * 90} 50 50)">` + R(10, 22, 64, 56, "#dceaf0", 12) + R(10, 62, 64, 16, "#8ea6b3", 8, 'opacity=".6"') + R(68, 36, 22, 28, f, 5) + C(40, 50, 14, f) + "</g>"; }
      if (k >= 8 && k <= 10) {
        const f = [RC, BC, VC][k - 8], ok = B.good.includes(i), h = B.hit[i], d = ["M50 13L87 79H13Z", "M19 19H81V81H19Z", "M50 9L91 50L50 91L9 50Z"][k - 8];
        c = `<path d="${d}" fill="${ok ? f : "#061d2b"}" stroke="${f}" stroke-width="8" stroke-linejoin="round"/>` + (ok ? `<g class="glow">${P(k === 8 ? "M37 57L47 66L64 46" : "M35 51L46 62L66 40", "#fff", 8, "", "round")}</g>` : h && (h & ~(k - 7)) ? P(k === 8 ? "M42 50L58 66M58 50L42 66" : "M40 40L60 60M60 40L40 60", "#fff", 6, "", "round") : "");
      }
      if (c) b += G(i % l.w, i / l.w | 0, c);
    });
    return b;
  },
  stats: (l, s) => { const b = beams(l, s.m); return [[l.k - Object.keys(s.m).length, "left"], [b.good.length + " " + t("of") + " " + b.goals.length, "hit"]]; }
};
GAMES.sterne = {
  drag: true, vb: l => [-4, -4, l.n * 100 + 8, l.n * 100 + 8], init: l => ({ c: new Array(l.n * l.n).fill(0), n: 0 }),
  act(l, s, a) { const c = s.c.slice(); if (a.paint) { if (c[a.i]) return null; c[a.i] = 2; return { c, n: s.n + 1, merge: a.more }; } c[a.i] = c[a.i] === 0 ? 2 : c[a.i] === 2 ? 1 : 0; return { c, n: s.n + 1, fx: "turn" }; },
  bad(l, s) { const n = l.n, st = []; s.c.forEach((v, i) => { if (v === 1) st.push(i); }); const u = {}, bad = new Set(); st.forEach(i => ["r" + (i / n | 0), "c" + i % n, "g" + l.r[i]].forEach(k => (u[k] = u[k] || []).push(i))); Object.values(u).forEach(a => { if (a.length > l.k) a.forEach(i => bad.add(i)); }); st.forEach(i => st.forEach(j => { if (i !== j && Math.abs(i % n - j % n) < 2 && Math.abs((i / n | 0) - (j / n | 0)) < 2) bad.add(i); })); return bad; },
  won(l, s) { return s.c.filter(v => v === 1).length === l.n * l.k && !this.bad(l, s).size; },
  base(l) {
    const n = l.n, e = E(), z = n * 100; let b = R(0, 0, z, z, e ? "#0a2e43" : "#fffdf8", 6), d = "", k = "";
    // Gebiete einfärben: Nachbarn nie gleich
    const adj = Array.from({ length: n }, () => new Set()), c = []; l.r.forEach((g, i) => { [[1, 0], [0, 1]].forEach(([a, q]) => { const x = i % n + a, y = (i / n | 0) + q; if (x < n && y < n && l.r[y * n + x] !== g) { adj[g].add(l.r[y * n + x]); adj[l.r[y * n + x]].add(g); } }); });
    const pal = e ? ["#0f4a66", "#0a2f45", "#1c5f73", "#23406b", "#0b5560"] : ["#fbf2df", "#cfeaf3", "#ffe0ad", "#dfe3f3", "#f3cfb0"]; for (let g = 0; g < n; g++) { let q = 0; while ([...adj[g]].some(h => c[h] === q)) q++; c[g] = q % pal.length; }
    l.r.forEach((g, i) => { b += R(i % n * 100 - .4, (i / n | 0) * 100 - .4, 100.8, 100.8, pal[c[g]]); });
    for (let i = 1; i < n; i++) d += `M${i * 100} 0V${z}M0 ${i * 100}H${z}`;
    l.r.forEach((g, i) => { const x = i % n, y = i / n | 0; if (x < n - 1 && l.r[i + 1] !== g) k += `M${x * 100 + 100} ${y * 100}v100`; if (y < n - 1 && l.r[i + n] !== g) k += `M${x * 100} ${y * 100 + 100}h100`; });
    return b + P(d, e ? "#5b8ea6" : "#8a7a5a", 1.6, 'opacity=".5"') + P(k, e ? "#7de8ff" : "#1c2f3a", 7, "", "round") + R(0, 0, z, z, "none", 8, `stroke="${e ? "#7de8ff" : "#1c2f3a"}" stroke-width="8"`);
  },
  dyn(l, s) {
    const e = E(), bad = this.bad(l, s); let b = ""; const p = [...Array(10)].map((_, i) => { const r = i % 2 ? 15 : 33, a = i * Math.PI / 5; return (50 + Math.sin(a) * r).toFixed(1) + " " + (51 - Math.cos(a) * r).toFixed(1); }).join("L");
    s.c.forEach((v, i) => { if (!v) return; const f = bad.has(i) ? "#ff4f4a" : e ? "#ffc64d" : "#e07800"; b += G(i % l.n, i / l.n | 0, v === 2 ? P("M39 39L61 61M61 39L39 61", e ? "#8fb9d1" : "#6b6048", 5, "", "round") : (e ? C(50, 50, 42, f, 'opacity=".18"') : "") + `<path d="M${p}Z" fill="${f}" stroke="${f}" stroke-width="6" stroke-linejoin="round"/>` + (bad.has(i) ? P("M50 38V54M50 64V65", "#fff", 6, "", "round") : "")); });
    return b;
  },
  stats: (l, s) => [[s.c.filter(v => v === 1).length + " " + t("of") + " " + l.n * l.k, "stars"], [l.k, "per"]]
};
const GM = GAMES[ID];
if (typeof module !== "undefined" || window.LOGIK_TEST) window.LOGIK = { GAMES, T, N };

// ---------- Oberfläche
const app = document.getElementById("app"), IC = { l: "M14.5 5L7.5 12L14.5 19", play: "M8 5L18.5 12L8 19Z", undo: "M8 5L3.5 9.5L8 14M4 9.5H14.5A5.2 5.2 0 0 1 14.5 20H10", reset: "M19.5 12A7.5 7.5 0 1 1 16.8 6.2M17 2.5V6.6H12.9", q: "M9 9A3 3 0 1 1 12 12.4V14M12 17.6V17.7", on: "M4 10V14H8L13 18V6L8 10ZM16.5 9A4 4 0 0 1 16.5 15M19 6.5A8 8 0 0 1 19 17.5", off: "M4 10V14H8L13 18V6L8 10ZM17 10L21 14M21 10L17 14", a0: "M5 12H19M13 6L19 12L13 18", a1: "M12 5V19M6 13L12 19L18 13", a2: "M19 12H5M11 6L5 12L11 18", a3: "M12 19V5M6 11L12 5L18 11" };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const done = () => get(ID + ".done", {});
let cur = 0, l, s, hist, svg, busy, tipT;
const $ = q => app.querySelector(q);
function shell() {
  document.body.className = skin; document.documentElement.lang = lang; document.title = name() + " · Schiggis";
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = E() ? "#0a4560" : "#006b88";
}
function opts() {
  return `<div class="opts"><div class="seg" role="group" aria-label="${t("lang")}">${LANGS.map(k => `<button data-lang="${k}" aria-pressed="${k === lang}">${k.toUpperCase()}</button>`).join("")}</div><div class="seg" role="group" aria-label="${t("design")}">${["e", "f"].map(k => `<button data-skin="${k}" aria-pressed="${k === skin}">${t(k)}</button>`).join("")}</div><button class="snd" data-snd aria-pressed="${snd}" aria-label="${t("sound")}">${ic(snd ? "on" : "off")}</button></div>`;
}
const wide = () => matchMedia("(min-width:1100px) and (min-height:620px)").matches;
function levels() {
  cur = 0; shell(); const d = done(), cnt = Object.keys(d).length; let nx = 0; for (let n = 1; n <= 30 && !nx; n++) if (!d[n]) nx = n; nx = nx || 30;
  const nd = (n, st) => `<button class="nd${d[n] ? " ok" : ""}${n === nx ? " nx" : ""}${n === 30 ? " x" : ""}" data-n="${n}" style="${st || ""}" aria-label="${t("level")} ${n}, ${tier(n)}${d[n] ? ", " + t("solved") : ""}"><span>${n}</span></button>`;
  const rng = (a, b, f) => { let o = ""; for (let n = a; n <= b; n++) o += (f || nd)(n); return o; };
  const go = `<button class="btn pr go" data-n="${nx}">${ic("play")}<span>${t("play")} ${nx}</span></button>`, top = `<header class="top pad"><a class="lnk" href="../index.html">${ic("l")}${t("all")}</a>${opts()}</header>`;
  const three = [["start", 1, 3], ["hard", 4, 20], ["toext", 21, 30]]; let b;
  if (E() && wide()) {
    const px = n => 6.6 + (n - 1) * 2.99, py = n => n <= 3 ? 14 + (n - 1) * 13 : n <= 20 ? 48 + (n - 4) * .65 : 58.4 + (n - 20) * 3.3, pt = a => a.map(p => p.map(v => v.toFixed(2)).join(" "));
    const sm = p => { let o = `M${p[0][0]} ${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(i - 1, 0)], c = p[i], e = p[i + 1], f = p[Math.min(i + 2, p.length - 1)]; o += `C${c[0] + (e[0] - a[0]) / 6} ${c[1] + (e[1] - a[1]) / 6} ${e[0] - (f[0] - c[0]) / 6} ${e[1] - (f[1] - c[1]) / 6} ${e[0]} ${e[1]}`; } return o; };
    const pts = []; for (let n = 1; n <= 30; n++) pts.push([px(n), py(n)]); const V = 'vector-effect="non-scaling-stroke"', lx = Math.min(80, Math.max(14, px(nx))), above = nx > 3;
    b = `<main class="lv">${top}<div class="map"><svg class="cv" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>${two("bed", "#04202f", "#010a11")}</defs><path d="${sm([[0, 4]].concat(pts.map((p, i) => [p[0] - .3, p[1] + 9 + (i % 4 ? 0 : 1.2)]), [[100, 104]]))}L100 100L0 100Z" fill="url(#bed)"/>${P(sm(pts), "#3f7189", 3, V, "round")}${nx > 1 ? P(sm(pts.slice(0, nx)), "#ff9f1c", 13, V + ' opacity=".18"', "round") + P(sm(pts.slice(0, nx)), "#ffb84d", 4, V, "round") : ""}</svg>
      <div class="hd"><h1>${name()}</h1><p class="sub">${cnt} ${t("of")} 30 ${t("solved")}. ${t("sub")}</p></div>
      ${rng(1, 30, n => nd(n, `left:${px(n)}%;top:${py(n)}%`))}
      <div class="pop" style="${above ? `left:${lx}%;bottom:${100 - py(nx) + 7}%` : `left:${px(nx) + 15}%;top:${py(nx) - 4}%`}"><b>${t("level")} ${nx}</b><p>${tier(nx)}</p><button class="btn pr" data-n="${nx}">${ic("play")}<span>${t("play")} ${nx}</span></button></div>
      <p class="tier" style="left:${px(12)}%;top:${py(12) + 6}%;color:#c4dbe6">${t("hard")}</p><p class="tier" style="left:${px(22)}%;top:${py(25) + 14}%;color:#c4dbe6">${t("toext")}</p></div></main>`;
  } else if (E()) b = `<main class="lv">${top}<div class="sn pad"><h1>${name()}</h1><p class="sub">${cnt} ${t("of")} 30 ${t("solved")}. ${t("sub")}</p>${go}${three.map(([k, a, z]) => `<h2>${t(k)}</h2><div class="rw">${rng(a, z)}</div>`).join("")}</div></main>`;
  else b = `<main class="lv">${top}<div class="fl pad"><div class="lf"><h1>${name()}</h1><p class="big">${cnt} ${t("of")} 30</p><p class="sub" style="margin-top:4px">${t("solved")}</p>${go}</div><div class="tray">${three.map(([k, a, z]) => `<h2>${t(k)}</h2><div class="well${z === 3 ? " k3" : ""}">${rng(a, z)}</div>`).join("")}</div></div></main>`;
  app.innerHTML = b;
}
function game(n) {
  cur = n; shell(); l = LV[n - 1]; hist = []; s = get(ID + ".s" + n, null) || GM.init(l); if (GM.won(l, s)) s = GM.init(l);
  view(); if (n === 1 && !get(ID + ".seen", false)) { put(ID + ".seen", true); rules(); }
}
function view() {
  const vb = GM.vb(l), btn = (d, k, q) => `<button class="btn" data-d="${d}" aria-label="${t(k)}" style="grid-area:${q}">${ic("a" + d)}</button>`;
  app.innerHTML = `<main class="gm${GM.dir ? " dp" : ""}"><header class="top pad"><a class="lnk" href="#">${ic("l")}${t("levels")}</a><span class="lb">${t("level")} ${cur} · ${tier(cur)}</span><button class="lnk" data-q aria-label="${t("rules")}">${ic("q")}<b>${t("rules")}</b></button></header>
    <div class="ti pad"><h1>${name()}</h1><p class="ru">${rule(l)}</p></div>
    <div class="bd"><div class="fr ${GM.open ? "op" : "gl"}" style="--r:${(vb[2] / vb[3]).toFixed(4)}"><svg viewBox="${vb.join(" ")}" role="img" aria-label="${name()}, ${t("level")} ${cur}"><defs>${DEF[skin]}</defs><g>${GM.base(l)}</g><g id="dyn"></g></svg></div></div>
    <div class="st pad" aria-live="polite"></div>
    <div class="ct pad"><button class="btn u" data-u>${ic("undo")}<span>${t("undo")}</span></button>${GM.dir ? `<div class="pd">${btn(3, "up", "1/2")}${btn(2, "lft", "2/1")}${btn(0, "rgt", "2/3")}${btn(1, "down", "3/2")}</div>` : ""}<button class="btn n" data-x aria-label="${t("reset")}">${ic("reset")}<span>${t("reset")}</span></button></div></main>`;
  svg = $(".fr>svg"); paint(true);
}
function paint(first) {
  const dyn = svg.querySelector("#dyn");
  if (GM.pcs) GM.pcs(l, s).forEach(p => {
    let g = dyn.querySelector(`[data-p="${p.id}"]`); if (!g) { g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.dataset.p = p.id; g.setAttribute("class", "pc"); g.innerHTML = "<g></g>"; dyn.appendChild(g); }
    const f = `translate(${p.i % l.w * 100}px,${(p.i / l.w | 0) * 100 - (GM.open ? 6 : 0)}px)`; if (g._f !== f) { g.style.transitionDuration = first ? "0s" : p.len > 1 ? p.len * .055 + .06 + "s" : ".11s"; g.style.transform = f; g._f = f; } if (g._h !== p.h) { g.firstChild.innerHTML = p.h; g._h = p.h; }
  }); else { dyn.innerHTML = GM.dyn(l, s); if (GM.after && !first) GM.after(l, s, svg); }
  $(".st").innerHTML = GM.stats(l, s).map(([v, k]) => `<div><b>${v}</b><span>${t(k)}</span></div>`).join("");
  $("[data-u]").disabled = !hist.length;
}
function tip(x) { let e = document.querySelector(".tip"); if (!e) { e = document.createElement("div"); e.className = "tip"; e.setAttribute("role", "status"); document.body.appendChild(e); } e.textContent = x; e.classList.add("on"); clearTimeout(tipT); tipT = setTimeout(() => e.classList.remove("on"), 1500); }
function act(a) {
  if (busy || !cur) return; const z = GM.act(l, s, a); if (!z) return;
  if ("no" in z) { S.no(); if (z.tip) tip(N[ID].tip[lang]); const g = z.no && svg.querySelector(`[data-p="${z.no}"]`); if (g) { const c = g.firstChild; c.classList.remove("sh"); void c.getBoundingClientRect(); c.classList.add("sh"); } return; }
  const g0 = GM.dyn ? GM.stats(l, s)[1][0] : 0; if (!z.merge) hist.push(s); s = z; paint(); (S[z.fx] || S.step)(); if (GM.dyn && ID !== "sterne" && GM.stats(l, s)[1][0] !== g0) S.good();
  if (GM.won(l, s)) { busy = true; drop(ID + ".s" + cur); const d = done(); d[cur] = Math.min(d[cur] || 1e9, s.n); put(ID + ".done", d); const at = cur; setTimeout(() => { busy = false; if (cur === at) win(); }, 520); } else put(ID + ".s" + cur, s);
}
function undo() { if (busy || !hist.length) return; s = hist.pop(); s.tap = null; put(ID + ".s" + cur, s); paint(); S.step(); }
function reset() { if (busy) return; const z = GM.init(l); if (JSON.stringify(z) === JSON.stringify(s)) return; hist.push(s); s = z; put(ID + ".s" + cur, s); paint(); S.turn(); }
function dlg(h, p, bs) {
  const d = document.createElement("dialog"); d.innerHTML = `<h2></h2><p></p>${bs.map((b, i) => `<button class="btn${i ? "" : " pr"}">${b[0]}</button>`).join("")}`; d.querySelector("h2").textContent = h; d.querySelector("p").textContent = p; document.body.appendChild(d);
  [...d.querySelectorAll("button")].forEach((e, i) => e.onclick = () => { d.close(); bs[i][1] && bs[i][1](); }); d.onclose = () => d.remove(); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
const rules = () => dlg(name(), rule(l), [[t("ok")]]);
function win() {
  S.win(); const f = x => x.replace("{n}", s.n).replace("{b}", l.n).replace("{l}", cur), p = GM.dir ? f(t(s.n <= l.n ? "winb" : "winm")) : f(t("winx"));
  const again = [t("again"), () => { s = GM.init(l); hist = []; view(); }], list = [t("list"), () => { location.hash = ""; }];
  dlg(t("win"), cur === 30 ? p + " " + t("last") : p, cur === 30 ? [list, again] : [[t("next"), () => { location.hash = cur + 1; }], again, list]);
}
function route() { document.querySelectorAll("dialog").forEach(d => d.close()); const n = +location.hash.slice(1); busy = false; if (n >= 1 && n <= 30 && n % 1 === 0) game(n); else levels(); window.scrollTo(0, 0); }

// ---------- Eingaben
app.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.n) location.hash = d.n; else if (d.lang) { lang = d.lang; put("lang", lang); levels(); } else if (d.skin) { skin = d.skin; put("skin", skin); levels(); } else if ("snd" in d) { snd = !snd; put("sound", snd); levels(); S.good(); }
  else if ("u" in d) undo(); else if ("x" in d) reset(); else if ("q" in d) rules(); else if (d.d && !e.detail) act({ d: +d.d }); // Tastatur; Finger/Maus siehe pointerdown
});
let ptr = null, rep;
const cellAt = e => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal, x = Math.floor(((e.clientX - r.left) / r.width * v.width + v.x) / 100), y = Math.floor(((e.clientY - r.top) / r.height * v.height + v.y) / 100), W = l.w || l.n, H = l.h || l.n; return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; };
app.addEventListener("pointerdown", e => {
  if (e.button > 0) return; const p = e.target.closest("[data-d]"); if (p) { const d = +p.dataset.d; act({ d }); clearInterval(rep); let w = 0; rep = setInterval(() => { if (++w > 2) act({ d }); }, 130); return; }
  if (!cur || !e.target.closest(".bd")) return; if (GM.dir) { ptr = { x: e.clientX, y: e.clientY }; return; }
  const i = cellAt(e); if (i >= 0) ptr = { i, x: e.clientX, y: e.clientY, was: GM.drag ? s.c[i] : 0 };
});
addEventListener("pointermove", e => {
  if (!ptr || !cur) return;
  if (GM.dir) { const x = e.clientX - ptr.x, y = e.clientY - ptr.y, m = Math.max(Math.abs(x), Math.abs(y)); if (m < (ptr.go ? 44 : 26)) return; act({ d: Math.abs(x) > Math.abs(y) ? (x > 0 ? 0 : 2) : y > 0 ? 1 : 3 }); ptr = { x: e.clientX, y: e.clientY, go: 1 }; return; }
  if (GM.drag && ptr.was === 0) { const i = cellAt(e); if (i >= 0 && (i !== ptr.i || ptr.dr)) { if (!ptr.dr) { act({ i: ptr.i, paint: 1 }); ptr.dr = 1; } act({ i, paint: 1, more: 1 }); } }
});
addEventListener("pointerup", e => { clearInterval(rep); if (ptr && cur && !GM.dir && !ptr.dr && cellAt(e) === ptr.i) act({ i: ptr.i }); ptr = null; });
["pointercancel", "blur"].forEach(k => addEventListener(k, () => { clearInterval(rep); ptr = null; }));
addEventListener("keydown", e => {
  if (!cur || e.ctrlKey && e.key !== "z" || e.metaKey && e.key !== "z" || e.altKey || document.querySelector("dialog")) return; const k = e.key.toLowerCase(), d = { arrowright: 0, d: 0, arrowdown: 1, s: 1, arrowleft: 2, a: 2, arrowup: 3, w: 3 }[k];
  if (GM.dir && d !== undefined) { e.preventDefault(); act({ d }); } else if (k === "z" || k === "u") { e.preventDefault(); undo(); } else if (k === "r") reset();
});
addEventListener("hashchange", route);
let was = wide(); addEventListener("resize", () => { if (!cur && wide() !== was) levels(); was = wide(); });
route();
})();
