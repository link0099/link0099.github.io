# Living Icons

[简体中文](README.zh-CN.md) · [Interactive demo](https://link0099.github.io/projects/living-icons/) · [Open Studio](https://link0099.github.io/projects/living-icons/studio.html)

**Minimal in form. Alive in motion.**

An Agent Skill and a dependency-free Web Component for UI status icons. A sync cloud drifts, a notification bell swings, and a paper plane glides. Each moves like the object it depicts, and the motion changes with the app’s real state.

**Try it first:** open [Studio](https://link0099.github.io/projects/living-icons/studio.html), select the cloud, then switch between **Waiting**, **Active**, **Success**, and **Error**. Compare the actual-size and enlarged views, tune the motion, and export a preset as JSON, standalone HTML, or Web Component source.

## Use it with an agent

Copy the entire `living-icons` folder, including [`SKILL.md`](SKILL.md), into your tool’s skills directory. For tools that read `~/.agents/skills`, run this **from the existing website repository’s root** if you don’t already have Living Icons installed:

```bash
target="$HOME/.agents/skills/living-icons"
mkdir -p "$(dirname "$target")"
if [ -e "$target" ]; then
  printf '%s\n' "Living Icons already exists at $target. Back it up before updating."
else
  cp -R skills/living-icons "$target"
fi
```

Start a new agent session and try:

> Use Living Icons to design a sync status icon for this interface. Keep the layout and show an interactive preview at the real display size before changing production code.

English and Simplified Chinese prompts are supported. To run Studio offline, open the bundled [`studio.html`](studio.html) in a browser.

## Use it in an app

Copy [`assets/living-icon.js`](assets/living-icon.js) next to your page. The same SVG component works in browsers and Electron without additional libraries.

```html
<script src="./living-icon.js" defer></script>
<living-icon icon="cloud" state="success" size="84" theme="auto"
  label="All notes are synced"></living-icon>
```

The component supports six states: `idle`, `waiting`, `active`, `success`, `error`, and `disabled`. Set `state` from the actual result, and pass localized tooltip and screen-reader text through `label`. Hover and focus don’t change the business state. If a retry is available, enable `action` and handle `living-activate` in your app. The icon never starts or completes the operation itself.

- **React:** copy [`LivingIcon.jsx`](assets/LivingIcon.jsx) and the runtime into the same directory.
- **Native UI and WeChat Mini Programs:** use Studio as a visual reference; implement the behavior with native components.
- **API, actions, motion values, and reduced-motion behavior:** see the [integration guide](references/integration.md).

## Design references

[Visual style](references/style.md) · [Motion vocabulary](references/motion.md) · [Agent instructions](SKILL.md)
