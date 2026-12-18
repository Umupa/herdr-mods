# Herdr Mods

[Herdr](https://herdr.dev) 的 mod。一个文件夹一个 mod，想装哪个装哪个。

| Mod | |
|---|---|
| [Better Alerts](better-alerts/README.zh-CN.md) | agent 需要你或做完时弹系统通知，来自 munza/herdr-mods |
| [Better Awake](better-awake/README.zh-CN.md) | 状态栏上的咖啡杯，agent 干活时电脑不睡 |
| [Better Icons](better-icons/README.zh-CN.md) | 空间显示仓库头像，agent 显示彩色标志，可自选图标 |
| [Better Status](better-status/README.zh-CN.md) | CPU 和内存、一句你自己的话、日期时间 |
| [Tab Names](tab-names/README.zh-CN.md) | tab 按里面跑的东西自动命名 |
| [Tailscale Machines](tailscale-machines/README.zh-CN.md) | 从 tailnet、局域网或 ssh config 里选机器添加 |

[Skills](skills/README.zh-CN.md)：herdr-dev 和 herdr-review，用一个会话带一群 agent 干活。

## 安装

把这段发给 Herdr 里的 agent，换上文件夹名：

```text
安装 Herdr mod https://github.com/Umupa/herdr-mods/tree/main/<文件夹>，
按它的 RECIPE.md 来。
```

## 结构

```text
<文件夹>/
  mods/<name>/       Herdr 加载的内容：main.js、mod.json、icons/
  README.md          给人看
  README.zh-CN.md
  RECIPE.md          给安装它的 agent 看
  preview.png
  sync.sh            开发时把 mods/* 复制进 Herdr
```

一个文件夹可以有多个 mod（Tailscale Machines 带 `tailscale-machines` 和 `tailscale-footer`）。mod 之间不互相读文件夹，只通过 `shared()` 通信。

## 开发

把 Herdr 的 `herdr.d.ts` 和 `gpui-kit.d.ts` 放在 mod 代码旁边获得类型提示，已加入 gitignore。改完运行该文件夹的 `./sync.sh`，再 `herdr-app check ~/.config/herdr-app/mods/<name>`。

---

[English](README.md) · Apache-2.0 · 第三方声明见各文件夹的 `NOTICE`
