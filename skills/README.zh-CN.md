# Herdr Skills

在 [Herdr](https://herdr.dev) 里，用一个会话带一群 agent 干活的两个 skill。

- **herdr-dev**：主会话拆任务、给每个 worker 写 brief、用 `hc run` 派出去，report 写下 `STATUS: DONE` 再验收
- **herdr-review**：审阅者读代码，黑盒测试者不看源码、只从外面测；问题交回原来写的 worker 修，两人再复验，最多三轮

## 安装

把这段发给 Herdr 里的 agent：

```text
安装 https://github.com/Umupa/herdr-mods/tree/main/skills 里的 skill：
把 herdr-dev 和 herdr-review 两个文件夹复制到 ~/.agents/skills/。
```

需要在 Herdr Core 的终端里使用（`HC_TERMINAL_ID` 已设置）。

---

[English](README.md)
