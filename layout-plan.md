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

### Layer 1: Nav + Function (hold via LEFT palm key OR left cluster pos 1)
- hjkl -> Left / Down / Up / Right
- Number row 1-0 -> F1 - F10
- n -> Ctrl+Left (word jump left)
- . -> Ctrl+Right (word jump right)
- idx 40 (where Bksp lives on base) -> Ctrl+Bksp (delete-word)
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
- Pos 1 (was LCtrl, idx 7): Layer 1 hold (second trigger alongside left palm)
- Pos 2 (was Bksp, idx 23): Space (gaming Space, lets left thumb hit Space while right thumb on mouse)
- Pos 3 (was LCmd / Win, idx 39): LAlt
- Pos 4 (was LShift, idx 55): unchanged (LShift)

Right cluster (4 keys, positions 1 - 4 from right):
- Pos 1 from right (was RCtrl, idx 8): unchanged (RCtrl, only Ctrl on board)
- Pos 2 from right (was Space, idx 24): unchanged (Space)
- Pos 3 from right (was LAlt, idx 40): Backspace
- Pos 4 from right (was RShift, idx 56): LCmd

Acknowledged: Ctrl access is right-side only. Acceptable.

Non-cluster middle keys:
- idx 38 (Esc, left): unchanged (Gage uses this position for Esc)
- idx 41 (AltGr, right): unchanged for now (don't care)

## Palm keys
- Left palm (idx 54) = Layer 1 hold (Nav + Fn)
- Right palm (idx 57) = Layer 2 hold (Mouse)
- Factory has both palms pointing to layer target=2 (FUNCTION). Right palm needs re-target to layer for Mouse. Left palm keeps target.

## LEDs
Per-layer indicator. Color while layer held = layer identity.
- Layer 0: tbd (probably dim / off-white)
- Layer 1 (nav): tbd
- Layer 2 (mouse): tbd
Pick colors when executing LED phase.

## Phase 4 candidates
None right now. Spec covered by Chrysalis.

## Execution order
1. Base layer thumb cluster remap + commit
2. Layer 1 build (nav + Fn + word jump + delete-word) + commit
3. Layer 2 build (mouse) + commit
4. Layer 3 build (scroll-mode) + commit
5. Palm key + butterfly key layer triggers (left palm + left butterfly -> Layer 1, right palm -> Layer 2) + commit
6. Import to Chrysalis, live-test
7. LED themes per layer (one commit) + import
8. Revisit anything broken / awkward
