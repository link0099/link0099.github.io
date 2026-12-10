# Living Icons · 1.3.1

[简体中文](README.md) · [Introduction](https://link0099.github.io/projects/living-icons/) · [Tuning Studio](https://link0099.github.io/projects/living-icons/studio.html)

**Minimal in form. Alive in motion.** An Agent Skill for designing, tuning, and integrating animated state icons. It understands English and Simplified Chinese.

- Nine original presets, from a floating sync cloud to a swinging notification bell.
- Tune drift, stretch, tilt, period, and hover; compare real-size and enlarged views and test themes and states.
- Export JSON, standalone HTML, or the dependency-free Web Component. The host app owns real state and progress.

## Install in an Agent Skills-compatible tool

Run from the repository root:
```bash
mkdir -p "$HOME/.agents/skills"
cp -R skills/living-icons "$HOME/.agents/skills/living-icons"
```
If your tool uses another skills directory, copy the entire `living-icons` folder there and start a new session. Back up an existing version first. Try: “Use Living Icons to design a sync status indicator. Keep the current layout and show an interactive preview first.”

## Integrate

Use the [Web Component](assets/living-icon.js) in Web or Electron, or the [React adapter](assets/LivingIcon.jsx). Set `label` for the host language. WeChat Mini Programs and native apps need a native equivalent. See the [integration guide](references/integration.md).
