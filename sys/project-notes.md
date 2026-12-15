# dsh-stock-flick 项目记录

决策见 [decisions.md](decisions.md)（D-n），踩过的坑见 [pitfalls.md](pitfalls.md)（坑 n）。

## Handoff

Updated: 2026-12-15 10:09
- Task: 兼容 DSH 0.3.0-rc.2，发布 `dsh-stock-flick@0.2.1`（只改 `engines.dsh` 与版本号，代码无需改）
- Stopped at: npm `0.2.1` 已上线（latest，shasum `161287ec…`，线上包与仓库逐文件一致）；`lab` profile 在 0.3.0-rc.2 下复验通过；`desktop` 档案已从 npm 重装 0.2.1（plugin_manager 先 remove 再 install，application=applied），实时检查 `sidebar.panellist` 与 `main` 都有 `stock-flick` 注册；GitHub 远端还停在 `e2e2707`，本地 `main` 有 `58bafe7`（tag `v0.2.1`）和本次 `sys/` 记录提交，等用户推送
- Decisions: D-4（本次新增坑 6、7）
- Waiting on user: 1. 在本机终端执行 `git push --follow-tags`（坑 5） 2. 是否要修坑 6（K 线 501） 3. 在 DSH 里点一遍 `stock flick` 确认桌面端表现 4. README 和截图补写新功能仍等用户决定
- Next: 1. 用户推送后用 `gh api` 核对 `main` 与 `v0.2.1` 标签 2. 如用户要求，处理坑 6 的 K 线回退
- Don't repeat: 不要重发 0.2.1（已上线；坑 4 延迟约 2–3 分钟）；给用户的命令不带行尾注释（坑 3）；不动 `PUBLISH.md`；换已装版本要先用 plugin_manager `remove_bundle` 再 `install_bundle`；`temp/` 下的验证脚本与 lab 环境是本次新建，可删

## 项目概况

**是什么**：DeepSeek Harness（DSH）插件，A 股工作台，包含行业云图、自选盯盘、持仓与流水管理、
价格预警。npm 包名 `dsh-stock-flick`，MIT 许可。

**给谁用**：在 DSH ≥ 0.3.0-rc.2 里看 A 股行情的个人用户。

**目标**：打开左侧栏即可看全市场行业云图（申万 31 个一级、131 个二级、5581 只个股），并在同一处
管理自选和持仓。不需要账号或 API key；状态只写本机 `~/.dsh/dsh-stock-flick/`。

**不做**：不接 AI（研判只是规则统计）、不构成投资建议、不计手续费和印花税、不做后台预警（只在页面
打开时检查）、不做历史收益回填。

**结构**：`index.js` 是 Host 半边（路由、数据、状态），`lib/data.js` 管行情，`lib/state.js` 管持久化；
`client.js` 由 `src/*.js` 和 `lib/app.css` 构建而来，不手改。构建与检查命令见 README 的“开发”一节。

**发布**：路径是 npm 包 → GitHub 仓库 → awesome-dsh-plugin PR，清单见 [PUBLISH.md](../PUBLISH.md)。
已知限制见 [README.md](../README.md) 的“已知限制”一节。DSH 里 `lab` 档案 link 到本目录，
`desktop` 档案装的是 npm 上的版本（当前 0.2.1，发布后要在 DSH 里更新）。

## 待办

- [ ] 把 `desktop` 档案的 0.2.1 在 DSH 里实际点一遍（刷新/重启后），确认云图、自选、持仓；`PUBLISH.md` 的发布后验证（lab-npm）也还没做
- [ ] 解决 坑 6：腾讯前复权 K 线接口返回 501，K 线与量化研判本轮未复验
- [ ] 解决 坑 5：让 agent 的 shell 也能推送 GitHub（代理或 SSH 密钥）；用户没要求，暂由用户在自己的终端推送
- [ ] 重点：……（还没决定做不做、又不想忘的事；`/pickup` 每次全部列出）
- [ ] 重点：README 和截图补写新功能（`记一笔` 名称搜索、云图点击浮卡）；README 随包发布，npm 页面要升版本才更新
- [ ] 重点：名称搜索要不要也用到自选的添加框和预警的代码框，要不要支持拼音首字母（见 D-3）
