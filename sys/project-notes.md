# dsh-stock-flick 项目记录

决策见 [decisions.md](decisions.md)（D-n），踩过的坑见 [pitfalls.md](pitfalls.md)（坑 n）。

## Handoff

Updated: 2026-12-01 14:57
- Task: 无，上一个工作单元：`记一笔`名称搜索 + 云图点击详情浮卡（D-1、D-2、D-3），已发布 0.2.0
- Stopped at: npm `dsh-stock-flick@0.2.0` 已上线，线上包与仓库逐文件一致；GitHub `main` 在 `e2e2707`，标签 `v0.2.0` 已推送；`sys/` 里坑 3–5、Handoff、待办的改动已提交，还没推送
- Decisions: D-1、D-2、D-3（本次新增坑 1–5）
- Waiting on user: 1. 是否推送 `sys/` 的那个提交（用户在自己的终端执行，agent 的 shell 推不了，坑 5） 2. README 和截图要不要补写新功能 3. 项目概况（尤其“不做”一条）一直没有明确确认，但已随仓库推送
- Next: 1. 用户在 DSH 里把 `desktop` 档案更新到 0.2.0 后，点一遍验证：云图点方块出浮卡、`记一笔`搜名称；`PUBLISH.md` 的发布后验证（lab-npm）还没做 2. README 和截图的事等用户决定
- Don't repeat: 不要重发 0.2.0（已上线；publish 返回 202 后要等约 3 分钟，坑 4）；给用户的命令不带行尾注释（坑 3）；`temp/harness` 预览和验证脚本已按用户要求删除，再验证要重建，要点见坑 1；不动 `PUBLISH.md`，README 等用户决定；`sys/` 已随仓库公开，写入不要含真实路径、账号（RULE.md §6）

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
已知限制见 [README.md](../README.md) 的“已知限制”一节。DSH 里 `lab` 档案 link 到本目录，
`desktop` 档案装的是 npm 上的版本（发布后要在 DSH 里更新）。

## 待办

- [ ] 把 `desktop` 档案的插件更新到 0.2.0，并在 DSH 里实际点一遍；`PUBLISH.md` 的发布后验证（lab-npm）也还没做
- [ ] 解决 坑 5：让 agent 的 shell 也能推送 GitHub（代理或 SSH 密钥）；用户没要求，暂由用户在自己的终端推送
- [ ] 重点：……（还没决定做不做、又不想忘的事；`/pickup` 每次全部列出）
- [ ] 重点：README 和截图补写新功能（`记一笔` 名称搜索、云图点击浮卡）；README 随包发布，npm 页面要升版本才更新
- [ ] 重点：名称搜索要不要也用到自选的添加框和预警的代码框，要不要支持拼音首字母（见 D-3）
