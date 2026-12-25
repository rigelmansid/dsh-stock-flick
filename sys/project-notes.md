# dsh-stock-flick 项目记录

决策见 [decisions.md](decisions.md)（D-n），踩过的坑见 [pitfalls.md](pitfalls.md)（坑 n）。

## Handoff

Updated: 2026-12-25 14:51
- Task: 用户要求把 DSH desktop 里的 stock flick 从本地 link 换成从插件市场（npm）安装的版本；0.2.2 已发布并校验完成。
- Done: 0.2.2 发布信息保持上一条（npm latest 0.2.2，shasum `d90fe53fc33c01ce615ebb5844e3dec0d7da97b2`，tarball 24 文件一致，隔离安装成功）。随后用 plugin_manager 对 desktop：先 `remove_bundle dsh-stock-flick`（application applied）→ `install_bundle dsh-stock-flick@0.2.2`（registry npmjs，application applied，version 0.2.2）。验证：desktop/package.json 依赖从 link 变为 `"0.2.2"`；`node_modules/dsh-stock-flick` 是真实目录（非 symlink），版本 0.2.2；Config.listConfigs 的 `include:stock-flick` packageDir 指向 profile 的 node_modules；list_plugins 的 `include:stock-flick` enabled:true、fiberPhase:active。市场：awesome-dsh-plugin 条目已存在（PR #19670 于 2026-11-28 合并）；市场页 / 本地 dshmarket 快照仍显示 v0.2.1（12-24 扫描），0.2.2 刚上 npm，索引还没刷新。
- Decisions: D-12（本轮：desktop 改 npm 安装 0.2.2，lab 仍 link 本目录）；此前 D-5/D-8~D-11 均在。
- Install: desktop 档案 = npm 安装的 dsh-stock-flick@0.2.2（plugin_manager 安装），不再 link；lab 仍 link 本目录。0.2.2 的 GitHub commit 61052c7 + tag v0.2.2 已推送。
- Waiting on user: 无。
- Next: 在真实 DSH 窗口里点一下 stock flick（刷新/重启后）确认云图/自选/持仓；PUBLISH.md 的 lab-npm 新装复验还没做。`~/.npmrc` 仍是失效的旧 token，这次的新 token 在 `temp/npm-publish/npmrc`（私密，不能入库）；要普通终端 `npm` 可用，需让用户重新登录或换用那个 userconfig。市场页版本号要等其索引刷新才会显示 0.2.2。
- Don't repeat: 不要再发 0.2.2；不要动 `PUBLISH.md`；给用户的命令不带行尾注释（坑 3）；不再使用 P020_Stocks/dsh-stock-flick 旧路径；改 link 插件 client.js 后不能只说「刷新页面」——DSH Electron 的 Host 不会因 reload 重新扫 bundle；不要再同时保留卡片级和 document 级两套落点判定；不要在聊天里要验证码或 token；`npm view` 旧缓存会短暂显示 latest 0.2.1，用新 cache 或直接看 registry。
- 备注：真实 `~/.dsh/dsh-stock-flick/state.json` 未被测试改动（测试都隔离 HOME）；真实顺序仍是 688825,600584,688981,002156,688012,688126,688820,601138,000977,002475,603259（updatedAt 05:48:27Z）。npm 发布细节见坑 8。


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
`desktop` 档案已改为 npm 安装的 0.2.2（2026-12-25）；npm 上最新是 0.2.2。

## 待办

- [ ] 把 `desktop` 档案（npm 安装的 0.2.2）在 DSH 里实际点一遍（刷新/重启后），确认云图、自选、持仓；`PUBLISH.md` 的发布后验证（lab-npm）也还没做
- [ ] 解决 坑 6：腾讯前复权 K 线接口返回 501，K 线与量化研判本轮未复验
- [ ] 解决 坑 5：让 agent 的 shell 也能推送 GitHub（代理或 SSH 密钥）；用户没要求，暂由用户在自己的终端推送
- [ ] 重点：……（还没决定做不做、又不想忘的事；`/pickup` 每次全部列出）
- [ ] 重点：README 和截图补写新功能（`记一笔` 名称搜索、云图点击浮卡）；README 随包发布，npm 页面要升版本才更新
- [ ] 重点：名称搜索要不要也用到自选的添加框和预警的代码框，要不要支持拼音首字母（见 D-3）
