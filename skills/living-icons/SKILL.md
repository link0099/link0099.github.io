---
name: living-icons
description: Design, prototype, tune, and integrate organic animated UI icons and state indicators with restrained physical motion. Use for LivingCloud, Living Icons, Paperball-style microinteractions, stateful SVG or Web Components, and interactive previews for hover, waiting, success, error, or disabled states. 支持中文与英文提示。
---
# Living Icons · 1.3.1

Minimal in form, alive in motion. Let each recognizable object communicate its own function and state through its physical behavior. Keep the host UI intact.

## Living Minimalism

Use the reference order **minimal form → organic soft skeuomorphism → natural, state-aware motion → restrained expression**. Read [style fingerprints](references/style.md) when matching the original icon set or designing the surrounding UI. Keep the deliberate contrast: the interface provides order and the functional objects provide life.

## Start with the real UI

1. Inspect the current screenshot, component or approved prototype, theme tokens, actual display size, real business states, and action availability. When required sources cannot be accessed, mark assumptions and make a concept preview without claiming visual parity.
2. Choose a physical metaphor that matches the task and palette. When the user prefers a specific reference, directly preserve its recognizable contours, major facets, palette, and highlight placement instead of restyling from adjectives. See [motion vocabulary](references/motion.md). Prefer restrained materials and distinct behaviors over shared decorative loops. For revision work, keep approved properties and paths and change only what was requested.
3. Map each actual state to a visible cue, message, motion, and available action. Avoid inventing states or faking progress. Keep pointer hover as a feedback layer, not a business state. For error and reduced motion, provide readable cues that do not rely on color alone.

## Choose the output

- **Preview or tuning.** Generate the standalone local studio with `python3 scripts/build_studio.py /absolute/path/Living-Icons-Studio.html`. It includes nine editable presets, theme and size comparisons, state simulations and configuration export. For a specific design, remove unrelated presets or adapt the studio to the supplied UI rather than sharing an unchanged catalog as a bespoke result. Use actual-size and enlarged side-by-side or paired views. Compare against the current baseline when revising.
- **Component.** Copy `assets/living-icon.js` for plain HTML/Electron or a framework using custom elements. For React, copy both that runtime and `assets/LivingIcon.jsx`. Follow the [API contract and examples](references/integration.md). Reuse the exact art and motion values from the accepted preview. If adding artwork, add a named descriptor with themed material, small-size silhouette, and motion reflecting its metaphor. When the host cannot run custom elements (e.g. WeChat mini programs or native UI), use the studio for design review and implement the equivalent in host-native UI.
- **Existing product.** Scope changes to the task. Keep real asynchronous results, error/retry logic and stale response handling in the host. If asked only for preview, do not edit the production project.

## Review the behavior

Check on the actual intended footprint, in light and dark, at rest and during hover or keyboard focus. Test one normal path and one error/recovery path, repeated fast switches, repeated instances, disabled clicks, system reduced motion, and fixed layout bounds across all transitions. Report the surfaces actually tested. Never equate preview behavior with deployment or real business operations.

## 中文快速指南

1. 先看现有界面、实际像素尺寸、深浅主题和真实业务状态。没有基线时标注假设，不把概念稿说成已验收。
2. 用一眼可认的轮廓和轻拟物材质。让云漂浮、铃铛摆动、纸飞机滑翔，避免套用同一段动效。
3. 用 [在线控制台](https://link0099.github.io/projects/living-icons/studio.html) 调参，比较原尺寸和放大效果，导出 JSON、离线 HTML 或 Web Component。
4. 接入时沿用定稿参数。悬停是反馈，不是业务状态；异常要有可辨提示，只有确实能重试时才允许点击。验收键盘操作、减少动态效果、快速切换及布局稳定。
5. 默认用用户提问的语言交流。通过 `label` 提供与宿主一致的中文或英文提示，不硬编码业务文案。
