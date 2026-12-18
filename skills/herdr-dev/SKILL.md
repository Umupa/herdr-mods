---
name: herdr-dev
description: "在 Herdr 里把开发任务派给 worker agent（harness 和模型可由用户指定），主 session 只负责拆分、派活、验收、集成和清理。用户要求用 herdr 派活、并行开发、让某个 agent 去做某个功能时使用。需要在 Herdr Core 的终端里（HC_TERMINAL_ID 已设置）。"
---

# Herdr 派活

主 session 只做编排：拆任务、派活、验收、集成。

worker 开在 Herdr Core 里，用 `hc` 命令。**不要用 `herdr` 命令**：它连的是 Sheprd 的守护进程，开出来的 worker 会出现在 Sheprd 里，而不是用户正在看的 Herdr。

`HC_TERMINAL_ID` 没有设置就说明不在 Herdr Core 的终端里：说明并停止，即使 `herdr` 命令可用、`HERDR_ENV=1` 也一样。命令语法看 `hc <command> --help`，终端地址从 JSON 返回值取。

## 选 worker

用户指定了 harness 或模型就照用户的。没指定时：

| 任务 | 默认 |
|---|---|
| 复杂、跨模块、大的 UI 改动 | `claude --model claude-opus-5-5 --effort medium --permission-mode bypassPermissions` |
| 简单、局部 | `pi --model "sub2api/DeepSeek-V4.1-Flash-1017" --thinking max` |

其他 harness 的模型和免确认参数查它自己的 `--help`。

- 同一种付费 harness 一次只跑一个 worker；相关的任务交给同一个会话接着做，不要新开。用户要求并行时照用户的。
- 只有改动范围会和别人重叠时才开 worktree，否则直接在仓库目录里开。`hc` 不管 worktree，用 git 建：

```bash
WT=~/.herdr/worktrees/<仓库名>/<id>
git worktree add "$WT" -b herdr/<id>
```

## 派活

每个任务一个 id，`RUN=~/.herdr/runs/<id>`。在 `$RUN/brief.md` 里写清楚：

- 目标、验收标准、改动范围、哪些地方不能碰
- 遵守仓库里的 `AGENTS.md` / `CLAUDE.md`
- 不要 commit，不要开子 agent
- 复杂任务先写 `$RUN/plan.md`，等主 session 批准后再动手
- 做完写 `$RUN/report.md`：改了什么、怎么验证的、还有什么没做完，最后一行写 `STATUS: DONE` 或 `STATUS: BLOCKED <原因>`

然后启动 worker，任务直接写在启动命令里（刚启动的 agent 可能收不到随后的 `hc send`）：

```bash
hc run --bg --name <id> --cwd "$WT" -- <harness 与参数> "读 $RUN/brief.md 并照做"
```

看返回值里的 `first_message.sent`：是 false 就 `hc read <id>` 看卡在哪（常见是信任目录的确认），处理后再 `hc send <id> "…"`。之后追加要求都用 `hc send`。

worker 默认是当前终端的子终端：主 session 的程序结束时它也结束，要它留下就加 `--outlive-parent`。

## 等待与验收

用后台 Bash 跑 `hc wait <id>`（等全部 worker 用 `hc wait --children all`），不要轮询，不要 sleep；返回 `reason: timeout` 只是到点报到，接着等。完成以 report 最后一行的 `STATUS:` 为准，worker 停下来不算完成。卡住了就 `hc read <id>` 看一下：常规确认替它回答，有风险的操作问用户。

验收自己做：看 diff，对照验收标准，跑仓库规定的测试。要改就用 `hc send` 交回原来的 worker。

## 集成与清理

用了 worktree 的，把改动以未提交的形式带回来：

```bash
git -C "$WT" add -A && git -C "$WT" diff --cached --binary | git apply --3way
```

有冲突就停下来告诉用户。提交与否由用户决定。

worker 之后还要接着用的，用 `hc interrupt <id>` 暂停，保留会话。不再用的，`hc kill <id>` 再 `hc rm <id>`，删掉本任务建的 worktree（`git worktree remove "$WT"`，再 `git branch -D herdr/<id>`）和 `$RUN`。

最后向用户逐个任务汇报：谁做的、改了什么、验收结果、还有什么没验证到。
