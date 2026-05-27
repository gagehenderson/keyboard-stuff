# Model 100 layout plan

## Base philosophy
- QWERTY base, factory-adjacent
- No home-row mods (Voyager experience: HRM slowed typing)
- All non-base layers are momentary hold, no toggle/lock
- Modifiers behave normal (no OneShot)
- 8 layers available, using 3 to start, 5 reserved

## Layers

### Layer 0: Base (QWERTY)
- Factory layout, mostly untouched
- Right-thumb Shift -> Transparent (left Shift only)
- See "Thumb cluster" below

### Layer 1: Nav + Function (hold via LEFT palm key)
- hjkl -> Left / Down / Up / Right
- Number row 1-0 -> F1 - F10
- n -> Ctrl+Left (word jump left)
- . -> Ctrl+Right (word jump right)
- idx 40 (where Bksp lives on base) -> Ctrl+Bksp (delete-word)
- r -> `{`, t -> `[`, y -> `]`, u -> `}` (brackets + braces on top row)
- More tbd

### Layer 2: Mouse (hold via RIGHT palm key)
- hjkl -> mouse cursor Left / Down / Up / Right
- f -> left click
- d -> right click
- g (hold) -> ShiftToLayer(3) for scroll-mode
- Nothing else

### Layer 3: Mouse scroll (hold via g on Layer 2)
- hjkl -> scroll Left / Down / Up / Right
- Everything else transparent (falls through to layer 2 then 0)

### Layers 4 - 7
Reserved

## Modifiers
- No HRM
- No OneShot
- Pure momentary hold

## Thumb cluster + butterfly keys

Left cluster (4 keys, positions 1 - 4 left to right):
- Pos 1 (was LCtrl, idx 7): LCtrl (revert to factory; L1 reached via left palm only)
- Pos 2 (was Bksp, idx 23): Space (gaming Space, lets left thumb hit Space while right thumb on mouse)
- Pos 3 (was LCmd / Win, idx 39): LAlt
- Pos 4 (was LShift, idx 55): unchanged (LShift)

Right cluster (4 keys, positions 1 - 4 from right):
- Pos 1 from right (was RCtrl, idx 8): unchanged (RCtrl, only Ctrl on board)
- Pos 2 from right (was Space, idx 24): unchanged (Space)
- Pos 3 from right (was LAlt, idx 40): Backspace
- Pos 4 from right (was RShift, idx 56): LCmd

Ctrl access: left thumb cluster pos 1 + PgDn position (idx 48) + right cluster pos 1.

Non-cluster middle keys:
- idx 38 (Esc, left): unchanged (Gage uses this position for Esc)
- idx 41 (AltGr, right): unchanged for now (don't care)
- idx 6 (LED key, factory cycles through effects): neutralize to Transparent. Accidental press won't break colormap. True on/off toggle = Phase 4 backlog (active effects list is compile-time, needs custom firmware).

## Palm keys
- Left palm (idx 54) = Layer 1 hold (Nav + Fn)
- Right palm (idx 57) = Layer 2 hold (Mouse)
- Factory has both palms pointing to layer target=2 (FUNCTION). Right palm needs re-target to layer for Mouse. Left palm keeps target.

## LEDs
Solid color per layer. ColormapEffect plugin. Strategy: cohesive with walnut wood (warm) + cool contrast on action layers.

| Layer | Color | Hex |
|---|---|---|
| 0 base | dim warm white | #403A32 |
| 1 nav | cool teal | #106E6A |
| 2 mouse | magenta / violet | #772257 |
| 3 scroll | acid lime | #8B960A |

Iterate to taste after first import.

## Phase 4 candidates
- True LED on/off toggle on LED key (requires compile-time edit to active effects list = [LEDOff, ColormapEffect] only). Neutralized in Phase 3.

## Execution order
1. Base layer thumb cluster remap + commit
2. Layer 1 build (nav + Fn + word jump + delete-word) + commit
3. Layer 2 build (mouse) + commit
4. Layer 3 build (scroll-mode) + commit
5. Palm key + butterfly key layer triggers (left palm + left butterfly -> Layer 1, right palm -> Layer 2) + commit
6. Import to Chrysalis, live-test
7. LED themes per layer (one commit) + import
8. Revisit anything broken / awkward
