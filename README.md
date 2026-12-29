<h1 align="center">Herdr Mods</h1>

<p align="center">Herdr Coding Workflow · 2 Skills · 6 Mods</p>

<h3 align="center">One main session to orchestrate a team of agents in Herdr.</h3>

<p align="center">
  <a href="https://kumi.im/projects/#herdr-flow"><b>Interactive Demo</b></a>
  &nbsp;·&nbsp;
  <a href="#skills">Skills</a>
  &nbsp;·&nbsp;
  <a href="#mods">Mods</a>
  &nbsp;·&nbsp;
  <a href="#install">Install</a>
  &nbsp;·&nbsp;
  <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  A daily multi-agent coding workflow built on <a href="https://herdr.dev">Herdr</a>, combining two skills and six mods.<br>
  Align requirements and plans in a main Opus session, dispatch implementation to isolated workers,<br>
  then run code review (Neon) and blind black-box QA (Codex) in parallel — looping fixes back to the original worker until green.<br>
  Each folder is self-contained; install only the pieces you want.
</p>

<p align="center">
  <img src="docs/workflow.png" width="100%" alt="Herdr Flow workflow: Plan & Spec → Dispatch Worktrees → Review × Black-Box QA → Fix & Re-verify">
</p>

<p align="center">
  <sub>Explore the full animated walkthrough at <a href="https://kumi.im/projects/#herdr-flow"><b>kumi.im/projects/#herdr-flow</b></a>.</sub>
</p>

## Skills

Two [Herdr Skills](skills/README.md) that turn a single Herdr Core session into an orchestrator (`Plan & Spec → Dispatch Worktrees → Review × Black-Box QA → Fix & Re-verify`). Harnesses and models are configurable per task.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="skills/herdr-dev/SKILL.md">herdr-dev</a></h3>
      <p>The main session splits tasks, writes each worker a <code>brief.md</code>, dispatches via <code>hc run</code> (with git worktrees when scopes overlap), and accepts changes only after <code>report.md</code> ends with <code>STATUS: DONE</code>.</p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="skills/herdr-review/SKILL.md">herdr-review</a></h3>
      <p>Runs a read-only code reviewer (snapshot-checked) and a black-box tester who never reads source code. Blocking or serious findings go straight back to the original worker, then both re-verify — up to three rounds.</p>
    </td>
  </tr>
</table>

Paste this to your agent in a Herdr Core terminal (`HC_TERMINAL_ID` set):

```text
Install the skills at https://github.com/Umupa/herdr-mods/tree/main/skills:
copy the herdr-dev and herdr-review folders into ~/.agents/skills/.
```

## Mods

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="better-alerts/README.md">Better Alerts</a></h3>
      <p>System notifications on macOS and Linux when an agent needs you or finishes while you look elsewhere, with its question or reply. Click to jump straight to that agent. From <code>munza/herdr-mods</code>.</p>
      <img src="better-alerts/preview.png" width="100%" alt="Better Alerts system notifications for NEEDS YOU and DONE">
    </td>
    <td width="50%" valign="top">
      <h3><a href="better-icons/README.md">Better Icons</a></h3>
      <p>Repository owner avatars for spaces, branch PR numbers colored by state, colored agent logos, wrapping draggable tabs, and a picker with 21 glyphs × 8 colors or custom images.</p>
      <img src="better-icons/preview.png" width="100%" alt="Better Icons sidebar with repository avatars and colored agent logos">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="better-status/README.md">Better Status</a></h3>
      <p>A quieter status bar: CPU sparkline and memory every 2 seconds, one editable line of your own, and date &amp; time with seconds. Pairs cleanly with Better Awake.</p>
      <img src="better-status/preview.png" width="100%" alt="Better Status bar showing CPU, memory, custom note, and clock with seconds">
    </td>
    <td width="50%" valign="top">
      <h3><a href="better-awake/README.md">Better Awake</a></h3>
      <p>A coffee cup in the status bar that keeps your computer awake while agents work. Left-click to stay awake until toggled; right-click to stay awake until every agent finishes. Releases on quit.</p>
      <img src="better-awake/preview.png" width="100%" alt="Better Awake coffee cup indicator in the status bar">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="tailscale-machines/README.md">Tailscale Machines</a></h3>
      <p>Add machines from your tailnet, local network, and <code>ssh config</code> in one searchable list — or type <code>user@host</code> directly and trust new host keys on the spot.</p>
      <img src="tailscale-machines/preview.png" width="320" alt="Tailscale Machines dialog listing Tailscale, local network, and ssh config hosts">
    </td>
    <td width="50%" valign="top">
      <h3><a href="tab-names/README.md">Tab Names</a></h3>
      <p>Headless mod that names each tab after what runs inside it, so you stop hunting through numbered tabs. Adapted from <code>munza/herdr-mods</code> Better Tabs.</p>
      <ul>
        <li><b>Agent</b> — uses the session title, falling back to the agent name</li>
        <li><b>Shell</b> — uses the current working directory</li>
        <li><b>Manual</b> — keeps any name you type; clear it to hand naming back</li>
      </ul>
    </td>
  </tr>
</table>

## Install

Paste this to your agent in Herdr, replacing `<folder>` with any mod (`better-alerts`, `better-awake`, `better-icons`, `better-status`, `tab-names`, or `tailscale-machines`):

```text
Install the Herdr mod at https://github.com/Umupa/herdr-mods/tree/main/<folder>
and follow its RECIPE.md.
```

<details>
<summary><b>Layout &amp; Development</b></summary>

<br>

```text
<folder>/
  mods/<name>/       what Herdr loads: main.js, mod.json, icons/
  README.md          for people
  README.zh-CN.md
  RECIPE.md          for the agent that installs it
  preview.png
  sync.sh            copies mods/* into Herdr while you work
```

A folder may hold more than one mod (Tailscale Machines ships `tailscale-machines` and `tailscale-footer`). Mods never reach into another folder; they communicate through `shared()` keys.

Put Herdr's `herdr.d.ts` and `gpui-kit.d.ts` beside a mod's code for editor types (gitignored). Run the folder's `./sync.sh` after a change, then check it with:

```sh
herdr-app check ~/.config/herdr-app/mods/<name>
```

</details>

<p align="center">
  <sub><a href="https://kumi.im/projects/#herdr-flow">Interactive Demo</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="LICENSE">Apache-2.0</a> · Third-party notices in each folder's <code>NOTICE</code></sub>
</p>
