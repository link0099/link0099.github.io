# Motion vocabulary

Start at the actual rendered size. Elevate motion only for meaningful feedback. For typical 24 px icons, ~0.5–1.5 px is enough at rest, ~1–3 px during activity, with deformation around ±2% when that suits the object. Treat these as starting values, not universal rules. The calibrated Paperball cloud is intentionally more expressive at its 84 × 63 CSS px footprint.

| Preset | Function | Physical metaphor | Behavior |
|---|---|---|---|
| Cloud | Sync | Buoyancy and soft aurora | Relaxed two-axis drift when synced, traveling light during sync, queue dots and rain |
| Bulb | Inspiration | Light and energy | Warm rays brighten without rotating the bulb |
| Paper | Draft | Flexible sheet | The fold moves slightly, with a cursor during editing |
| Paper plane | Delivery | Directed flight | Glides diagonally with a restrained trace |
| Heart | Favorite | Soft elasticity | Brief double beat |
| Drop | Save | Surface tension | Neck stretches while the inner material settles |
| Bell | Notification | Inertia | Pivots at the hanging point, with an opposing clapper |
| Lock | Security | Mechanical latch | Lifts and opens the shackle, leaves it open on unlock |
| Circular arrows | Update | Circulation | Spins during update, slowly stops on exit |

## Paperball cloud baseline

Preserve the original cloud contour and layered treatment. Its synced preset at width 84 px has horizontal amplitude ±3 px, vertical amplitude ±5 px, deformation ±3%, tilt 0°, period 6 s, and label “所有灵感已云同步”. Amplitudes are measured relative to the resting center and scale proportionally when magnified. Hover adds a separate gentle transform without resetting the orbit. This preset is a design reference and does not modify the desktop client.

Legacy `living-cloud` states map to `living-icon` as follows.

| Legacy | Unified | Host responsibility |
|---|---|---|
| `done` | `success` | Provide a genuine sync completion |
| `wait` | `waiting` | Match queue or pending conditions |
| `sync` | `active` | Hold while sync runs |
| `error` | `error` | Supply an accurate reason via `label`, enable `action` only if retry is available |

## State and continuity

Idle is legible and may be still. Hover/focus overlays responsive feedback on a fixed footprint. Active conveys ongoing work. Success gives a brief acknowledgment or the approved stable motion. Error remains distinguishable without color. Disabled never activates. Use only states that exist in the host.

Blend amplitudes and state layers from their current values. Integrate phase from elapsed time instead of restarting when the period changes. Separate body transforms and the hover wrapper. Keep static fallback shapes and visible text or an accessible label. Avoid layout changes, gratuitous glow, and per-frame layout reads. Where an animation carries business meaning, use a static shape cue in reduced motion.
