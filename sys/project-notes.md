# dsh-stock-flick 项目记录

决策见 [decisions.md](decisions.md)（D-n），踩过的坑见 [pitfalls.md](pitfalls.md)（坑 n）。

## Handoff

Updated: 2026-11-27 12:40
- Task: 无，上一个工作单元：接入 agent-system（`/adopt`）
- Stopped at: 已建 `sys/` 三个文件、`private-notes.md`、`temp/`，pre-commit 钩子已链接；项目概况已按 README 起草，待用户看
- Decisions: —
- Waiting on user: 确认项目概况（尤其“不做”一条）；是否提交这次接入的改动
- Next: 1. 用户确认或修改项目概况 2. 用户说提交后再提交（`.gitignore`、`sys/`；`private-notes.md`、`temp/` 不入库）
- Don't repeat: 不要再问敏感词，用户已决定不需要（不建 `privacy-patterns`）；不动 README 和 PUBLISH.md

## 项目概况

**是什么**：DeepSeek Harness（DSH）插件，A 股工作台，包含行业云图、自选盯盘、持仓与流水管理、
价格预警。npm 包名 `dsh-stock-flick`，MIT 许可。

**给谁用**：在 DSH ≥ 0.2.2-rc.5 里看 A 股行情的个人用户。

**目标**：打开左侧栏即可看全市场行业云图（申万 31 个一级、131 个二级、5581 只个股），并在同一处
管理自选和持仓。不需要账号或 API key；状态只写本机 `~/.dsh/dsh-stock-flick/`。

**不做**：不接 AI（研判只是规则统计）、不构成投资建议、不计手续费和印花税、不做后台预警（只在页面
打开时检查）、不做历史收益回填。

**结构**：`index.js` 是 Host 半边（路由、数据、状态），`lib/data.js` 管行情，`lib/state.js` 管持久化；
`client.js` 由 `src/*.js` 和 `lib/app.css` 构建而来，不手改。构建与检查命令见 README 的“开发”一节。

**发布**：路径是 npm 包 → GitHub 仓库 → awesome-dsh-plugin PR，清单见 [PUBLISH.md](../PUBLISH.md)。
已知限制见 [README.md](../README.md) 的“已知限制”一节。

## 待办

- [ ] ……
- [ ] 重点：……（还没决定做不做、又不想忘的事；`/pickup` 每次全部列出）
