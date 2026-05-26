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
- Delete-word (Ctrl+Bksp) -> tbd which key (suggest layer 1 + something near hjkl)
- More tbd

### Layer 2: Mouse (hold via RIGHT palm key)
- hjkl -> mouse cursor Left / Down / Up / Right
- f -> left click
- d -> right click
- g (hold) -> scroll-mode (while held, hjkl become scroll directions instead of cursor move)
- Nothing else

### Layers 3 - 7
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
1. Layer 1 build: hjkl arrows + F-row + commit
2. Layer 2 build: mouse + commit
3. Left palm = Layer 1 hold, Right palm = Layer 2 hold + commit
4. Import via Chrysalis, live-test
5. LED themes per layer + commit + import
6. Revisit thumb cluster after a few days
