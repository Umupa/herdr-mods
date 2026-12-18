---
name: herdr-review
description: "仅在用户主动要求时使用：在 Herdr 里启动一个审阅者（按 write-great-code 读代码）和一个黑盒测试者（只从用户视角测，不读源码），harness 和模型可由用户指定；主 session 核实结果、判断能不能合并，需要修改时派人修、再让原来的两个人复验。需要在 Herdr Core 的终端里（HC_TERMINAL_ID 已设置）。"
---

# Herdr 审阅 + 黑盒测试

只在用户要求时运行。`HC_TERMINAL_ID` 没有设置就说明并停止。worker 用 `hc` 命令开在 Herdr Core 里，不要用 `herdr` 命令（它连的是 Sheprd）；选法、启动、等待、集成和清理都和 herdr-dev 一样。用户指定了 harness 或模型就照用户的；没指定时都用 Codex 跑：

| worker | 默认 |
|---|---|
| 审阅者 | `codex -m sub2api/DeepSeek-V4.1-Flash-1017 -c model_reasoning_effort=max --dangerously-bypass-approvals-and-sandbox` |
| 黑盒测试者 | `codex -m gpt-6.1-sol -c model_reasoning_effort=max --dangerously-bypass-approvals-and-sandbox` |

## 准备

审阅范围默认是 `git diff HEAD` 加上未跟踪的文件，用户指定了范围就照用户的；范围为空就停下。`RUN=~/.herdr/runs/rv<时间>`。记下工作区快照，之后用来检查审阅者有没有偷改文件：

```bash
{ git diff HEAD; git ls-files -o --exclude-standard; } | shasum > "$RUN/before"
```

**审阅者**的 brief：审阅范围；按 `~/.claude/write-great-code.md` 和仓库规则审；只读，结果写进 `$RUN/review.md`；每条都要有文件、行号和具体改法。

**黑盒测试者**的 brief：主 session 只从用户的视角写，不放任何代码或 diff。写清楚这次改了什么功能、期望是什么行为、怎么构建和启动、仓库有哪些约束（比如测试时限、必须用独立的 QA 构建）。告诉它不准读源码，也不准跑 git，只能从外部验证；要覆盖正常路径、边界输入、错误输入和中断后的状态。工作目录放在 `$RUN/bb-work`，结果写进 `$RUN/blackbox.md`。

### 黑盒的执行方式

黑盒测试由 `codex` CLI 测试者自己驱动 Codex 应用完成（`/Applications/ChatGPT.app`，界面上叫 Codex），不需要用户手动粘贴提示词：

1. 测试者用 computer use 打开 Codex 应用，在里面新开一个对话，把完整的黑盒测试提示词发进去：隔离要求、场景编号、报告路径都写在里面。
2. Codex 应用在它自己的独立窗口里完成黑盒测试，不占用户的屏幕和键鼠。
3. 测试者盯着 Codex 应用直到它交出报告，再把结果整理进 `$RUN/blackbox.md`。
4. Codex 应用停下来问问题时，常规确认由测试者替它回答；有风险的操作交给主 session 去问用户。需要用户本人做的事，比如解锁屏幕、在浏览器里登录，也交给主 session 去请用户做。

不管哪种方式，测试都必须隔离：用独立的数据目录和包标识，不碰用户真实的数据。

两份报告用同一个格式：每条写 `[BLOCKING|SERIOUS|MINOR] 标题`，再写复现步骤或位置、现象、期望；最后一行写 `STATUS: DONE`。

两个 worker 各用一次 `hc run --bg --name <名字> --cwd <目录>` 启动，并行跑；审阅者在仓库目录，测试者在 `$RUN/bb-work`。

## 分诊与修复

审阅者结束后重新算一遍快照，和 `$RUN/before` 不一样就是它改了文件，告诉用户，那些改动不采信。

逐条核实两份报告：重复的合并，说错的或只是偏好的标"不采纳"并写理由。结论只有三种：可以合并、修复后可合并、需要用户决定。

BLOCKING 和 SERIOUS 进入修复。如果这些改动是 herdr-dev 的某个 worker 做的、而且它还在，就交回给它；否则按 herdr-dev 的规则新派一个。修完后让同一个审阅者复审那几条，再让同一个测试者复测（给测试者的话里同样不能带代码）。最多 3 轮，之后还有问题就交给用户决定。

## 收尾

`hc kill` 再 `hc rm` 本次开的两个 worker，删掉 `$RUN`。借用的 herdr-dev worker 不要关。

向用户汇报：结论；问题表（编号、来源、等级、怎么处理的）；修了几轮；有哪些没覆盖到。
