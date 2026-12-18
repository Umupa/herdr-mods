# Tailscale Machines for Herdr

在 [Herdr](https://herdr.dev) 里加机器，不用手输。

- tailnet、局域网和 ssh config 里的机器，在一个列表里
- 搜索，↑ ↓，回车；也可以直接输入 `user@host`
- 新的主机密钥？信任并添加

## 安装

把这段发给 Herdr 里的 agent：

```text
安装 Herdr mod https://github.com/Umupa/herdr-mods/tree/main/tailscale-machines：
把 mods/ 下的两个文件夹复制到 ~/.config/herdr-app/mods/，分别用 herdr-app check 检查，
在我的 keys.json 里把 cmd-shift-m 绑定到 "mod.open:tailscale-machines"，
再把我布局里 sidebar-footer 那一块的 mod 改成 "tailscale-footer"，高 37px。
```

---

[English](README.md) · [Recipe](RECIPE.md) · Apache-2.0 · 与 Tailscale 公司无关
