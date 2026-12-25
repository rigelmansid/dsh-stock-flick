# dsh-stock-flick 项目记录

决策见 [decisions.md](decisions.md)（D-n），踩过的坑见 [pitfalls.md](pitfalls.md)（坑 n）。

## Handoff

Updated: 2026-12-25 14:22
- Task: 用户说「提交本地，推送，发npm」；目标是把 D-5 / D-8~D-11 的改动作为 0.2.2 发布
- Stopped at: 已 `git commit` 61052c7（Release 0.2.2: week/month heatmap views and watchlist drag ordering），已 push origin main 和 annotated tag v0.2.2（远端 main 现在是 61052c7）。npm publish **未完成**：旧 npm token 401；`npm login --auth-type=web` 第一次浏览器登录成功但写 ~/.npmrc 被 workspace-write 沙箱 EPERM 挡住（token 没保存），第二次登录卡在 Security Key 2FA 的 Verifying，用户选择「取消 npm 发布」。npm registry 仍是 0.2.1，0.2.2 只存在于 GitHub/tag。
- Decisions: D-11（此前 D-5/D-8~D-10 均在）；
- Install: 0.2.2 package.json 已提交；之前 D-11 已通过 `plugin_manager` 停用→启用 stock-flick 应用到 desktop，之后未再改插件代码。GitHub push 成功（原 main 比 origin 领先 3 个 commit，这次一起推了）。
- Waiting on user: 需要先在本机终端完成 `npm login`（安全密钥/OTP），之后才能 `npm publish --access public`。如果暂时不想发，GitHub 上 0.2.2 的 commit+tag 已存在但 npm 是 0.2.1；不要以为已发布。
- Next: 用户登录好并确认 `npm whoami` 正常后，再执行 `npm publish --access public` → 按坑4等 registry 出现 0.2.2 → 做 lab-npm 安装复验 / 记录 0.2.2 发布；不要重复发 0.2.1。
- Don't repeat: 不要重发 0.2.1；不要动 `PUBLISH.md`；给用户的命令不带行尾注释（坑 3）；不再使用 P020_Stocks/dsh-stock-flick 旧路径；改 link 插件 client.js 后不能只说「刷新页面」——DSH Electron 的 Host 不会因 reload 重新扫 bundle；不要再同时保留卡片级和 document 级两套落点判定；npm 登录未完成前不要反复发起 npm login / 不要在聊天里要验证码或 token
- 备注：真实 `~/.dsh/dsh-stock-flick/state.json` 未被测试改动（测试都隔离 HOME）；真实顺序仍是 688825,600584,688981,002156,688012,688126,688820,601138,000977,002475,603259（updatedAt 05:48:27Z）。发布细节和 npm 登录受阻见坑 8。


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
