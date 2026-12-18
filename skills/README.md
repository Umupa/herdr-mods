# Herdr Skills

Two skills for running a team of agents from one session in [Herdr](https://herdr.dev).

- **herdr-dev**: the main session splits the work, writes each worker a brief, starts it with `hc run`, and accepts it when its report ends in `STATUS: DONE`
- **herdr-review**: a reviewer reads the code while a black-box tester, who never sees the source, tries it from outside; findings go back to the worker who wrote it, then both check again, up to three rounds

## Install

Paste this to your agent in Herdr:

```text
Install the skills at https://github.com/Umupa/herdr-mods/tree/main/skills:
copy the herdr-dev and herdr-review folders into ~/.agents/skills/.
```

They need a Herdr Core terminal (`HC_TERMINAL_ID` set).

---

[中文](README.zh-CN.md)
