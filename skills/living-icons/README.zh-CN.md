# Living Icons

[English](README.md) · [交互演示](https://link0099.github.io/projects/living-icons/) · [打开调参台](https://link0099.github.io/projects/living-icons/studio.html)

**形态极简，运动有生命。**

一套设计、调试和接入状态动效图标的 Agent Skill，附带无额外依赖的 Web Component。云朵漂浮，铃铛摆动，纸飞机滑翔。让每种动作传达真实状态，界面布局保持不变。

## 先试一下

打开[调参台](https://link0099.github.io/projects/living-icons/studio.html)，选中云朵，切换等待中、进行中、成功和异常。对照原尺寸和放大效果，调整位移、伸缩、倾斜、周期和悬停反馈，可导出 JSON、独立 HTML 或 Web Component 源码。离线可以直接用浏览器打开 [`studio.html`](studio.html)。

## 交给 Agent

把包含 [`SKILL.md`](SKILL.md) 的整个 `living-icons` 文件夹复制到工具的 Skill 目录。若工具读取 `~/.agents/skills`，可在博客仓库根目录执行[英文页的安装命令](README.md#use-it-with-an-agent)。已有版本先备份，再更新。新开会话后，可以这样说：

> 用 Living Icons 设计一个同步状态图标。保留现有布局，先给我看实际尺寸的交互预览，不改正式代码。

## 接入产品

浏览器或 Electron 直接用 [`living-icon.js`](assets/living-icon.js)；React 则把它与 [`LivingIcon.jsx`](assets/LivingIcon.jsx) 放在同一目录。用 `label` 提供中文或英文提示。同步结果、进度和重试仍由产品处理，图标只负责展示和反馈。原生应用及微信小程序可参考预览参数，需用原生组件实现。

[接入文档](references/integration.md) · [视觉风格](references/style.md) · [动效语言](references/motion.md)
