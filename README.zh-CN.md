# clarity-skills

**5 个实战打磨的 AI Agent 工作流 Skill + 2 个常驻配套 Rule** —— 零外部依赖、一条命令适配 **Antigravity、Claude Code、OpenAI Codex、Cursor、OpenCode、Gemini CLI、WorkBuddy 与 DeepSeek Harness (`dsh`)**。

[English](./README.md) · [简体中文](./README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org)
[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-Bio--innovator-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/Bio-innovator)

---

## 为什么做这套工具

日常高频使用 AI Agent 时，最消耗心力的 5 个高频痛点：
1. **需求含糊就瞎干** → `clarity-flow`（六步循环：先收敛关键假设、用站在用户立场的 6 项审查把关，再给可执行计划）。
2. **搜一两条就下结论** → `deep-web-research`（广度发散 + 精准验证两阶段检索、S/A/B/C 信源分级、检索轨迹表与 `DWR_SPOT` 轻量核查）。
3. **跨会话失忆 & 文档爆炸** → `round-memory`（`NOW.md` / `PROFILE.md` / `tasks/` 三层记忆 + 总管/专员多会话边界）。
4. **问题散落在长文段落里** → `decision-summary`（正文只讲事实与分析，所有待拍板事项统一收束到文末编号清单，附推荐项与默认值）。
5. **根目录残留一堆临时脚本** → `clean-workspace`（先隔离再运行、结项只清理自建临时文件、绝不静默删用户原有文件）。

> **实战效果**：在长周期多会话专员协作中，组合使用 `round-memory` + `clarity-flow` + `clean-workspace`，成功将一个膨胀至 **15 个碎片 `.md` 文件** 的工作目录压缩并长期稳定在 **严格 4 个活文档**（`HANDOFF.md`、`STATE.md`、1 个方案文档、`SUMMARY.md`），零信息丢失、零临时文件残留。

---

## 快速安装

### 方式一：一键安装合集包（`clarity-skills`）

```bash
# 全局安装全部 5 个 Skill + 2 个配套常驻 Rule
npx clarity-skills install --target claude --with-rules
npx clarity-skills install --target antigravity --with-rules
npx clarity-skills install --target codex --with-rules
npx clarity-skills install --target cursor --scope project --with-rules
npx clarity-skills install --target opencode --with-rules
npx clarity-skills install --target gemini --with-rules
npx clarity-skills install --target workbuddy --with-rules
npx clarity-skills install --target dsh --with-rules

# 仅选装其中几个 Skill
npx clarity-skills install --target claude --only clarity-flow,round-memory

# 演练预览（不改动任何文件）
npx clarity-skills install --target all --with-rules --dry-run

# 无痕卸载（自动保留你自己在 AGENTS.md / GEMINI.md 中的原有内容）
npx clarity-skills uninstall --target claude --with-rules
```

### 方式二：按需单装（5 个独立 npm 包）

| npm 包名 | 核心作用 | 配套常驻 Rule | 安装示例 |
| :--- | :--- | :---: | :--- |
| [`clarity-flow`](./packages/clarity-flow) | 六步思路梳理与计划落地（单轮最多问 2 个关键问题） | — | `npx clarity-flow --target claude` |
| [`deep-web-research`](./packages/deep-web-research) | 两阶段深度联网调研 + S/A/B/C 分级 + 检索轨迹表 | — | `npx deep-web-research --target codex` |
| [`round-memory`](./packages/round-memory) | 三层项目记忆（NOW / PROFILE / tasks）+ 多会话协作规范 | — | `npx round-memory --target antigravity` |
| [`decision-summary`](./packages/decision-summary) | 正文与决策分离，文末统一汇总待确认清单与默认值 | 有 | `npx decision-summary --target cursor --scope project --with-rules` |
| [`clean-workspace`](./packages/clean-workspace) | 临时文件前置隔离 + 结项安全自清理，零误删风险 | 有 | `npx clean-workspace --target dsh --with-rules` |

### 方式三：兼容 Vercel `npx skills add`（`skills.sh`）

仓库根目录采用标准 `skills/<name>/SKILL.md` 布局，因此也原生支持社区通用的 Skills CLI：

```bash
npx skills add Bio-innovator/clarity-skills
```

*（若需要同时按各平台规范安装 2 个常驻 Rule，请使用 `npx clarity-skills ... --with-rules`。）*

---

## 支持平台与路径对照（8 + 1）

| 平台 | `--target` 标识（别名） | Skill 安装路径（Global / Project） | Rule 适配方式（`--with-rules`） |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `antigravity` (`agy`) | `~/.gemini/config/skills/` · `.agents/skills/` | 写入 `rules/<name>.md`（含 `trigger: always_on`） |
| **Claude Code** | `claude` (`claude-code`) | `~/.claude/skills/` · `.claude/skills/` | 写入 `rules/<name>.md`（纯 Markdown） |
| **OpenAI Codex** | `codex` (`openai-codex`) | `~/.agents/skills/` · `.agents/skills/` | 以幂等注释块写入 `~/.codex/AGENTS.md` 或 `./AGENTS.md` |
| **WorkBuddy** | `workbuddy` (`wb`) | `~/.workbuddy/skills/` · `.workbuddy/skills/` | 写入 `rules/<name>.md`（含 `alwaysApply: true`） |
| **CodeBuddy** | `codebuddy` (`cb`) | `~/.codebuddy/skills/` · `.codebuddy/skills/` | 写入 `rules/<name>.md`（含 `alwaysApply: true`） |
| **OpenCode** | `opencode` | `~/.config/opencode/skills/` · `.opencode/skills/` | 以幂等注释块写入 `~/.config/opencode/AGENTS.md` 或 `./AGENTS.md` |
| **Cursor** | `cursor` | `~/.cursor/skills/` · `.cursor/skills/` | Project 写入 `.cursor/rules/<name>.mdc`；Global 提示在设置面板粘贴（不强改内部 DB） |
| **Gemini CLI** | `gemini` (`gemini-cli`) | `~/.gemini/skills/` · `.gemini/skills/` | 以幂等注释块写入 `~/.gemini/GEMINI.md` 或 `./GEMINI.md` |
| **DeepSeek Harness** | `dsh` (`deepseek`, `deepseek-harness`) | `~/.dsh/skills/` · `.dsh/skills/` | 写入 `rules/<name>.md`（纯 Markdown） |
| **通用标准** | `agents` (`universal`, `standard`) | `~/.agents/skills/` · `.agents/skills/` | 仅装 Skills |

- 支持 `--target all` 一次覆盖 8 个主流平台，也支持逗号多选（如 `--target claude,cursor,dsh`）。
- 写入 `AGENTS.md` / `GEMINI.md` 时统一使用 `<!-- clarity-skills:rule:<name>:start --> ... <!-- clarity-skills:rule:<name>:end -->` 标记块：重复安装零冗余，卸载时精准移除、不伤原有规则。

---

## 本地维护与自测（5 + 1 Monorepo）

所有内容只在仓库根部的 `skills/`、`rules/`、`core/` 维护一份，修改后运行一条脚本即可同步到全部 6 个 npm 包：

```bash
node scripts/sync-packages.mjs   # 同步根源文件到 packages/* 全部 6 个包
node scripts/verify-all.mjs      # 运行隐私/去耦合检查 + 6 包 npm pack --dry-run + 8+1 平台安装卸载自测
```

---

## 赞助与开源协议

如果这套工作流帮你的 AI Agent 省下了大量沟通与返工时间，欢迎点个 Star 或通过 [GitHub Sponsors](https://github.com/sponsors/Bio-innovator) 支持维护。

MIT © [Bio-innovator](https://github.com/Bio-innovator)
