# Herdr Mods

Mods for [Herdr](https://herdr.dev). Each folder is one mod; install only the ones you want.

| Mod | |
|---|---|
| [Better Alerts](better-alerts/README.md) | System notifications when an agent needs you or finishes, from munza/herdr-mods |
| [Better Awake](better-awake/README.md) | A coffee cup in the status bar that keeps your computer awake while agents work |
| [Better Icons](better-icons/README.md) | Repository avatars for spaces, colored logos for agents, an icon picker |
| [Better Status](better-status/README.md) | CPU and memory, one line of your own, date and time |
| [Tab Names](tab-names/README.md) | Tabs named after what runs in them |
| [Tailscale Machines](tailscale-machines/README.md) | Add a machine from your tailnet, the local network or ssh config |

[Skills](skills/README.md): herdr-dev and herdr-review, for running a team of agents from one session.

## Install

Paste this to your agent in Herdr, with the mod's folder name:

```text
Install the Herdr mod at https://github.com/Umupa/herdr-mods/tree/main/<folder>
and follow its RECIPE.md.
```

## Layout

```text
<folder>/
  mods/<name>/       what Herdr loads: main.js, mod.json, icons/
  README.md          for people
  README.zh-CN.md
  RECIPE.md          for the agent that installs it
  preview.png
  sync.sh            copies mods/* into Herdr while you work
```

A folder may hold more than one mod (Tailscale Machines ships `tailscale-machines` and `tailscale-footer`). Mods never reach into another folder; they talk through `shared()` keys.

## Develop

Put Herdr's `herdr.d.ts` and `gpui-kit.d.ts` beside a mod's code for editor types; they're gitignored. Run the folder's `./sync.sh` after a change, then `herdr-app check ~/.config/herdr-app/mods/<name>`.

---

[中文](README.zh-CN.md) · Apache-2.0 · Third-party notices in each folder's `NOTICE`
