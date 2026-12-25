# 决策记录

做出决策时当场追加，编号递增，旧条目不改编号。推翻旧决策时在旧条目标题后加
“（已被 D-n 替代）”。格式与记录范围见 `~/agent-system/RULE.md` 第 2 节。
文中 §n 指 [project-notes.md](project-notes.md) 的章节。

<!-- 模板（复制后去掉行首 4 个空格）：
    ### D-1 标题（YYYY-MM-DD，用户决定 | agent 选择）

    - 背景：
    - 选项：A …… / B ……
    - 选择：
    - 理由：
    - 影响：
-->

### D-1 云图点击个股改为弹出详情浮卡（2026-12-01，用户决定）

- 背景：原来点击方块直接在新窗口打开东方财富行情页（规格书 §3.1）。用户要求点击改为浮现详情浮卡，内容参考自选，浮卡右上角可关闭，关闭后回到云图。
- 选项：A 点击仍跳东方财富 / B 点击弹浮卡，内容复用自选详情
- 选择：B
- 理由：用户想在云图里直接看报价、分时/K 线和研判，不离开页面。
- 影响：悬停小卡保留；`WatchDetail` 新增可选参数 `actions`，浮卡用它换掉头部按钮；规格书 §3.1 「点击个股：新窗口打开东财」不再适用。

### D-2 浮卡做成盖在云图上的遮罩窗口，东方财富链接挪进浮卡按钮（2026-12-01，agent 选择）

- 背景：D-1 只说了「浮卡窗口、右上角关闭」，没规定形态；先做 demo 给用户看。
- 选项：A 盖在云图区域的遮罩窗口（✕ / 点背景 / Esc 关闭）/ B 无遮罩浮窗，可继续点别的方块切换 / C 右侧抽屉
- 选择：A。原来的「跳东方财富」留在浮卡里，做成「东方财富 ↗」按钮；开着浮卡切页签会把它关掉；关闭后鼠标没真正移动之前不弹悬停小卡（坑 2）。
- 理由：与现有 K 线、记一笔弹窗的交互一致，最接近用户说的「关闭后显示云图」；先做最简单的一种。
- 影响：用户看完 demo 后说可以落实（没提修改意见），形态按 A 定下来；以后想改成 B 或 C，另记一条决策。

### D-3 记一笔的股票输入改为「名称或代码 + 下拉点选」（2026-12-01，用户决定）

- 背景：原来只能输 6 位代码，输入框还会把非数字全部过滤掉。用户要求可以输股票名称，输入部分名字就出下拉，点选要记的股票。
- 选项：A 名称搜索（部分即可）+ 下拉点选 / B 在 A 之外再支持拼音首字母
- 选择：A。匹配规则由 agent 定：纯数字按代码前缀，其余按名称子串（不分大小写），最多列 8 条，同等匹配时按流通市值从大到小。不做拼音首字母：行情快照里没有拼音字段。
- 理由：用户的原话只要求名称搜索；拼音要额外引入词库，等用户需要再加。
- 影响：自选的添加框、预警的代码框仍只认 6 位代码；要扩展时复用 `src/hold.js` 的 `searchStocks` 和 `StockPicker`。

### D-4 0.2.1 放弃 DSH 0.2.x，只支持 DSH 0.3.0-rc.2 及以上（2026-12-15，agent 选择）

- 背景：DSH 0.3.0-rc.2 拒绝加载 `dsh-stock-flick@0.2.0`，因为 `engines.dsh` 为 `>=0.2.2-rc.5 <0.3.0-0`。对照 0.2.2-rc.5 以来的升级指南检查了插件用到的 Host 路由、`slots` 注册、侧栏 `sidebar.panellist` 和 `main` 槽位，代码不需要改。
- 选项：A 只声明 `^0.3.0-rc.2` / B 写联合范围，同时继续支持 0.2.x（`>=0.2.2-rc.5 <0.3.0-0 || >=0.3.0-rc.2 <0.4.0-0`）
- 选择：A。版本号 0.2.1，`engines.dsh` 改为 `^0.3.0-rc.2`。
- 理由：本轮只在 0.3.0-rc.2 上复验；按 dsh-doc 的约定，`engines.dsh` 以当前运行版本为下界。保留未复验的旧范围会让旧版用户升级到未经测试的包。
- 影响：0.2.1 及其后续版本不能被 DSH 0.2.x 安装，旧版用户留在 0.2.0；以后要同时支持多个 DSH 大版本，需逐个版本验证后再写联合范围。

### D-5 云图「本周」「本月」按自然周/月、前复权日线基准算（2026-12-25，agent 选择）

- 背景：顶部「本周」「本月」原本是 disabled 占位（README 已知限制 2），用户反馈无法点击。周/月涨跌幅需要全市场的区间涨跌，快照里只有当日 pct，腾讯快照只带 5/10/20/60 日滚动涨跌。
- 选项：A 直接用腾讯快照的 5日/20日涨跌幅 / B 抓全市场前复权日线，本周自上周末收盘（上周最后一个交易日）、本月自上月末收盘算。
- 选择：B。本周 = 现价 / 上周最后一个交易日的前复权收盘 - 1；本月 = 现价 / 上月末最后一个交易日的前复权收盘 - 1（按快照的 `tradeDate` 推周一和月初；停牌股用该股基准日前最近收盘）。首次按交易日抓 `newfqkline` 约 45 根/只（10 并发，约 30 秒，带进度）并按交易日缓存 `~/.dsh/dsh-stock-flick/period-cache.json`；之后同一交易日重算只需现价。
- 理由：和按钮字面一致（周一到周三的「本周」不该混入上周），前复权处理除权除息；A 的滚动窗口在非周五会偏。全量日线实测只 ~28 秒，成本可接受。
- 影响：新增 Host 路由 `/api/period`（返回 week/month 的 since 日期 + 基准收盘表），客户端 `usePeriodData` 轮询、`buildPeriodView` 用实时价重算全市场 pct 并重组行业/一级/加权/涨跌家数；色阶随周期改 ±5% / ±10% / ±20%；周期写入 state.json 的 `settings.period`。悬停卡显示周期涨跌，点击个股的详情浮卡仍是今日数据。

### D-6 自选卡片按住左键整卡拖动排序（2026-12-25，用户决定）（已被 D-8 替代）

- 背景：用户要求给自选列表「增加一个可以鼠标左键点击拖动排序」。
- 选项：A 整张卡片（右上角 × 除外）按住拖 / B 只做拖动手柄
- 选择：A；指针移动超过 5px 才算拖动，没超过仍按点击选中。拖动中把原卡片换成 fixed 克隆浮层，列表里用等高占位块提示落点；靠列表上下边缘 52px 自动滚动；松手才把新顺序写回 `db.watch`（Host 持久化），Esc / pointercancel / blur 取消。
- 理由：用户原话是「鼠标左键点击拖动排序」，整卡拖动最直接，同时保住原来点卡片看详情的操作。
- 影响：`db.watch` 数组顺序同时是界面顺序和持久化顺序（不新增字段）；拖动不改变选中项；顺序变化时 toast 提示「自选顺序已调整」；拖完那一下 click 被吞掉，避免误选/误删；没有做键盘排序。

### D-7 自选拖动排序补「上浮 + FLIP 滑位 + 收回」动画（2026-12-25，用户要求）（已被 D-8 替代）

- 背景：D-6 第一版只有克隆浮层和瞬间跳动的占位块，用户反馈「拖动不直观，要有动画，类似 iPhone 里面那种拖动排序的动画，点住拖动，被拖动的对象会上浮移动，列表会自动跟随让出位置」。
- 选项：A 只给容器加 CSS transition / B FLIP（Web Animations）让相邻卡片从旧位置滑到新位置 + 浮层上浮 + 松手滑回占位块
- 选择：B。拖起后 180ms 把浮层从 scale 1 缓出到 1.04（box-shadow transition 0.18s）；每次 sort index 变化前快照卡片的 getBoundingClientRect().top，useLayoutEffect 里先 cancel 旧的 `wl-sort-flip` 动画再 animate 到新位置（260ms，cubic-bezier(0.22,0.75,0.25,1)），可被下一次换位打断续接；落点判断改用 offsetTop（不受 FLIP transform 影响），并且等 `.wl-drop` 出现后才算第一次 index（否则第一帧会按旧布局把落点算偏）；松手浮层 WAAPI 230ms 滑到占位块并缩回 1，随后 setSorting(null) 并提交 db.watch；Esc 取消时相邻卡片也 FLIP 滑回原布局。
- 理由：用户要「上浮移动 + 自动让位」，FLIP 不改 React 的列表渲染方式，动画可打断、可累加，不需要新依赖。
- 影响：`.wl-list` 加 position:relative；浮层新增 `.is-lifted` 状态与 `wl-sort-flip` 动画 id；占位块保留虚线框；松手到落位的 230ms 内 sortRef 仍占着，防止再来一次拖动。


### D-8 自选拖拽排序改成 DSH 侧栏会话栏同款（2026-12-25，用户决定）

- 背景：用户截图 DSH 侧栏会话栏的拖动排序（跟手的会话副本 + 左侧带小箭头的蓝色插入线），要求「完全按照这种方式做排序功能」。
- 选项：A 继续用 D-7 的自制浮层 + FLIP / B 照 DSH 会话栏的 HTML5 原生拖拽：`draggable` 卡片 + `dataTransfer.setDragImage` 的屏幕外卡片副本 + 悬停上半/下半在目标上方/下方画蓝色插入线；原生自动滚动；拖出列表松开也按最后的插入线落位。
- 选择：B。照 `useRowDragPreview` 的思路（cloneNode → 屏幕外 wrapper → setDragImage，left:-width）；插入线是绝对定位的 ::before/::after（2px 横线 + 旋转 45° 的 2px 边框做小箭头），用 `.wl-drop-before` / `.wl-drop-after` 加到目标卡片上；落位用 DSH `sessionDragOrder` 的 before/after 语义；document 级 dragover/drop 接收；`dropCommitted` 防重复提交。
- 理由：用户明确要照这个样式；也删掉了上浮/FLIP/占位块，和 DSH 会话栏的交互一致。
- 影响：删掉 D-7 的 sortTick/sortDrop/sortRef、useLayoutEffect 的 FLIP、.wl-drag-ghost、.wl-drop 占位块、cursor:grab 和排序 toast；卡片加 draggable 与四个 drag 事件；新增 .wl-drag-preview、.wl-drop-before/.wl-drop-after 样式；Esc 取消不再特殊处理（同 DSH：dragend 按最后插入线提交）；拖拽中的「上浮让位动画」已移除。

### D-9 自选拖拽修两处：预览被裁、插入线不出（2026-12-25，用户反馈）

- 背景：用户反馈拖动时 1) 蓝色插入线没出现；2) 上浮后的框不完整。
- 原因：预览 clone 用 `image.style.font = style.font` 复制 computed font 简写，把相对行高固化成了 18.85px。原卡的小字行高是按 `1.45` 相对算的（9.5px→13.775px），克隆里却继承 18.85px，`.wl-card-main` 被撑到 126.53px（原卡 124.25px），wrapper 的 `height`/`overflow:hidden` 把底部边框和留白裁掉。插入线只有卡片上的 dragover 才会设置 `over`；拖起后指针还在源卡上或落在两卡之间 8px 的缝里时没有目标设置；`dragend`/`drop` 还可能读到 React 闭包里旧的 `dragState`。
- 选择：① 预览 clone 的行高按 `computed lineHeight / fontSize` 折算回来（18.85/13 → 无单位 1.45），子元素重新按自己的字号继承；② 卡片补 `onDragEnter`；`dragstart` 立刻按指针在源卡的上/下半显示初始插入线；`.wl-list` 的 dragenter/dragover 在缝隙里按指针 Y 找最近的 before/after；③ 加 `dragStateRef` 同步保存最新 `over`，drop / dragend 都从 ref 读。视觉规格不变（#7aa7ff、2px 线 + 45° 边框小箭头）。
- 理由：第①条让 clone 的盒子几何和源卡逐项一致（已对 卡/主按钮/标题/副标题/价格/涨幅/成交量/迷你图 逐项比对）；②③条让插入线在源卡、卡片和缝隙三种位置都能出现，且松手落位用的一定是最新的插入线。
- 影响：src/watch.js 的 `startDragPreview`、`startCardDrag`、`overCardDrag`、`overListDrag`、`dropCardDrag`、`endCardDrag`；WatchCard 增加 onDragEnter，`.wl-list` 增加 dragenter/dragover。用 Chrome CDP 原生拖拽复测：预览与源卡几何相同，底边框恢复；缝隙中点显示下一张卡的 before 并在缝里松手也能落位；源卡起拖即显示插入线；常规 before/after、选中不变、持久化、点击选中均正常。

### D-10 拖拽插入线仍不出：真实 DSH 桌面端复现，定位到 bundle 缓存并改几何判定（2026-12-25，用户反馈）

- 背景：D-9 后用户仍发截图：蓝色插入线依旧没有。此前只在 Chrome 里测过，没在**真实 DSH 桌面端**跑过。
- 排查：① 用隔离的 HOME / DSH_HOME + 独立 `--user-data-dir` 再开一个 DSH 桌面端（同 0.3.0-rc.5、Electron 44.11.5 / Chromium 152，desktop 档案全插件），CDP 进自选后 D-9 的源卡/缝隙 marker 都能出——代码在桌面端本身可用。② 发现 DSH 的客户端 module graph 在 Host 启动时扫描，rev 按文件 mtime/ctime/size 生成：在 Electron 里直接 `Page.reload` 拿到的 rev 还是旧的 `b7e4e5cea71a`，停掉 Electron 进程重开后才是新的 `ca5751048c2e`。也就是说之前只叫用户「刷新页面」根本没让 Host 重新读这个 link 插件的 client.js。用 plugin_manager 把 stock-flick 停用再启用（`changed:true` 两次，`application:applied`）会把新 graph 推给在线页面，cordis_inspect 里 sidebar.panellist 的 stock-flick occupant 先消失再 active，确认热更新已经到达用户客户端。③ D-9 的缝隙判定还依赖 `e.target.closest('.wl-card')`；Electron 原生拖拽的 dragover target 会在子节点/缝隙/源卡之间变化。
- 选择：把落点判定改成纯几何：在 dragActive 的 document 级 effect 里，用 `ev.clientX/clientY` 与 `#watchView .wl-list` 的 rect（x/y 都要在列表内）和各 `.wl-card` 的 rect 中点比较；命中卡片返回 before/after，否则取最后一张卡 after。dragover 用它更新 `over`；document 的 drop 也用它计算并提交（卡片自己的 onDragEnter/Over/Drop 保留，结果相同、幂等）；`updateDb` 的 updater 里用最新的 `d.watch` 重排，不再用渲染闭包里的 `db.watch`。提示文案末尾加「拖动时的蓝色插入线就是落点」作为新版肉眼标记。
- 理由：不依赖原生 drag 事件的 target / closest，指针在列表内任何位置（卡上、缝隙、源卡）都能算出唯一落点；同时把「Host 不会因为 reload 重新读 link 插件 bundle」这件事固定成操作步骤，避免再次只让用户刷新。
- 影响：src/watch.js 的 document 级 dragActive effect（targetAtPoint / acceptDrag / acceptDrop）、commitWatchDrag；已重新构建（D-10 rev `ca5751048c2e`）并停用→启用 stock-flick。必须在真实 DSH 桌面端隔离实例复测，不能再只看 Chrome：v3 下源卡 hover、8px 缝隙 hover、缝隙落位都通过（Electron 重启后跑）。用户端需要再点一下左侧 stock flick 打开自选（停用时可能已切走）。

### D-11 拖拽插入线居中到卡片缝隙正中，消掉两个位置/跳动（2026-12-25，用户反馈）

- 背景：D-10 后蓝线已经出现，但用户反馈「有跳动、有两个蓝线位置」，要求把线放到（两张）卡片正中。
- 原因：D-10 同时保留了卡片自己的 onDragOver（卡片下半 → 这张卡 `after`）和 document 级几何判定（下半 → 下一张卡 `before`）。同一道插入槽有两种表达，而 `after` 的线画在本卡底边上、`before` 的线画在下一张卡顶边上；`.wl-list` 的 gap 是 8px，所以两处线相差 8px，state 在这两种表达间来回切 → 跳动。另外原先 after/before 的线本来也不在缝正中（分别贴着上下卡的边）。
- 选择：① 卡片不再挂 onDragEnter/onDragOver/onDrop，文档级 effect 是唯一的落点来源：`dropTargetAt(clientX, clientY)` 对列表内所有卡按中点判定，上半→该卡 before，下半→下一张卡 before（最后一张才 after）。同一槽只用下一张卡的 before 表示，不再产生 after/before 两套。② CSS 把插入线和箭头整体往缝隙里挪：gap=8px 的一半=4px。`wl-drop-before` 的线 top 从 -7→-11、箭头 top -5→-9；`wl-drop-after` 的线下 bottom -7→-11、箭头 bottom -5→-9。于是 before 与 after 的线中心都精确落在 `(上一张底 + 下一张顶)/2`。③ dragstart 的初始 over 也改成调用同一个 dropTargetAt；drop 仍用同一点算落点，end 用 dragStateRef 里最后的 over，Esc 的 dragend 也按最后落位（与 DSH 一致）。
- 理由：让「同一道插入槽」在几何上只存在一个坐标；即使鼠标在上下半反复越界，线也只会在不同的槽之间移动，不会在同一个槽的两种表达之间抖。
- 影响：src/watch.js 移除 overCardDrag/overListDrag/dropCardDrag 和卡片三件 drag prop；`dropTargetAt` 升到组件作用域供 startCardDrag 和 effect 共用；lib/app.css 的四个 marker 定位改到缝隙正中（comment 说明 8px gap）。验证：Electron 44.11.5 / desktop 全插件隔离实例重新启动加载 D-11（rev `ee3ce5b506e3`）后，实测 gap=8px、before marker 的 lineCenter 与 `(above.bottom+target.top)/2` 完全相等（diff 0），源卡下半 → 下一张 before（不再出现 after）；源卡 hover / 缝隙 hover / 缝中 drop 落位 / Esc / state 持久化均通过，console 0 异常。

### D-12 desktop 的 stock flick 从本地 link 换成 npm 安装的 0.2.2（2026-12-25，用户决定）

- 背景：用户说「将现在的 dsh 里面的 stock flick 换成从插件市场下载安装的 stock flick」。市场条目已经存在（awesome-dsh-plugin 的 PR #19670，2026-11-28 合并），但 desktop 档案的 `dsh-stock-flick` 仍是 `link:` 到本目录。
- 选项：A 继续 link 本地目录 / B 从 profile 里移除 link，再用 plugin_manager 从 npm registry 安装 `dsh-stock-flick@0.2.2`
- 选择：B。先 `plugin_manager remove_bundle dsh-stock-flick`，再 `install_bundle` target `dsh-stock-flick@0.2.2`（registry https://registry.npmjs.org/）；两次都 application applied。desktop 依赖写为 `"0.2.2"`，node_modules 里是包目录不是 symlink，`include:stock-flick` 的 `packageDir` 在 profile 的 node_modules 下且 fiberPhase active；真实 state.json 未动。lab 档案保持 link，方便继续开发。
- 理由：用户要的是市场发布的版本；这样 desktop 不再跟随工作区改动。市场页 / dshmarket 本地快照仍显示 0.2.1（12-24 扫描），它指向的 npm 包 latest 已是 0.2.2，所以直接按版本号装 0.2.2。
- 影响：以后改工作区代码只影响 lab；要更新 desktop 得重新发 npm 版并在插件页更新（或在 plugin_manager 里重新安装）。`~/.dsh/profiles/desktop/.plugin-manager/logs/operation-*` 有本次 remove/install 日志。
