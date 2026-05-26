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
- More tbd

### Layer 2: Mouse (hold via RIGHT palm key)
- hjkl -> mouse cursor Left / Down / Up / Right
- f -> left click
- d -> right click
- g (hold) -> scroll
- More tbd

### Layers 3 - 7
Reserved

## Modifiers
- No HRM
- No OneShot
- Pure momentary hold

## Thumb cluster
Deferred. Right-thumb Shift already replaced with Transparent (uncommitted at keyboard, in repo). Bksp position on left feels foreign coming from Voyager. Revisit after Layer 1 + 2 land.

## Palm keys
- Left palm = Layer 1 hold (Nav + Fn)
- Right palm = Layer 2 hold (Mouse)
- Factory has both palms = Layer 1. Right palm gets re-bound.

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
