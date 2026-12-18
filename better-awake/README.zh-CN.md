# Better Awake for Herdr

[Herdr](https://herdr.dev) 状态栏上的咖啡杯：agent 干活时，电脑不睡。

- 左键：一直醒着，再点一次关
- 右键：醒到所有 agent 做完
- Herdr 一退出就放手

## 安装

把这段发给 Herdr 里的 agent：

```text
安装 Herdr mod https://github.com/Umupa/herdr-mods/tree/main/better-awake：
把 mods/better-awake 复制到 ~/.config/herdr-app/mods/，用 herdr-app check 检查。
我的布局如果是自带的，先复制一份；把状态栏那一块包进一个 28px 的横排，
后面加一个 32px、mod 为 "better-awake" 的块。
如果状态栏用的是 better-status，这一块改为 "props": { "headless": true }，宽 1px。
```

---

[English](README.md) · [Recipe](RECIPE.md) · Apache-2.0 · macOS、Linux、Windows
