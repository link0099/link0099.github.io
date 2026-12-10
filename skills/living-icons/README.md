# Living Icons · 1.3.1

[English](README.en.md) · [Skill 介绍](https://link0099.github.io/projects/living-icons/) · [在线调参控制台](https://link0099.github.io/projects/living-icons/studio.html)

**形态极简，运动有生命。** 一套设计、调试和接入状态动效图标的 Agent Skill。支持中文和英文提示。

- 九种原版图标：云、灯泡、纸、纸飞机、心形、水滴、铃铛、锁和更新。
- 调整位移、伸缩、倾斜、周期与悬停，在原尺寸和放大视图里切换主题和状态。
- 导出 JSON、可离线打开的 HTML 或 Web Component。组件不模拟业务进度，状态由应用提供。

## 安装到支持 Agent Skills 的工具

在仓库根目录执行：
```bash
mkdir -p "$HOME/.agents/skills"
cp -R skills/living-icons "$HOME/.agents/skills/living-icons"
```
若工具使用其他 Skill 目录，把整个 `living-icons` 文件夹（含 `SKILL.md`）复制到该目录，再重新打开会话。已有版本时先备份。可以直接说：“用 Living Icons 给我做一个同步状态图标，保留现有布局，先出交互预览。”

## 接入

浏览器和 Electron 可用 [Web Component](assets/living-icon.js)，React 可用 [适配器](assets/LivingIcon.jsx)。用 `label` 指定中英文提示；不要把浏览器组件直接用于微信小程序或原生 UI。见 [接入参考](references/integration.md)。
