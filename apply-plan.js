#!/usr/bin/env node
// Reads factory-layout.json, applies layout-plan.md spec, writes layout.json.
// Re-run after changes to factory or spec.

const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "factory-layout.json");
const OUT = path.join(__dirname, "layout.json");

const data = JSON.parse(fs.readFileSync(SRC, "utf8"));

// ===== Key code helpers =====
const MOD = { ctrl: 256, alt: 512, altgr: 1024, shift: 2048, gui: 4096 };

const K = {
  transparent: { code: 65535, label: { base: { full: "Transparent", "1u": " " } }, categories: ["blanks"] },

  // Letters / digits use shifted variants
  letter: (lower, upper, code) => ({ code, label: { base: lower, shifted: upper } }),
  digit: (d, sym, code) => ({ code, label: { base: d, shifted: sym } }),

  // Modifiers (left HID modifiers used everywhere on this build)
  lctrl: { code: 224, label: { base: { full: "Control", "1u": "Ctrl" } }, location: "left", categories: ["modifier"] },
  lshift: { code: 225, label: { base: "Shift" }, location: "left", categories: ["modifier"] },
  lalt: { code: 226, label: { base: "Alt" }, location: "left", categories: ["modifier"] },
  lgui: { code: 227, label: { base: { full: "Windows", "1u": "Win", short: "W" } }, location: "left", categories: ["modifier"] },

  // Specials
  bksp: { code: 42, label: { base: { full: "Backspace", "1u": "Bksp" } } },
  space: { code: 44, label: { base: "Space" } },
  enter: { code: 40, label: { base: "Enter" } },
  esc: { code: 41, label: { base: "Esc" } },
  tab: { code: 43, label: { base: "Tab" } },

  // Arrows (HID codes 79..82)
  arrowL: { code: 80, label: { base: { full: "Left Arrow", "1u": "Left" } } },
  arrowD: { code: 81, label: { base: { full: "Down Arrow", "1u": "Down" } } },
  arrowU: { code: 82, label: { base: { full: "Up Arrow", "1u": "Up" } } },
  arrowR: { code: 79, label: { base: { full: "Right Arrow", "1u": "Right" } } },

  // Ctrl + key (HID code + 256 = LCTRL)
  ctrlBksp: {
    code: 42 + MOD.ctrl,
    label: { hint: { full: "Ctrl+", "1u": "C+" }, base: { full: "Backspace", "1u": "Bksp" } },
    categories: ["ctrl"],
  },
  ctrlArrowL: {
    code: 80 + MOD.ctrl,
    label: { hint: { full: "Ctrl+", "1u": "C+" }, base: { full: "Left Arrow", "1u": "Left" } },
    categories: ["ctrl"],
  },
  ctrlArrowR: {
    code: 79 + MOD.ctrl,
    label: { hint: { full: "Ctrl+", "1u": "C+" }, base: { full: "Right Arrow", "1u": "Right" } },
    categories: ["ctrl"],
  },

  // F-keys, HID 58..69 = F1..F12
  fkey: (n) => ({ code: 57 + n, label: { base: "F" + n } }),

  // Brackets / braces (HID 47 = [, 48 = ])
  lbracket: { code: 47, label: { base: "[", shifted: "{" } },
  rbracket: { code: 48, label: { base: "]", shifted: "}" } },
  lbrace: { code: 47 + MOD.shift, label: { hint: null, base: "{" }, categories: ["with-modifiers", "shift"], baseCode: 47 },
  rbrace: { code: 48 + MOD.shift, label: { hint: null, base: "}" }, categories: ["with-modifiers", "shift"], baseCode: 48 },

  // Layer triggers (rangeStart 17450 = ShiftToLayer; 17408 = LockToLayer)
  shiftToLayer: (target) => ({
    code: 17450 + target,
    label: { hint: "ShiftTo", base: "#" + target },
    target,
    rangeStart: 17450,
    categories: ["layer", "shifttolayer"],
  }),

  // Mouse
  mouseUp: { code: 20481, label: { hint: "Mouse", base: "Up" }, categories: ["mousekeys"] },
  mouseDown: { code: 20482, label: { hint: "Mouse", base: "Down" }, categories: ["mousekeys"] },
  mouseLeft: { code: 20484, label: { hint: "Mouse", base: "Left" }, categories: ["mousekeys"] },
  mouseRight: { code: 20488, label: { hint: "Mouse", base: "Right" }, categories: ["mousekeys"] },
  mouseBtnL: { code: 20545, label: { hint: { full: "Mouse Button", "1u": "M.Btn" }, base: "Left" }, categories: ["mousekeys"] },
  mouseBtnR: { code: 20546, label: { hint: { full: "Mouse Button", "1u": "M.Btn" }, base: "Right" }, categories: ["mousekeys"] },
  wheelUp: { code: 20497, label: { hint: { full: "Mouse Wheel", "1u": "M.Whl" }, base: "Up" }, categories: ["mousekeys"] },
  wheelDown: { code: 20498, label: { hint: { full: "Mouse Wheel", "1u": "M.Whl" }, base: "Down" }, categories: ["mousekeys"] },
  wheelLeft: { code: 20500, label: { hint: { full: "Mouse Wheel", "1u": "M.Whl" }, base: "Left" }, categories: ["mousekeys"] },
  wheelRight: { code: 20504, label: { hint: { full: "Mouse Wheel", "1u": "M.Whl" }, base: "Right" }, categories: ["mousekeys"] },
};

// Deep-clone helper (each layer key needs its own object so later edits don't share refs)
const clone = (x) => JSON.parse(JSON.stringify(x));

// ===== Layer 0 base remap =====
const L0 = data.keymaps[0];

L0[6] = clone(K.transparent);               // LED -> neutralize
L0[7] = clone(K.lctrl);                     // left cluster pos 1 -> LCtrl (factory was LCtrl; L1 still reachable via left palm)
L0[23] = clone(K.space);                    // Bksp (left cluster pos 2) -> Space (gaming)
L0[39] = clone(K.lalt);                     // LCmd (left cluster pos 3) -> Alt
L0[40] = clone(K.bksp);                     // LAlt (right cluster, 3rd from right) -> Backspace
L0[54] = clone(K.shiftToLayer(1));          // left palm -> ShiftTo L1 (was target=2)
L0[56] = clone(K.lgui);                     // right cluster 4th-from-right (was RShift / Transparent) -> Cmd
L0[57] = clone(K.shiftToLayer(2));          // right palm -> ShiftTo L2 (mouse)
L0[32] = clone(K.lshift);                   // PgUp -> LShift
L0[48] = clone(K.lctrl);                    // PgDn -> LCtrl

// idx 38 (Esc), idx 41 (AltGr), idx 55 (LShift), idx 8 (RCtrl), idx 24 (Space) -> unchanged

// ===== Layer 1: Nav + Function =====
const L1 = new Array(64).fill(null).map(() => clone(K.transparent));

// Number row -> F1..F10
[1, 2, 3, 4, 5].forEach((idx, i) => (L1[idx] = clone(K.fkey(i + 1))));   // 1..5 -> F1..F5
[10, 11, 12, 13, 14].forEach((idx, i) => (L1[idx] = clone(K.fkey(i + 6)))); // 6..0 -> F6..F10

// hjkl -> arrows
L1[42] = clone(K.arrowL);
L1[43] = clone(K.arrowD);
L1[44] = clone(K.arrowU);
L1[45] = clone(K.arrowR);

// Word jump
L1[58] = clone(K.ctrlArrowL);  // n -> Ctrl+Left
L1[61] = clone(K.ctrlArrowR);  // . -> Ctrl+Right

// Delete-word on base-Bksp position
L1[40] = clone(K.ctrlBksp);    // (where Bksp lives at base, on Layer 1 sends Ctrl+Bksp)

// Brackets + braces on top row (QWERTY positions r t y u)
L1[20] = clone(K.lbrace);      // r -> {
L1[21] = clone(K.lbracket);    // t -> [
L1[26] = clone(K.rbracket);    // y -> ]
L1[27] = clone(K.rbrace);      // u -> }

data.keymaps[1] = L1;

// ===== Layer 2: Mouse =====
const L2 = new Array(64).fill(null).map(() => clone(K.transparent));

L2[42] = clone(K.mouseLeft);
L2[43] = clone(K.mouseDown);
L2[44] = clone(K.mouseUp);
L2[45] = clone(K.mouseRight);
L2[36] = clone(K.mouseBtnL);    // f -> left click
L2[35] = clone(K.mouseBtnR);    // d -> right click
L2[37] = clone(K.shiftToLayer(3)); // g -> ShiftTo L3 (scroll mode)

data.keymaps[2] = L2;

// ===== Layer 3: Mouse scroll =====
const L3 = new Array(64).fill(null).map(() => clone(K.transparent));

L3[42] = clone(K.wheelLeft);
L3[43] = clone(K.wheelDown);
L3[44] = clone(K.wheelUp);
L3[45] = clone(K.wheelRight);

data.keymaps[3] = L3;

// ===== LED palette =====
const setPalette = (idx, r, g, b) => {
  data.palette[idx] = { r, g, b, rgb: `rgb(${r}, ${g}, ${b})` };
};
setPalette(0, 64, 58, 50);     // L0: dim warm white #403A32
setPalette(1, 16, 110, 106);   // L1: cool teal #106E6A
setPalette(2, 119, 34, 87);    // L2: magenta #772257
setPalette(3, 139, 150, 10);   // L3: acid lime #8B960A

// ===== Colormaps: each layer = solid color =====
data.colormaps[0] = new Array(64).fill(0);
data.colormaps[1] = new Array(64).fill(1);
data.colormaps[2] = new Array(64).fill(2);
data.colormaps[3] = new Array(64).fill(3);
// Layers 4-7 keep factory (probably all 0 already)

// ===== Write =====
fs.writeFileSync(OUT, JSON.stringify(data, null, 2));
console.log(`Wrote ${OUT}`);
console.log(`Layers: ${data.keymaps.length}, palette: ${data.palette.length} entries`);
