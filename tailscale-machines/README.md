# Tailscale Machines for Herdr

Add a machine in [Herdr](https://herdr.dev) without typing.

- Your tailnet, the local network and your ssh config, in one list
- Search, ↑ ↓, Enter; or type `user@host`
- New host key? Trust and add

## Install

Paste this to your agent in Herdr:

```text
Install the Herdr mod at https://github.com/Umupa/herdr-mods/tree/main/tailscale-machines:
copy both folders in mods/ into ~/.config/herdr-app/mods/, run herdr-app check on each,
bind cmd-shift-m to "mod.open:tailscale-machines" in my keys.json,
and set my layout's sidebar-footer block to the "tailscale-footer" mod, 37px tall.
```

---

[中文](README.zh-CN.md) · [Recipe](RECIPE.md) · Apache-2.0 · Not affiliated with Tailscale
