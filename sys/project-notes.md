# dsh-stock-flick 项目记录

决策见 [decisions.md](decisions.md)（D-n），踩过的坑见 [pitfalls.md](pitfalls.md)（坑 n）。

## Handoff

Updated: 2026-12-25 14:08
- Task: 用户：蓝线出现了但有跳动、有两个蓝线位置，要求把线放到卡片（缝隙）正中 → D-11
- Stopped at: 已做 D-11。原因是 D-10 同时保留了卡片 onDragOver（下半→本卡 after）和 document 几何判定（下半→下一张 before）两套表达：after 线贴本卡底、before 线贴下一张顶，8px gap 下相差 8px，state 在两者间来回切 → 跳动。① 删掉卡片上的 onDragEnter/onDragOver/onDrop 和 `.wl-list` 的 dragenter/dragover，`dropTargetAt(clientX,clientY)` 成为唯一落点来源：卡上半→该卡 before，卡下半→下一张 before，最后一张才 after；dragstart 初始 over 也用同一个函数。② CSS 把线和箭头往缝隙里挪 4px：before 线 top -7→-11、箭头 top -5→-9；after 线 bottom -7→-11、箭头 bottom -5→-9。Electron 隔离实例重启加载 D-11（rev ee3ce5b506e3）实测 gap=8px，marker lineCenter 与 `(above.bottom+target.top)/2` 完全相等 diff 0；源卡下半→下一张 before（不再 after），源卡/缝隙 hover、缝中 drop、Esc、持久化都通过，console 0 异常
- Decisions: D-11（保留 D-9 行高修复、D-10 的 document 几何落点；交互仍 D-8 的 DSH 同款）
- Install: D-11 构建后已再次 `set_plugin include:stock-flick` enabled=false → true（都是 changed:true、application:applied）。desktop profile link 当前目录，未发 npm/未升版本
- Waiting on user: 在 DSH 左侧点回 stock flick（停用/启用时可能切走），提示里应仍有「拖动时的蓝色插入线就是落点」，再拖；蓝线应只有一条、在两张卡的缝正中。若仍是旧的，完全退出并重开 DSH
- Next: 如要发布，改 `package.json` 版本 → `npm publish`（坑 4 延迟、坑 7 2FA）；README 兼容性段还没补 2026-12-25 的验证；截图没换；README 的周/月条目和拖动排序已改
- Don't repeat: 不要重发 0.2.1；不要动 `PUBLISH.md`；给用户的命令不带行尾注释（坑 3）；不再使用 P020_Stocks/dsh-stock-flick 旧路径；周/月基准不能拿 5/20 日滚动涨幅当自然周/月（D-5）；改 link 插件 client.js 后不能只说「刷新页面」——DSH Electron 的 Host 不会因 reload 重新扫 bundle，要停用→启用插件或重启 DSH；不要再同时保留卡片级和 document 级两套落点判定
- 备注：真实 `~/.dsh/dsh-stock-flick/state.json` 未被测试改动（测试都隔离 HOME）；用户 13:48 后尚未再改真实顺序：688825,600584,688981,002156,688012,688126,688820,601138,000977,002475,603259（updatedAt 05:48:27Z）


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
