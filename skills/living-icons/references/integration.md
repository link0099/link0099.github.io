# Living Icons 1.3.1 API

Use the dependency-free SVG Web Component at `assets/living-icon.js`. Copy it verbatim alongside the app importing it. The studio and its exported single-file HTML embed this same runtime. No remote scripts or fonts are required.

## Web and Electron

```html
<script src="./living-icon.js" defer></script>
<living-icon id="sync-icon" icon="cloud" state="success" size="84" theme="auto"></living-icon>
```

| Input | Values | Default |
|---|---|---|
| `icon` | `cloud`, `bulb`, `paper`, `mail`, `heart`, `drop`, `bell`, `lock`, `update` | `cloud` |
| `state` | `idle`, `waiting`, `active`, `success`, `error`, `disabled` | `idle` |
| `size` | Width in CSS px, clamped 12–320. Cloud height is ¾ of its width | 84 for cloud, 24 otherwise |
| `theme` | `auto` follows OS. Use `light`/`dark` when the app manages theme | `auto` |
| `label` | Host-provided tooltip and accessible name, preferably describing the action if interactive | Preset state label |
| `action` | Boolean presence attribute, or JS boolean property. Enables a real native button and emits `living-activate` | Off |
| `reduced` | Forces static visuals in addition to respecting system settings | Off |
| `decorative` | For artwork next to equivalent text or inside a host control. Removes inner interaction, tooltip, and accessibility exposure | Off |
| `motion` | JS property. Override map keyed by state. Missing values use defaults, invalid numeric values are discarded, finite values are clamped | Preset |

Hover and focus produce feedback without changing `state`. Passive status icons expose a focusable, non-actionable graphic with an accessible name. Use decorative mode beside equivalent text. Localize or replace supported labels through `label`. Do not announce repeated motion as a live region. Hosts can announce meaningful results with their own live region when appropriate.

`living-activate` is a bubbling composed event with `detail = {icon, state, source}`. Listen with `element.addEventListener('living-activate', handler)`. The component never executes an operation, starts a fake timer, advances state, or claims success. Set `action` only when the host makes an actual action available. If a job starts, guard against repeated clicks and update `state` from the real result. When `state` is `disabled`, the button keeps focus if it already has it but dispatches nothing.

### Use a studio export

The exported JSON captures the size, theme, state and all state profiles, including untouched defaults. `version` is informational. Apply it explicitly.

```js
const icon = document.querySelector('#sync-icon');
const {icon: name, state, size, theme, reduced, motion} = preset;
Object.assign(icon, {icon: name, state, size, theme, reduced, motion});
// Example of a partial override without a studio export:
icon.motion = {success: {x: 3, y: 5, stretch: 3, tilt: 0, period: 6}};
```

| Motion field | Units and range |
|---|---|
| `x`, `y` | Amplitude in px at the preset's reference width, 0–16 and 0–18 respectively. Positive values give a signed oscillation around center |
| `stretch`, `tilt` | Amplitude ± percent, 0–8, and ± degrees, 0–22 |
| `period` | Seconds per body cycle, 0.6–12 |
| `hoverLift`, `hoverScale` | Reference px, 0–8 (actual lift capped at 4 px), and added percent, 0–8 |
| `transitionMs` | Approximate settling time for state/parameter blends and hover transition duration, 100–1000 ms |

Disabled remains static regardless of overrides. To change only one field on a running component, preserve other overrides with a new object (e.g. `icon.motion = {...icon.motion, success: {...icon.motion.success, y: 5}}`).

## React

Copy `LivingIcon.jsx` and `living-icon.js` into the same directory. The adapter reuses the Web Component rather than recreating SVG markup in React. It passes tunable options through `motion`, and its optional `onActivate(detail, event)` enables the action. Use a new motion object when changing React state. Non-component props go to the host element.

```jsx
import {LivingIcon} from './LivingIcon.jsx';

<LivingIcon icon="mail" state={deliveryState} size={24}
  label={deliveryState === 'error' ? '投递失败，重试' : undefined}
  onActivate={deliveryState === 'error' ? retryDelivery : undefined} />
```

For native apps and WeChat Mini Programs, use the skill for design and export parameters as a reference. The bundled browser runtime requires Web Components, DOM and SVG, and is not a drop-in native library.
