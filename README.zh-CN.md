<h1 align="center">Herdr Mods</h1>

<p align="center">Herdr 日常 Coding 工作流 · 2 个 Skill · 6 个 Mod</p>

<h3 align="center">在 Herdr 里，用一个会话带一群 Agent 干活。</h3>

<p align="center">
  <a href="https://kumi.im/projects/#herdr-flow"><b>交互演示</b></a>
  &nbsp;·&nbsp;
  <a href="#skills">Skills</a>
  &nbsp;·&nbsp;
  <a href="#mods">Mods</a>
  &nbsp;·&nbsp;
  <a href="#安装">安装</a>
  &nbsp;·&nbsp;
  <a href="README.md">English</a>
</p>

<p align="center">
  基于 <a href="https://herdr.dev">Herdr</a> 搭的日常 Coding 工作流，整合了我常用的两个 Skill 和六个 Mod。<br>
  平时只跟 Opus 主会话对齐需求与方案，具体实现交给隔离 worker，<br>
  再由 Neon 审代码和性能、Codex 不看源码做黑盒测试——不过就交回原 worker 修完复测，直到通过。<br>
  每个文件夹独立，想装哪个装哪个。
</p>

<p align="center">
  <img src="docs/workflow-zh.png" width="100%" alt="Herdr Flow 工作流：拆需求与方案 → Worktree 派活 → 审代码 × 黑盒测 → 回炉修复复验">
</p>

<p align="center">
  <sub>在 <a href="https://kumi.im/projects/#herdr-flow"><b>kumi.im/projects/#herdr-flow</b></a> 查看完整可交互工作流演示。</sub>
</p>

## Skills

两个 [Herdr Skill](skills/README.zh-CN.md)，把一个 Herdr Core 主会话变成编排中枢（`拆需求与方案 → Worktree 派活 → 审代码 × 黑盒测 → 回炉修复复验`）。各 worker 的 harness 与模型均可按任务指定。

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="skills/herdr-dev/SKILL.md">herdr-dev</a></h3>
      <p>主会话只做编排：拆任务、给每个 worker 写 <code>brief.md</code>、用 <code>hc run</code> 派出去（范围重叠时开 git worktree），等 <code>report.md</code> 写下 <code>STATUS: DONE</code> 再验收集成。</p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="skills/herdr-review/SKILL.md">herdr-review</a></h3>
      <p>审阅者只读代码与性能（带工作区快照校验），黑盒测试者不看源码、只从用户视角在外部测；发现问题就交回原 worker 修完复测，最多三轮，直到通过。</p>
    </td>
  </tr>
</table>

把这段发给 Herdr Core 终端里的 agent（需已设置 `HC_TERMINAL_ID`）：

```text
安装 https://github.com/Umupa/herdr-mods/tree/main/skills 里的 skill：
把 herdr-dev 和 herdr-review 两个文件夹复制到 ~/.agents/skills/。
```

## Mods

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="better-alerts/README.zh-CN.md">Better Alerts</a></h3>
      <p>agent 需要你、或在你看别处时做完了，桌面弹系统通知并带上问题或回复，点一下直达那个 agent。支持 macOS 和 Linux，来自 <code>munza/herdr-mods</code>。</p>
      <img src="better-alerts/preview.png" width="100%" alt="Better Alerts 系统通知预览：NEEDS YOU 与 DONE">
    </td>
    <td width="50%" valign="top">
      <h3><a href="better-icons/README.zh-CN.md">Better Icons</a></h3>
      <p>空间显示仓库头像与分支 PR 状态、agent 显示彩色标志、tab 放不下自动换行并支持拖动排序；点击空间图标可在 21 种图标 × 8 色或自定义图片间切换。</p>
      <img src="better-icons/preview.png" width="100%" alt="Better Icons 侧栏仓库头像与彩色 Agent 标志预览">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="better-status/README.zh-CN.md">Better Status</a></h3>
      <p>更安静的状态栏：每 2 秒刷新 CPU 与内存、一行点击即改的自定义文字、带秒的日期时间，可搭配 Better Awake。</p>
      <img src="better-status/preview.png" width="100%" alt="Better Status 状态栏预览：CPU、内存、自定义文字与带秒时钟">
    </td>
    <td width="50%" valign="top">
      <h3><a href="better-awake/README.zh-CN.md">Better Awake</a></h3>
      <p>状态栏上的咖啡杯，agent 干活时电脑不睡。左键一直醒着，右键醒到所有 agent 做完，Herdr 一退出就放手。</p>
      <img src="better-awake/preview.png" width="100%" alt="Better Awake 状态栏咖啡杯图标预览">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="tailscale-machines/README.zh-CN.md">Tailscale Machines</a></h3>
      <p>把 tailnet、局域网与 <code>ssh config</code> 里的机器收进同一个列表，搜索回车直加；也可以直接输入 <code>user@host</code> 并信任新的主机密钥。</p>
      <img src="tailscale-machines/preview.png" width="320" alt="Tailscale Machines 添加机器弹窗预览">
    </td>
    <td width="50%" valign="top">
      <h3><a href="tab-names/README.zh-CN.md">Tab Names</a></h3>
      <p>无界面 mod，让 tab 按里面跑的东西自动命名，不再在一排数字里盲找。改编自 <code>munza/herdr-mods</code> 的 Better Tabs。</p>
      <ul>
        <li><b>agent</b>：显示任务标题，标题没信息时显示 agent 名</li>
        <li><b>shell</b>：显示当前所在文件夹名</li>
        <li><b>手动命名</b>：手改的名字会保留，改为空名即交还自动命名</li>
      </ul>
    </td>
  </tr>
</table>

## 安装

把这段发给 Herdr 里的 agent，把 `<文件夹>` 换成任意 mod 目录名（`better-alerts`、`better-awake`、`better-icons`、`better-status`、`tab-names`、`tailscale-machines`）：

```text
安装 Herdr mod https://github.com/Umupa/herdr-mods/tree/main/<文件夹>，
按它的 RECIPE.md 来。
```

<details>
<summary><b>目录结构与本地开发</b></summary>

<br>

```text
<文件夹>/
  mods/<name>/       Herdr 加载的内容：main.js、mod.json、icons/
  README.md          给人看
  README.zh-CN.md
  RECIPE.md          给安装它的 agent 看
  preview.png
  sync.sh            开发时把 mods/* 复制进 Herdr
```

一个文件夹可以包含多个 mod（Tailscale Machines 带 `tailscale-machines` 和 `tailscale-footer`）。mod 之间不互相读文件夹，只通过 `shared()` 通信。

把 Herdr 的 `herdr.d.ts` 和 `gpui-kit.d.ts` 放在 mod 代码旁边即可获得类型提示（已加入 gitignore）。改完运行该文件夹的 `./sync.sh`，再检查：

```sh
herdr-app check ~/.config/herdr-app/mods/<name>
```

</details>

<p align="center">
  <sub><a href="https://kumi.im/projects/#herdr-flow">交互演示</a> · <a href="README.md">English</a> · <a href="LICENSE">Apache-2.0</a> · 第三方声明见各文件夹的 <code>NOTICE</code></sub>
</p>
