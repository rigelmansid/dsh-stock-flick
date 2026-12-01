# 踩过的坑

踩到时当场追加，编号递增（坑 1、坑 2……），旧条目不改编号。格式见 `~/agent-system/RULE.md`
第 2 节。还没解决的，在 [project-notes.md](project-notes.md) 的待办里写一行“解决 坑 n”；
解决后只改标题里的状态。

<!-- 模板（复制后去掉行首 4 个空格）：
    ### 坑 1 标题（YYYY-MM-DD，未解决 | 已解决 YYYY-MM-DD）

    - 现象：
    - 原因：
    - 修法：
    - 启示：
-->

### 坑 1 无头 Chrome 把页面判成 hidden，云图切页签回来后一片空白（2026-12-01，已解决 2026-12-01）

- 现象：自动化测试里从「持仓」切回「云图」，方块数是 0，提示「当前行业筛选下没有可展示的股票」；手动操作正常。
- 原因：页面 `document.visibilityState` 变成 `hidden`，渲染暂停，`ResizeObserver` 不回调；云图隐藏时容器尺寸是 0，回来后尺寸没更新，排版一直是空的。
- 修法：驱动启动后调 `Emulation.setFocusEmulationEnabled`（enabled: true）和 `Page.bringToFront`，截图前再调一次 `Page.bringToFront`。
- 启示：云图的排版依赖 `ResizeObserver`，自动化里先确认 `visibilityState` 是 `visible`，再怀疑代码。

### 坑 2 关闭浮层后，鼠标正下方的无关方块弹出悬停小卡（2026-12-01，已解决 2026-12-01）

- 现象：点浮卡右上角 ✕ 关闭后，云图上立刻弹出另一只股票（鼠标停的位置下面那块）的悬停小卡，不是干净的云图。
- 原因：浮层消失后鼠标没动，浏览器在布局变化后补发一次 `mouseenter`，被当成真的悬停。
- 修法：关闭时在 `MapView` 记下鼠标位置（`quiet`），鼠标移动不到 6px 前，方块和行业标题的 `mouseenter` 都不响应；移动超过后恢复，并立即为鼠标下的方块设置悬停。
- 启示：以后凡是「盖住云图、再关掉」的浮层，都要处理这次补发的 `mouseenter`。
