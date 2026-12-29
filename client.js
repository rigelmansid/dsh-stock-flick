window.__ModuleLoader__.load({
  id: 'dsh-stock-flick',
  factory(require) {
    const React = require('react');
    const h = createTranslatingH(React);
    const { useState, useEffect, useMemo, useRef, useCallback, useLayoutEffect } = React;

/* 界面文案翻译数据：英文 + 繁体映射（由开发期脚本生成） */
const EN = {
  " · 当前无持仓": " · No current position",
  " · 缓存": " · Cached",
  " / 跌 ": " / Down ",
  " / 平 ": " / Flat ",
  " 二级 · ": " L2 · ",
  " 一级 / ": " L1 / ",
  " 只 A 股 · ": " A-shares · ",
  "+ 加入自选": "+ Watchlist",
  "+ 自选": "+ Watchlist",
  "✓ 已在自选": "✓ In watchlist",
  "20日": "20D",
  "20日年化波动": "20D annualized vol.",
  "20日涨跌": "20D change",
  "60日": "60D",
  "60日涨跌": "60D change",
  "保存": "Save",
  "北A": "BJ A",
  "本月": "Month",
  "本月涨跌幅：自上个月最后一个交易日收盘起": "MTD change: from the last trading day of last month",
  "本周": "Week",
  "本周涨跌幅：自上周最后一个交易日收盘起": "WTD change: from the last trading day of last week",
  "逼近压力": "Near resistance",
  "逼近支撑": "Near support",
  "编辑流水": "Edit trade",
  "仓位": "Weight",
  "成本": "Cost",
  "成本 ": "Cost ",
  "成交额": "Turnover",
  "成交量": "Volume",
  "持仓": "Holdings",
  "持仓只数": "Positions",
  "触发记录": "Alert history",
  "代码": "Code",
  "代码不在快照覆盖范围": "Code not covered by the snapshot",
  "当前行业筛选下没有可展示的股票": "No stocks to show under the current industry filter",
  "当日盈亏": "Day P&L",
  "导出 JSON": "Export JSON",
  "导入 .md": "Import .md",
  "导入 JSON": "Import JSON",
  "导入失败": "Import failed",
  "等待快照…": "Waiting for snapshot…",
  "等待行情…": "Waiting for quotes…",
  "第 ": "Rank ",
  "点「记一笔」按买入流水建仓，或先在自选里点 ＋ 加进来。": "Click “Add trade” to open a position, or add it to the watchlist first.",
  "跌": "Down",
  "跌破 20 日支撑": "Below 20D support",
  "东方财富 ↗": "Eastmoney ↗",
  "读取失败": "Read failed",
  "读取文件失败：": "Failed to read file: ",
  "多头排列": "Bullish alignment",
  "反弹修复": "Rebound repair",
  "方向": "Side",
  "放量": "Volume surge",
  "分": "pts",
  "分时": "Intraday",
  "分时不可用（接口受限）": "Intraday unavailable (API restricted)",
  "分时加载中…": "Loading intraday…",
  "分时数据加载失败": "Failed to load intraday data",
  "分时数据为空": "No intraday data",
  "浮动盈亏": "Unrealized P&L",
  "浮盈": "Unrealized gain",
  "浮盈%": "Unrealized P&L %",
  "覆盖流通市值 ": "Float-cap coverage ",
  "该代码不在当前快照覆盖范围。": "This code is not covered by the current snapshot.",
  "股票": "Stock",
  "股数": "Shares",
  "股数、成本可直接改，改完即算；不计手续费": "Shares and cost are editable and update instantly; fees excluded",
  "股数要填整数": "Shares must be a whole number",
  "关闭": "Close",
  "关闭（Esc）": "Close (Esc)",
  "关闭详情": "Close details",
  "关键信号": "Key signals",
  "滚轮缩放 · 按住拖动平移 · 双击复位 · 腾讯前复权": "Scroll to zoom · Drag to pan · Double-click to reset · Tencent adjusted prices",
  "还没有持仓。": "No holdings yet.",
  "还没有流水": "No trades yet",
  "还没有预警。上面填代码和阈值即可添加。": "No alerts yet. Enter a code and threshold above to add one.",
  "还没有自选股": "No watchlist stocks yet",
  "沪A": "SH A",
  "换手": "Turnover rate",
  "换手率": "Turnover rate",
  "回调走弱": "Pullback",
  "记一笔": "Add trade",
  "加权 ": "Weighted ",
  "加预警": "Add alert",
  "加载快照…": "Loading snapshot…",
  "加载失败": "Load failed",
  "加载中…": "Loading…",
  "价格": "Price",
  "价格 ": "Price ",
  "价格 / 涨跌幅预警": "Price / change alerts",
  "价格跌破中期均线，短期均线仍偏强，属于上涨后的回调。": "Price fell below the medium-term average while short-term averages remain strong: a pullback after a rally.",
  "价格和股数要大于 0": "Price and shares must be greater than 0",
  "价格回到中期均线上方，但短期均线尚未完全转强，属于反弹修复。": "Price recovered above the medium-term average, but short-term averages have not fully turned strong: a rebound repair.",
  "价格要填数字，最多 3 位小数（如 36.208）": "Price must be a number with up to 3 decimal places (e.g. 36.208)",
  "价格阈值要大于 0": "Price threshold must be greater than 0",
  "价格走势": "Price chart",
  "交易流水": "Trade ledger",
  "今开": "Open",
  "今日": "Today",
  "今日盈亏": "Today P&L",
  "今日涨跌幅": "Today's change",
  "今天开始记录组合净值，明日起显示曲线。": "Portfolio equity starts recording today; the curve appears from tomorrow.",
  "金额": "Amount",
  "均 ": "Avg ",
  "均价 ": "Avg ",
  "均线呈多头排列，价格运行在中期均线上方，趋势结构偏强。": "Moving averages are in bullish alignment and price is above the medium-term average; the trend structure is strong.",
  "均线呈空头排列，价格位于中期均线下方，趋势结构偏弱。": "Moving averages are in bearish alignment and price is below the medium-term average; the trend structure is weak.",
  "均线多头": "Bullish MAs",
  "均线交织，价格缺乏明确方向，短线以区间震荡看待。": "Moving averages are intertwined and price lacks direction; treat the short term as range-bound.",
  "均线空头": "Bearish MAs",
  "空头排列": "Bearish alignment",
  "快照还没加载完成": "Snapshot not loaded yet",
  "快照请求失败：": "Snapshot request failed: ",
  "快照尚未就绪": "Snapshot not ready",
  "快照刷新失败：": "Snapshot refresh failed: ",
  "立即刷新快照": "Refresh snapshot now",
  "连接 Host…": "Connecting to Host…",
  "量比": "Volume ratio",
  "量化评分": "Quant score",
  "流水已更新": "Trade updated",
  "流通市值": "Float cap",
  "流通市值 ": "Float cap ",
  "买入": "Buy",
  "买入按加权均价合并成本；卖出按当前成本结出已实现盈亏": "Buys merge cost at the weighted average; sells realize P&L against current cost",
  "卖出": "Sell",
  "卖出股数超过持仓": "Sell shares exceed the current holding",
  "没有可展示的股票": "No stocks to display",
  "没有匹配的 A 股，换个字或代码试试": "No matching A-share. Try another name or code.",
  "没有匹配的行业": "No matching industries",
  "名称": "Name",
  "名称或代码，如 茅台 / 600519": "Name or code, e.g. 茅台 / 600519",
  "偏多": "Bullish",
  "偏空": "Bearish",
  "清空": "Clear",
  "请先在下拉里选一只股票（输入名称或 6 位代码）": "Select a stock from the dropdown first (enter a name or 6-digit code)",
  "请在下拉里选一只股票，或输入 6 位 A 股代码": "Select a stock from the dropdown, or enter a 6-digit A-share code",
  "区间震荡": "Range-bound",
  "取消": "Cancel",
  "全选": "Select all",
  "缺少代码": "Missing code",
  "日": "Day",
  "日线": "Daily",
  "如 100 / 200 / 400": "e.g. 100 / 200 / 400",
  "如 36.208": "e.g. 36.208",
  "删除": "Delete",
  "申万二级 · 多选": "Shenwan L2 · Multi-select",
  "深A": "SZ A",
  "时间": "Time",
  "市净率 ": "P/B ",
  "市盈率 ": "P/E ",
  "市值": "Market cap",
  "试试：茅台 · 600519 · 000001 · 300750": "Try: 茅台 · 600519 · 000001 · 300750",
  "手": "lots",
  "输入股票名称（部分即可）或 6 位代码，在下拉里选一只；买入可建仓，卖出需要有持仓。": "Enter a stock name (partial works) or 6-digit code and pick from the dropdown. Buys open a position; sells require a holding.",
  "输入股票名称或代码，开始跟踪走势与涨跌分析。": "Enter a stock name or code to start tracking and analyzing it.",
  "数据": "Data",
  "刷新": "Refresh",
  "搜索二级行业 / 一级": "Search Level 2 / Level 1 industries",
  "缩量": "Volume shrink",
  "腾讯前复权": "Tencent forward-adjusted",
  "添加": "Add",
  "添加预警": "Add alert",
  "同行业 · 按流通市值": "Peers · by float cap",
  "突破 20 日压力": "Broke 20D resistance",
  "万": "10K",
  "万手": "10K lots",
  "万亿": "1T",
  "未知错误": "Unknown error",
  "文件里没有 6 位股票代码": "No 6-digit stock codes found in the file",
  "现价": "Price",
  "新浪 1 分钟": "Sina 1-minute",
  "行情不可用": "Quotes unavailable",
  "行情快照还没加载完成": "Quote snapshot not loaded yet",
  "行情时间 ": "Quote time ",
  "行业": "Industry",
  "行业 ": "Industry ",
  "压力位": "Resistance",
  "样本": "Samples",
  "页面打开时每 15 秒检查一次；同一条件 30 分钟内只提醒一次。": "Checked every 15 seconds while this page is open; each alert notifies at most once every 30 minutes.",
  "移除持仓": "Remove position",
  "已保存": "Saved",
  "已导出": "Exported",
  "已导入数据": "Data imported",
  "已加入自选": "Added to watchlist",
  "已买入": "Bought",
  "已卖出": "Sold",
  "已实现": "Realized",
  "已实现盈亏": "Realized P&L",
  "已添加预警": "Alert added",
  "已移出自选": "Removed from watchlist",
  "已移除持仓": "Position removed",
  "已自选": "In watchlist",
  "以上为基于历史价格与成交量的量化统计，不构成投资建议。市场有风险，决策需谨慎。": "The above is quantitative statistics based on historical prices and volume, not investment advice. Markets carry risk; decide carefully.",
  "亿": "100M",
  "亿手": "100M lots",
  "预警": "Alerts",
  "预警 ": "Alerts ",
  "预警触发 · ": "Alert triggered · ",
  "阈值（最多 3 位小数）": "Threshold (up to 3 decimals)",
  "阈值要填数字": "Threshold must be a number",
  "阈值要填数字，最多 3 位小数": "Threshold must be a number with up to 3 decimal places",
  "月": "Month",
  "月线": "Monthly",
  "云图": "Heatmap",
  "云图个股详情": "Stock details",
  "在新窗口打开东方财富行情页": "Open the Eastmoney quote page in a new window",
  "在云图定位": "Locate on heatmap",
  "暂无": "None",
  "暂无持仓。": "No holdings.",
  "暂无触发记录": "No alert history",
  "暂无分时数据": "No intraday data",
  "暂无数据": "No data",
  "涨": "Up",
  "涨 ": "Up ",
  "涨跌幅": "Change",
  "涨跌幅 %": "Change %",
  "涨跌幅阈值不能为 0": "Change threshold cannot be 0",
  "找不到这条流水": "Trade not found",
  "振幅": "Amplitude",
  "正在获取日线数据…": "Loading daily data…",
  "正在准备…": "Preparing…",
  "支撑位": "Support",
  "中性": "Neutral",
  "重试": "Retry",
  "周": "Week",
  "周线": "Weekly",
  "状态保存失败：": "State save failed: ",
  "自选": "Watchlist",
  "自选、持仓、流水、预警会存成 JSON": "Watchlist, holdings, trades, and alerts will be saved as JSON",
  "自选股": "Watchlist",
  "自选行情、趋势结构与后续涨跌情景": "Quotes, trend structure, and scenarios for your watchlist",
  "自选已满": "Watchlist is full",
  "总市值": "Total cap",
  "总市值 ": "Total cap ",
  "走势与后续研判": "Trend and outlook",
  "组合浮动盈亏（按日）": "Portfolio unrealized P&L (daily)",
  "最低": "Low",
  "最多保留 100 条": "Keep up to 100 records",
  "最高": "High",
  "昨收": "Prev close",
  "A 股买入通常按 100 股整数倍申报；零股卖出可直接填。不计手续费。": "A-share buys are normally placed in lots of 100 shares; odd-lot sells may be entered directly. Fees excluded.",
  "A股": "A-share",
  "K 线": "Candles",
  "K 线弹窗": "Candle chart",
  "K 线加载失败": "Failed to load candles",
  "K 线加载失败（接口受限）": "Failed to load candles (API restricted)",
  "K 线数据为空": "No candle data",
  "K线": "Candles",
  "MACD 红柱": "MACD bullish histogram",
  "MACD 绿柱": "MACD bearish histogram",
  "MACD 柱": "MACD histogram",
  "RSI 超卖": "RSI oversold",
  "RSI 偏热": "RSI overbought",
  "设置": "Settings",
  "外观": "Appearance",
  "浅色": "Light",
  "深色": "Dark",
  "跟随系统": "System",
  "语言": "Language",
  "简体中文": "Simplified",
  "繁体中文": "Traditional",
  "外观设置": "Appearance settings",
  "语言设置": "Language settings",
  "休市": "Closed",
  "集合竞价": "Call auction",
  "盘中": "Trading",
  "午间休市": "Midday break",
  "已收盘": "Closed",
  "未开盘": "Pre-market",
  "搜索股票名称或代码": "Search by name or code"
};
const HANT_PHRASES = {
  " · 当前无持仓": " · 當前無持倉",
  " · 缓存": " · 緩存",
  " 二级 · ": " 二級 · ",
  " 一级 / ": " 一級 / ",
  "+ 加入自选": "+ 加入自選",
  "+ 自选": "+ 自選",
  "✓ 已在自选": "✓ 已在自選",
  "20日年化波动": "20日年化波動",
  "20日涨跌": "20日漲跌",
  "60日涨跌": "60日漲跌",
  "本月涨跌幅：自上个月最后一个交易日收盘起": "本月漲跌幅：自上個月最後一個交易日收盤起",
  "本周": "本週",
  "本周涨跌幅：自上周最后一个交易日收盘起": "本週漲跌幅：自上週最後一個交易日收盤起",
  "逼近压力": "逼近壓力",
  "逼近支撑": "逼近支撐",
  "编辑流水": "編輯流水",
  "仓位": "倉位",
  "成交额": "成交額",
  "持仓": "持倉",
  "持仓只数": "持倉只數",
  "触发记录": "觸發記錄",
  "代码": "代碼",
  "代码不在快照覆盖范围": "代碼不在快照覆蓋範圍",
  "当前行业筛选下没有可展示的股票": "當前行業篩選下沒有可展示的股票",
  "当日盈亏": "當日盈虧",
  "导出 JSON": "導出 JSON",
  "导入 .md": "導入 .md",
  "导入 JSON": "導入 JSON",
  "导入失败": "導入失敗",
  "点「记一笔」按买入流水建仓，或先在自选里点 ＋ 加进来。": "點「記一筆」按買入流水建倉，或先在自選裡點 ＋ 加進來。",
  "跌破 20 日支撑": "跌破 20 日支撐",
  "东方财富 ↗": "東方財富 ↗",
  "读取失败": "讀取失敗",
  "读取文件失败：": "讀取文件失敗：",
  "多头排列": "多頭排列",
  "反弹修复": "反彈修復",
  "分时": "分時",
  "分时不可用（接口受限）": "分時不可用（接口受限）",
  "分时加载中…": "分時加載中…",
  "分时数据加载失败": "分時數據加載失敗",
  "分时数据为空": "分時數據為空",
  "浮动盈亏": "浮動盈虧",
  "覆盖流通市值 ": "覆蓋流通市值 ",
  "该代码不在当前快照覆盖范围。": "該代碼不在當前快照覆蓋範圍。",
  "股数": "股數",
  "股数、成本可直接改，改完即算；不计手续费": "股數、成本可直接改，改完即算；不計手續費",
  "股数要填整数": "股數要填整數",
  "关闭": "關閉",
  "关闭（Esc）": "關閉（Esc）",
  "关闭详情": "關閉詳情",
  "关键信号": "關鍵信號",
  "滚轮缩放 · 按住拖动平移 · 双击复位 · 腾讯前复权": "滾輪縮放 · 按住拖動平移 · 雙擊復位 · 騰訊前復權",
  "还没有持仓。": "還沒有持倉。",
  "还没有流水": "還沒有流水",
  "还没有预警。上面填代码和阈值即可添加。": "還沒有預警。上面填代碼和閾值即可添加。",
  "还没有自选股": "還沒有自選股",
  "沪A": "滬A",
  "换手": "換手",
  "换手率": "換手率",
  "回调走弱": "回調走弱",
  "记一笔": "記一筆",
  "加权 ": "加權 ",
  "加预警": "加預警",
  "加载快照…": "加載快照…",
  "加载失败": "加載失敗",
  "加载中…": "加載中…",
  "价格": "價格",
  "价格 ": "價格 ",
  "价格 / 涨跌幅预警": "價格 / 漲跌幅預警",
  "价格跌破中期均线，短期均线仍偏强，属于上涨后的回调。": "價格跌破中期均線，短期均線仍偏強，屬於上漲後的回調。",
  "价格和股数要大于 0": "價格和股數要大於 0",
  "价格回到中期均线上方，但短期均线尚未完全转强，属于反弹修复。": "價格回到中期均線上方，但短期均線尚未完全轉強，屬於反彈修復。",
  "价格要填数字，最多 3 位小数（如 36.208）": "價格要填數字，最多 3 位小數（如 36.208）",
  "价格阈值要大于 0": "價格閾值要大於 0",
  "价格走势": "價格走勢",
  "今开": "今開",
  "今日盈亏": "今日盈虧",
  "今日涨跌幅": "今日漲跌幅",
  "今天开始记录组合净值，明日起显示曲线。": "今天開始記錄組合淨值，明日起顯示曲線。",
  "金额": "金額",
  "均价 ": "均價 ",
  "均线呈多头排列，价格运行在中期均线上方，趋势结构偏强。": "均線呈多頭排列，價格運行在中期均線上方，趨勢結構偏強。",
  "均线呈空头排列，价格位于中期均线下方，趋势结构偏弱。": "均線呈空頭排列，價格位於中期均線下方，趨勢結構偏弱。",
  "均线多头": "均線多頭",
  "均线交织，价格缺乏明确方向，短线以区间震荡看待。": "均線交織，價格缺乏明確方向，短線以區間震盪看待。",
  "均线空头": "均線空頭",
  "空头排列": "空頭排列",
  "快照还没加载完成": "快照還沒加載完成",
  "快照请求失败：": "快照請求失敗：",
  "快照尚未就绪": "快照尚未就緒",
  "快照刷新失败：": "快照刷新失敗：",
  "连接 Host…": "連接 Host…",
  "量化评分": "量化評分",
  "买入": "買入",
  "买入按加权均价合并成本；卖出按当前成本结出已实现盈亏": "買入按加權均價合併成本；賣出按當前成本結出已實現盈虧",
  "卖出": "賣出",
  "卖出股数超过持仓": "賣出股數超過持倉",
  "没有可展示的股票": "沒有可展示的股票",
  "没有匹配的 A 股，换个字或代码试试": "沒有匹配的 A 股，換個字或代碼試試",
  "没有匹配的行业": "沒有匹配的行業",
  "名称": "名稱",
  "名称或代码，如 茅台 / 600519": "名稱或代碼，如 茅臺 / 600519",
  "请先在下拉里选一只股票（输入名称或 6 位代码）": "請先在下拉里選一隻股票（輸入名稱或 6 位代碼）",
  "请在下拉里选一只股票，或输入 6 位 A 股代码": "請在下拉里選一隻股票，或輸入 6 位 A 股代碼",
  "区间震荡": "區間震盪",
  "全选": "全選",
  "缺少代码": "缺少代碼",
  "日线": "日線",
  "删除": "刪除",
  "申万二级 · 多选": "申萬二級 · 多選",
  "时间": "時間",
  "市净率 ": "市淨率 ",
  "试试：茅台 · 600519 · 000001 · 300750": "試試：茅臺 · 600519 · 000001 · 300750",
  "输入股票名称（部分即可）或 6 位代码，在下拉里选一只；买入可建仓，卖出需要有持仓。": "輸入股票名稱（部分即可）或 6 位代碼，在下拉里選一隻；買入可建倉，賣出需要有持倉。",
  "输入股票名称或代码，开始跟踪走势与涨跌分析。": "輸入股票名稱或代碼，開始跟蹤走勢與漲跌分析。",
  "数据": "數據",
  "搜索二级行业 / 一级": "搜索二級行業 / 一級",
  "缩量": "縮量",
  "腾讯前复权": "騰訊前復權",
  "添加预警": "添加預警",
  "同行业 · 按流通市值": "同行業 · 按流通市值",
  "突破 20 日压力": "突破 20 日壓力",
  "万": "萬",
  "万手": "萬手",
  "万亿": "萬億",
  "未知错误": "未知錯誤",
  "文件里没有 6 位股票代码": "文件裡沒有 6 位股票代碼",
  "现价": "現價",
  "新浪 1 分钟": "新浪 1 分鐘",
  "行情快照还没加载完成": "行情快照還沒加載完成",
  "行情时间 ": "行情時間 ",
  "行业": "行業",
  "行业 ": "行業 ",
  "压力位": "壓力位",
  "样本": "樣本",
  "页面打开时每 15 秒检查一次；同一条件 30 分钟内只提醒一次。": "頁面打開時每 15 秒檢查一次；同一條件 30 分鐘內只提醒一次。",
  "移除持仓": "移除持倉",
  "已导出": "已導出",
  "已导入数据": "已導入數據",
  "已加入自选": "已加入自選",
  "已买入": "已買入",
  "已卖出": "已賣出",
  "已实现": "已實現",
  "已实现盈亏": "已實現盈虧",
  "已添加预警": "已添加預警",
  "已移出自选": "已移出自選",
  "已移除持仓": "已移除持倉",
  "已自选": "已自選",
  "以上为基于历史价格与成交量的量化统计，不构成投资建议。市场有风险，决策需谨慎。": "以上為基於歷史價格與成交量的量化統計，不構成投資建議。市場有風險，決策需謹慎。",
  "亿": "億",
  "亿手": "億手",
  "预警": "預警",
  "预警 ": "預警 ",
  "预警触发 · ": "預警觸發 · ",
  "阈值（最多 3 位小数）": "閾值（最多 3 位小數）",
  "阈值要填数字": "閾值要填數字",
  "阈值要填数字，最多 3 位小数": "閾值要填數字，最多 3 位小數",
  "月线": "月線",
  "云图": "雲圖",
  "云图个股详情": "雲圖個股詳情",
  "在新窗口打开东方财富行情页": "在新窗口打開東方財富行情頁",
  "在云图定位": "在雲圖定位",
  "暂无": "暫無",
  "暂无持仓。": "暫無持倉。",
  "暂无触发记录": "暫無觸發記錄",
  "暂无分时数据": "暫無分時數據",
  "暂无数据": "暫無數據",
  "涨": "漲",
  "涨 ": "漲 ",
  "涨跌幅": "漲跌幅",
  "涨跌幅 %": "漲跌幅 %",
  "涨跌幅阈值不能为 0": "漲跌幅閾值不能為 0",
  "找不到这条流水": "找不到這條流水",
  "正在获取日线数据…": "正在獲取日線數據…",
  "正在准备…": "正在準備…",
  "支撑位": "支撐位",
  "重试": "重試",
  "周线": "週線",
  "状态保存失败：": "狀態保存失敗：",
  "自选": "自選",
  "自选、持仓、流水、预警会存成 JSON": "自選、持倉、流水、預警會存成 JSON",
  "自选股": "自選股",
  "自选行情、趋势结构与后续涨跌情景": "自選行情、趨勢結構與後續漲跌情景",
  "自选已满": "自選已滿",
  "总市值": "總市值",
  "总市值 ": "總市值 ",
  "走势与后续研判": "走勢與後續研判",
  "组合浮动盈亏（按日）": "組合浮動盈虧（按日）",
  "最多保留 100 条": "最多保留 100 條",
  "A 股买入通常按 100 股整数倍申报；零股卖出可直接填。不计手续费。": "A 股買入通常按 100 股整數倍申報；零股賣出可直接填。不計手續費。",
  "K 线": "K 線",
  "K 线弹窗": "K 線彈窗",
  "K 线加载失败": "K 線加載失敗",
  "K 线加载失败（接口受限）": "K 線加載失敗（接口受限）",
  "K 线数据为空": "K 線數據為空",
  "K线": "K線",
  "MACD 红柱": "MACD 紅柱",
  "MACD 绿柱": "MACD 綠柱",
  "RSI 超卖": "RSI 超賣",
  "RSI 偏热": "RSI 偏熱",
  "设置": "設置",
  "外观": "外觀",
  "浅色": "淺色",
  "跟随系统": "跟隨系統",
  "语言": "語言",
  "简体中文": "簡體中文",
  "繁体中文": "繁體中文",
  "外观设置": "外觀設置",
  "语言设置": "語言設置",
  "集合竞价": "集合競價",
  "盘中": "盤中",
  "午间休市": "午間休市",
  "已收盘": "已收盤",
  "未开盘": "未開盤",
  "搜索股票名称或代码": "搜尋股票名稱或代碼"
};
const HANT_CHARS = {
  "当": "當",
  "无": "無",
  "仓": "倉",
  "缓": "緩",
  "级": "級",
  "选": "選",
  "动": "動",
  "涨": "漲",
  "个": "個",
  "后": "後",
  "盘": "盤",
  "压": "壓",
  "撑": "撐",
  "编": "編",
  "辑": "輯",
  "额": "額",
  "数": "數",
  "触": "觸",
  "发": "發",
  "记": "記",
  "录": "錄",
  "码": "碼",
  "盖": "蓋",
  "范": "範",
  "围": "圍",
  "业": "業",
  "筛": "篩",
  "没": "沒",
  "亏": "虧",
  "导": "導",
  "败": "敗",
  "点": "點",
  "笔": "筆",
  "买": "買",
  "里": "裡",
  "进": "進",
  "来": "來",
  "东": "東",
  "财": "財",
  "读": "讀",
  "头": "頭",
  "弹": "彈",
  "复": "復",
  "时": "時",
  "载": "載",
  "据": "據",
  "为": "為",
  "该": "該",
  "计": "計",
  "续": "續",
  "费": "費",
  "关": "關",
  "闭": "閉",
  "详": "詳",
  "键": "鍵",
  "号": "號",
  "滚": "滾",
  "轮": "輪",
  "缩": "縮",
  "双": "雙",
  "击": "擊",
  "腾": "騰",
  "讯": "訊",
  "权": "權",
  "还": "還",
  "预": "預",
  "阈": "閾",
  "沪": "滬",
  "换": "換",
  "调": "調",
  "价": "價",
  "线": "線",
  "强": "強",
  "属": "屬",
  "于": "於",
  "转": "轉",
  "势": "勢",
  "开": "開",
  "组": "組",
  "净": "淨",
  "显": "顯",
  "运": "運",
  "趋": "趨",
  "结": "結",
  "构": "構",
  "织": "織",
  "确": "確",
  "区": "區",
  "间": "間",
  "荡": "蕩",
  "请": "請",
  "绪": "緒",
  "连": "連",
  "评": "評",
  "并": "並",
  "卖": "賣",
  "实": "實",
  "现": "現",
  "过": "過",
  "试": "試",
  "称": "稱",
  "台": "臺",
  "输": "輸",
  "删": "刪",
  "万": "萬",
  "踪": "蹤",
  "与": "與",
  "亿": "億",
  "错": "錯",
  "误": "誤",
  "钟": "鍾",
  "样": "樣",
  "页": "頁",
  "检": "檢",
  "条": "條",
  "内": "內",
  "历": "歷",
  "统": "統",
  "资": "資",
  "议": "議",
  "场": "場",
  "风": "風",
  "险": "險",
  "决": "決",
  "谨": "謹",
  "云": "雲",
  "图": "圖",
  "暂": "暫",
  "这": "這",
  "获": "獲",
  "准": "準",
  "备": "備",
  "状": "狀",
  "态": "態",
  "会": "會",
  "满": "滿",
  "总": "總",
  "报": "報",
  "红": "紅",
  "绿": "綠",
  "热": "熱",
  "设": "設",
  "观": "觀",
  "浅": "淺",
  "随": "隨",
  "语": "語",
  "简": "簡",
  "体": "體",
  "竞": "競",
  "护": "護",
  "环": "環",
  "传": "傳",
  "机": "機",
  "国": "國",
  "军": "軍",
  "电": "電",
  "筑": "築",
  "装": "裝",
  "饰": "飾",
  "综": "綜",
  "银": "銀",
  "务": "務",
  "贸": "貿",
  "产": "產",
  "医": "醫",
  "药": "藥",
  "轻": "輕",
  "纺": "紡",
  "饮": "飲",
  "车": "車",
  "钢": "鋼",
  "铁": "鐵",
  "础": "礎",
  "农": "農",
  "渔": "漁",
  "视": "視",
  "广": "廣",
  "营": "營",
  "销": "銷",
  "游": "遊",
  "戏": "戲",
  "网": "網",
  "学": "學",
  "证": "證",
  "气": "氣",
  "轨": "軌",
  "专": "專",
  "纤": "纖",
  "维": "維",
  "胶": "膠",
  "软": "軟",
  "厨": "廚",
  "卫": "衛",
  "咨": "諮",
  "询": "詢",
  "采": "採",
  "妆": "妝",
  "疗": "療",
  "饲": "飼",
  "养": "養",
  "种": "種",
  "娱": "娛",
  "纸": "紙",
  "联": "聯",
  "锁": "鎖",
  "炼": "煉",
  "闲": "閒",
  "贵": "貴",
  "锐": "銳",
  "岳": "嶽",
  "乐": "樂",
  "莱": "萊",
  "汉": "漢",
  "术": "術",
  "华": "華",
  "测": "測",
  "宁": "寧",
  "纬": "緯",
  "锂": "鋰",
  "爱": "愛",
  "尔": "爾",
  "陆": "陸",
  "宝": "寶",
  "节": "節",
  "创": "創",
  "谊": "誼",
  "阳": "陽",
  "龙": "龍",
  "顺": "順",
  "纳": "納",
  "凯": "凱",
  "团": "團",
  "辉": "輝",
  "赛": "賽",
  "纪": "紀",
  "琏": "璉",
  "达": "達",
  "蓝": "藍",
  "标": "標",
  "兰": "蘭",
  "诺": "諾",
  "恒": "恆",
  "奥": "奧",
  "杰": "傑",
  "长": "長",
  "灵": "靈",
  "刚": "剛",
  "众": "眾",
  "兴": "興",
  "经": "經",
  "飞": "飛",
  "亚": "亞",
  "汇": "匯",
  "锦": "錦",
  "胜": "勝",
  "贝": "貝",
  "际": "際",
  "晓": "曉",
  "艺": "藝",
  "汤": "湯",
  "锋": "鋒",
  "仪": "儀",
  "鸿": "鴻",
  "潜": "潛",
  "荣": "榮",
  "伦": "倫",
  "远": "遠",
  "韵": "韻",
  "丰": "豐",
  "诊": "診",
  "断": "斷",
  "玑": "璣",
  "锻": "鍛",
  "应": "應",
  "缆": "纜",
  "温": "溫",
  "苏": "蘇",
  "玛": "瑪",
  "吴": "吳",
  "峡": "峽",
  "伟": "偉",
  "晖": "暉",
  "麦": "麥",
  "硕": "碩",
  "灿": "燦",
  "极": "極",
  "颖": "穎",
  "润": "潤",
  "鹏": "鵬",
  "扬": "揚",
  "赢": "贏",
  "诚": "誠",
  "祯": "禎",
  "劲": "勁",
  "园": "園",
  "济": "濟",
  "验": "驗",
  "仑": "侖",
  "临": "臨",
  "鲍": "鮑",
  "泽": "澤",
  "辅": "輔",
  "猫": "貓",
  "铭": "銘",
  "迈": "邁",
  "纵": "縱",
  "络": "絡",
  "澜": "瀾",
  "启": "啟",
  "领": "領",
  "优": "優",
  "陇": "隴",
  "横": "橫",
  "鳌": "鰲",
  "丝": "絲",
  "觉": "覺",
  "质": "質",
  "齐": "齊",
  "畅": "暢",
  "认": "認",
  "马": "馬",
  "欧": "歐",
  "钴": "鈷",
  "库": "庫",
  "镜": "鏡",
  "频": "頻",
  "圣": "聖",
  "鹞": "鷂",
  "烨": "燁",
  "赋": "賦",
  "轴": "軸",
  "余": "餘",
  "顶": "頂",
  "罗": "羅",
  "鸡": "雞",
  "针": "針",
  "声": "聲",
  "铂": "鉑",
  "矿": "礦",
  "绘": "繪",
  "协": "協",
  "叶": "葉",
  "谱": "譜",
  "稳": "穩",
  "钛": "鈦",
  "铜": "銅",
  "丽": "麗",
  "骐": "騏",
  "购": "購",
  "识": "識",
  "辐": "輻",
  "鸣": "鳴",
  "帅": "帥",
  "规": "規",
  "划": "劃",
  "欢": "歡",
  "鱼": "魚",
  "岩": "巖",
  "辆": "輛",
  "岛": "島",
  "禄": "祿",
  "义": "義",
  "翘": "翹",
  "鹰": "鷹",
  "张": "張",
  "粮": "糧",
  "锅": "鍋",
  "钻": "鑽",
  "严": "嚴",
  "争": "爭",
  "骏": "駿",
  "洁": "潔",
  "粤": "粵",
  "缘": "緣",
  "楼": "樓",
  "锡": "錫",
  "鸥": "鷗",
  "悦": "悅",
  "杨": "楊",
  "朴": "樸",
  "纽": "紐",
  "帮": "幫",
  "鲁": "魯",
  "厦": "廈",
  "侨": "僑",
  "脑": "腦",
  "顿": "頓",
  "宠": "寵",
  "涛": "濤",
  "阵": "陣",
  "玮": "瑋",
  "镁": "鎂",
  "钧": "鈞",
  "陕": "陝",
  "驱": "驅",
  "黄": "黃",
  "乔": "喬",
  "铝": "鋁",
  "脉": "脈",
  "纯": "純",
  "则": "則",
  "桥": "橋",
  "门": "門",
  "屿": "嶼",
  "鹤": "鶴",
  "凤": "鳳",
  "变": "變",
  "庆": "慶",
  "郑": "鄭",
  "坛": "壇",
  "闽": "閩",
  "岭": "嶺",
  "卧": "臥",
  "莲": "蓮",
  "兖": "兗",
  "沧": "滄",
  "圆": "圓",
  "递": "遞",
  "两": "兩",
  "赣": "贛",
  "钱": "錢",
  "盐": "鹽",
  "辽": "遼",
  "钨": "鎢",
  "抚": "撫",
  "邮": "郵",
  "萧": "蕭",
  "晋": "晉",
  "驰": "馳",
  "锌": "鋅",
  "锗": "鍺",
  "铅": "鉛",
  "栖": "棲",
  "狮": "獅",
  "干": "幹",
  "枫": "楓",
  "碱": "鹼",
  "响": "響",
  "货": "貨",
  "闻": "聞",
  "钦": "欽",
  "誉": "譽",
  "储": "儲",
  "宾": "賓",
  "税": "稅",
  "绳": "繩",
  "滦": "灤",
  "饭": "飯",
  "钰": "鈺",
  "齿": "齒",
  "骆": "駱",
  "驼": "駝",
  "寿": "壽",
  "滨": "濱",
  "轩": "軒",
  "锚": "錨",
  "链": "鏈",
  "垦": "墾",
  "钼": "鉬",
  "珑": "瓏",
  "鹅": "鵝",
  "迁": "遷",
  "剑": "劍",
  "驾": "駕",
  "贡": "貢",
  "镇": "鎮",
  "婴": "嬰",
  "梦": "夢",
  "参": "參",
  "斋": "齋",
  "绝": "絕",
  "阅": "閱",
  "韩": "韓",
  "徕": "徠",
  "飘": "飄",
  "铺": "鋪",
  "择": "擇",
  "树": "樹",
  "顾": "顧",
  "炀": "煬",
  "鸟": "鳥",
  "锈": "鏽",
  "绅": "紳",
  "继": "繼",
  "咸": "鹹",
  "嵘": "嶸",
  "芦": "蘆",
  "瑶": "瑤",
  "龄": "齡",
  "湾": "灣",
  "谐": "諧",
  "涌": "湧",
  "荆": "荊",
  "毕": "畢",
  "赞": "贊",
  "办": "辦",
  "彦": "彥",
  "镭": "鐳",
  "从": "從",
  "励": "勵",
  "颀": "頎",
  "丛": "叢",
  "钜": "鉅",
  "骄": "驕",
  "烁": "爍",
  "萤": "螢",
  "细": "細",
  "锴": "鍇",
  "厂": "廠",
  "钶": "鈳",
  "锶": "鍶",
  "觅": "覓",
  "阀": "閥",
  "鸽": "鴿",
  "许": "許",
  "宫": "宮",
  "冈": "岡",
  "骑": "騎",
  "肃": "肅",
  "恺": "愷",
  "遥": "遙",
  "铖": "鋮",
  "斗": "鬥",
  "壮": "壯",
  "坚": "堅",
  "潍": "濰",
  "炜": "煒",
  "赐": "賜",
  "钠": "鈉",
  "锝": "鍀",
  "韬": "韜",
  "积": "積",
  "征": "徵",
  "榈": "櫚",
  "桩": "樁",
  "垒": "壘",
  "赁": "賃",
  "阴": "陰",
  "跃": "躍",
  "鹭": "鷺",
  "灏": "灝",
  "枪": "槍",
  "绸": "綢",
  "绒": "絨",
  "浔": "潯",
  "贺": "賀",
  "儿": "兒",
  "户": "戶",
  "泸": "瀘",
  "庄": "莊",
  "铃": "鈴",
  "旷": "曠",
  "鹄": "鵠",
  "奋": "奮",
  "贤": "賢",
  "铀": "鈾",
  "钽": "鉭",
  "锆": "鋯",
  "钒": "釩",
  "铸": "鑄",
  "钾": "鉀",
  "闰": "閏",
  "乡": "鄉",
  "壶": "壺",
  "墙": "牆"
};

    /* --------------------------------------------------------- 界面语言 */

    let LANG = 'zh-Hans';
    const LANGS = ['zh-Hans', 'zh-Hant', 'en'];

    function normalizeLang(v) {
      return LANGS.includes(v) ? v : 'zh-Hans';
    }

    function setLang(v) {
      LANG = normalizeLang(v);
    }

    function isEnglish() {
      return LANG === 'en';
    }

    function toTraditional(text) {
      if (Object.prototype.hasOwnProperty.call(HANT_PHRASES, text)) return HANT_PHRASES[text];
      let out = '';
      for (const ch of text) out += HANT_CHARS[ch] || ch;
      return out;
    }

    function enValue(v) {
      return Object.prototype.hasOwnProperty.call(EN, v) ? EN[v] : v;
    }

    const EN_PATTERNS = [
      [/^(价格|涨跌幅) (≥|≤) (.+?)，现价 (.+?)（(.+?)）$/, (m, k, op, threshold, price, pct) => `${enValue(k)} ${op} ${threshold}, price ${price} (${pct})`],
      [/^(价格|涨跌幅) (≥|≤) (.+)$/, (m, k, op, threshold) => `${enValue(k)} ${op} ${threshold}`],
      [/^(.+?) (价格|涨跌幅) (≥|≤) (.+)$/, (m, name, k, op, threshold) => `${name} ${enValue(k)} ${op} ${threshold}`],
      [/^自选 (\d+) · 持仓 (\d+) · 流水 (\d+)$/, (m, w, h, t) => `Watchlist ${w} · Holdings ${h} · Trades ${t}`],
      [/^返回不是 JSON（(\d+)）$/, (m, code) => `Response is not JSON (${code})`],
      [/^已突破 20 日压力 (.+?)，若回踩不破可视为强势延续；跌回 (.+?) 下方则警惕假突破。$/, (m, a, b) => `Broke 20D resistance at ${a}; a successful retest would signal continued strength, while a fall back below ${b} would warn of a false breakout.`],
      [/^已跌破 20 日支撑 (.+?)，反抽 (.+?) 不过则弱势延续；站回上方才算修复。$/, (m, a, b) => `Fell below 20D support at ${a}; continued weakness is likely unless a rebound reclaims ${b}.`],
      [/^中期结构偏多，上方压力 (.+?)，下方支撑 (.+?)；放量站上压力打开空间。$/, (m, a, b) => `Medium-term structure is bullish. Resistance at ${a}, support at ${b}; a high-volume break above resistance opens more upside.`],
      [/^中期结构偏弱，下方支撑 (.+?)，上方压力 (.+?)；缩量止跌才谈反弹。$/, (m, a, b) => `Medium-term structure is bearish. Support at ${a}, resistance at ${b}; a rebound needs low-volume stabilization first.`],
      [/^区间参考：支撑 (.+?)，压力 (.+?)；突破哪边往哪边走，未突破前按震荡处理。$/, (m, a, b) => `Range reference: support ${a}, resistance ${b}. Follow the breakout direction; otherwise treat it as range-bound.`],
      [/^共 (\d+) 只匹配，只显示前 (\d+) 只，再多输入几个字可缩小范围$/, (m, a, b) => `${a} matches; showing the first ${b}. Type more characters to narrow the list.`],
      [/^(.+?) · 现价 (.+?)（(.+?)）( · 当前持仓 (\d+) 股，成本 (.+))?$/, (m, name, price, pct, _hold, shares, cost) => `${name} · Price ${price} (${pct})${_hold ? ` · Holding ${shares} shares, cost ${cost}` : ''}`],
      [/^(.+?) (买入|卖出) (\d+) 股 @ ([\d.]+)$/, (m, name, side, shares, price) => `${name} ${enValue(side)} ${shares} shares @ ${price}`],
      [/^(.+?) (\d+) 股 @ ([\d.]+)(?:，已实现 (.+))?$/, (m, name, shares, price, realized) => `${name} ${shares} shares @ ${price}${realized ? ` · Realized ${realized}` : ''}`],
      [/^(.+?) 当前持仓为 0$/, (m, name) => `${name} has no current holding`],
      [/^按 (\d+) 股结算$/, (m, n) => `Settled for ${n} shares`],
      [/^最多 (\d+) 只$/, (m, n) => `Up to ${n} stocks`],
      [/^(.+?) 详情$/, (m, name) => `${name} details`],
      [/^行业内流通市值第 (\d+) \/ (\d+)$/, (m, rank, total) => `Rank ${rank} of ${total} by float cap in the industry`],
      [/^分时 · 昨收 (.+?) · (\d+) 点$/, (m, close, n) => `Intraday · Prev close ${close} · ${n} points`],
      [/^（(.+?) 收盘起）$/, (m, d) => `(since ${d} close)`],
      [/^(.+?)涨跌幅加载失败$/, (m, period) => `${enValue(period)} change failed to load`],
      [/^正在加载(.+?)涨跌幅…$/, (m, period) => `Loading ${enValue(period)} change…`],
      [/^(\d+) \/ (\d+) 只$/, (m, a, b) => `${a} / ${b} stocks`],
      [/^(.+?) · (\d+) 根 · (.+?) 起$/, (m, a, n, b) => `${a} · ${n} bars · from ${b}`],
      [/^(.+?) · 按住拖动排序$/, (m, name) => `${name} · Hold and drag to reorder`],
      [/^成交量 (.+?) · 市盈率 (.+)$/, (m, vol, pe) => `Volume ${vol} · P/E ${pe}`],
      [/^移除 (.+)$/, (m, name) => `Remove ${name}`],
      [/^(\d+) 根$/, (m, n) => `${n} bars`],
      [/^(.+?) ~ (.+?) · (\d+) 根$/, (m, a, b, n) => `${a} ~ ${b} · ${n} bars`],
      [/^最新交易日 (.+?) · 行情时间 (.+)$/, (m, d, t) => `Last trading day ${d} · Quote time ${t}`],
      [/^(\d+)日$/, (m, n) => `${n}D`],
      [/^分时（(\d+)日）$/, (m, n) => `Intraday (${n}D)`],
      [/^最多 (\d+) 只，当前 (\d+) 只$/, (m, a, b) => `Up to ${a} stocks; currently ${b}`],
      [/^未识别：(.+)$/, (m, v) => `Unrecognized: ${v}`],
      [/^已在自选：(.+)$/, (m, v) => `Already in watchlist: ${v}`],
      [/^(.+?) · 行情 (.+)$/, (m, name, meta) => `${enValue(name)} · Quotes ${meta}`],
      [/^共 (\d+) 只$/, (m, n) => `${n} stocks`],
      [/^输入股票名称或 6 位代码，在下拉里选一只；也可直接粘贴多个 6 位代码（逗号或空格分隔），最多 (\d+) 只。自选保存在 Host，换窗口也一致。按住卡片上下拖动可调整顺序，拖动时的蓝色插入线就是落点。$/, (m, n) => `Enter a stock name or 6-digit code and pick from the dropdown; you can also paste multiple 6-digit codes separated by commas or spaces (up to ${n}). The watchlist is stored on the Host and shared across windows. Hold and drag cards to reorder; the blue insertion line shows where they will land.`],
    ];

    const EN_PREFIXES = [
      ['预警触发 · ', 'Alert triggered · '],
      ['快照刷新失败：', 'Snapshot refresh failed: '],
      ['快照请求失败：', 'Snapshot request failed: '],
      ['状态保存失败：', 'State save failed: '],
      ['读取文件失败：', 'Failed to read file: '],
    ];

    function translateEn(text) {
      if (Object.prototype.hasOwnProperty.call(EN, text)) return EN[text];
      for (const [re, repl] of EN_PATTERNS) {
        if (re.test(text)) return text.replace(re, repl);
      }
      for (const [prefix, repl] of EN_PREFIXES) {
        if (text.startsWith(prefix)) return repl + translateEn(text.slice(prefix.length));
      }
      return text;
    }

    function T(text) {
      if (typeof text !== 'string') return text;
      if (LANG === 'en') return translateEn(text);
      if (LANG === 'zh-Hant') return toTraditional(text);
      return text;
    }

    /* 所有界面元素都通过 h() 创建：在这里自动翻译字符串子节点和原生提示属性，
       这样新增文案只需要补翻译表，不必在每个组件里重复调用 T()。 */
    function createTranslatingH(React) {
      const propsToTranslate = ['title', 'placeholder', 'aria-label', 'alt'];
      const tr = (value) => {
        if (typeof value === 'string') return T(value);
        if (Array.isArray(value)) return value.map(tr);
        return value;
      };
      return function h(type, props, ...children) {
        let nextProps = props;
        if (props) {
          let changed = false;
          const copy = { ...props };
          for (const key of propsToTranslate) {
            if (typeof copy[key] === 'string') {
              copy[key] = T(copy[key]);
              changed = true;
            }
          }
          if (changed) nextProps = copy;
        }
        return React.createElement(type, nextProps, ...children.map(tr));
      };
    }

    const API = '/plugins/stock-flick';
    const CSS = "\n.sf-app{\n  --bg:#0b0e12; --bg2:#0f1319; --panel:#11161d; --panel2:#141a22;\n  --line:#1e2530; --line2:#2a3140; --txt:#e6eaf0; --dim:#8b95a6; --dim2:#5b6574;\n  --yellow:#ffd400; --up:#ff4d5e; --down:#35d08a; --blue:#3f5bd0;\n  --bar:#262933;\n  --num:\"HelveticaNeue-CondensedBold\",\"Helvetica Neue Condensed\",\"Arial Narrow\",Impact,\"PingFang SC\",sans-serif;\n  --mono:\"SF Mono\",Menlo,Consolas,monospace;\n}\n.sf-app,.sf-app *{box-sizing:border-box}\n.sf-app{height:100%;margin:0;min-height:0}\n.sf-app{background:var(--bg);color:var(--txt);overflow:hidden;display:flex;flex-direction:column;\n  font:13px/1.45 -apple-system,BlinkMacSystemFont,\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",system-ui,sans-serif;\n  -webkit-font-smoothing:antialiased}\n.sf-app button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}\n.sf-app input,.sf-app select{font:inherit;color:inherit}\n.sf-app .hide{display:none!important}\n.sf-app .mono{font-family:var(--mono);font-variant-numeric:tabular-nums}\n.sf-app .up{color:var(--up)} .sf-app .down{color:var(--down)} .sf-app .flat{color:#a8b1bf}\n.sf-app .grow{flex:1}\n.sf-app .dim{color:var(--dim)}\n.sf-app .bad{color:#ff7b86}\n.sf-app h2,.sf-app h3{font-weight:600;margin:0}\n\n/* ---------------- top bar ---------------- */\n.sf-app #top{height:46px;flex:0 0 46px;display:flex;align-items:center;gap:12px;padding:0 12px;\n  background:var(--bg2);border-bottom:1px solid var(--line);z-index:65}\n.sf-app .brand{font-size:13.5px;font-weight:700;letter-spacing:.02em;white-space:nowrap}\n.sf-app .brand .tag{font-size:10px;font-weight:500;color:var(--dim);border:1px solid var(--line2);\n  border-radius:3px;padding:1px 4px;margin-left:6px;vertical-align:1px}\n.sf-app .tabs{display:flex;gap:2px;background:#090c10;border:1px solid var(--line);border-radius:6px;padding:2px}\n.sf-app .tabs button{height:26px;padding:0 12px;border-radius:4px;color:var(--dim);font-size:12.5px;white-space:nowrap}\n.sf-app .tabs button:hover{color:var(--txt)}\n.sf-app .tabs button.on{background:#1c232e;color:#fff}\n.sf-app .tabs .n{font-family:var(--mono);font-size:10.5px;color:var(--dim2);margin-left:2px}\n.sf-app .tabs button.on .n{color:#aeb8c8}\n.sf-app #mapTools{display:flex;align-items:center;gap:8px}\n.sf-app .seg{display:flex;border:1px solid var(--line);border-radius:6px;overflow:hidden;background:#0a0d11}\n.sf-app .seg button{height:26px;padding:0 10px;font-size:11.5px;color:var(--dim);border-right:1px solid var(--line);white-space:nowrap}\n.sf-app .seg button:last-child{border-right:0}\n.sf-app .seg button:hover{color:var(--txt)}\n.sf-app .seg button.on{background:#232b37;color:#fff}\n.sf-app .seg button:disabled{opacity:.32;cursor:not-allowed}\n.sf-app .ind-wrap{position:relative}\n.sf-app .btn{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:6px;\n  border:1px solid var(--line2);background:#1a212b;color:#cfd6e2;font-size:11.5px;white-space:nowrap}\n.sf-app .btn:hover{background:#222b37}\n.sf-app .btn.primary{background:#2f4bd0;border-color:#3f5bd0;color:#fff}\n.sf-app .btn.primary:hover{background:#3a56e0}\n.sf-app .btn.ghost{background:transparent}\n.sf-app .btn.sm{height:22px;padding:0 8px;font-size:11px}\n.sf-app .btn .n{font-family:var(--mono);font-size:10.5px;opacity:.85}\n.sf-app .bell.on{border-color:var(--yellow);color:var(--yellow)}\n.sf-app #top .right{margin-left:auto;display:flex;align-items:center;gap:8px;color:var(--dim);font-size:11px;white-space:nowrap}\n.sf-app #status b{color:#cfd6e2;font-weight:500}\n.sf-app #status .mono{font-size:10.5px}\n\n/* industry dropdown */\n.sf-app .dropdown{position:absolute;top:33px;right:0;width:440px;background:#10151c;border:1px solid var(--line2);\n  border-radius:8px;box-shadow:0 16px 50px rgba(0,0,0,.6);padding:10px;z-index:80}\n.sf-app .drop-head{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--dim);margin-bottom:8px}\n.sf-app .drop-head button{color:#8fa6ff;font-size:10.5px;margin-left:8px}\n.sf-app .drop-head button:hover{color:#b9c6ff}\n.sf-app .drop-search{width:100%;height:26px;margin-bottom:8px}\n.sf-app .drop-list{display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;max-height:58vh;overflow:auto}\n.sf-app .inditem{display:flex;align-items:center;gap:6px;padding:3px 4px;border-radius:4px;font-size:11.5px;cursor:pointer}\n.sf-app .inditem:hover{background:#18202a}\n.sf-app .inditem input{accent-color:var(--yellow);margin:0}\n.sf-app .inditem span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sf-app .inditem .sw1{color:var(--dim2);font-style:normal;font-size:9px;margin-right:4px}\n.sf-app .inditem em{font-family:var(--mono);font-style:normal;font-size:10.5px}\n\n/* ---------------- map view ---------------- */\n.sf-app #mapView{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}\n.sf-app #info{height:28px;flex:0 0 28px;display:flex;align-items:center;gap:8px;padding:0 12px;\n  border-bottom:1px solid var(--line);background:#0c1015;color:var(--dim);font-size:11px;white-space:nowrap;overflow:visible}\n.sf-app #infoText{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}\n.sf-app #infoRight{margin-left:auto;display:flex;align-items:center;gap:12px;min-width:0;flex:0 1 auto;max-width:100%}\n.sf-app #info .i{color:#7f8a9c;font-style:normal}\n.sf-app #info b{color:#cfd6e2;font-weight:500}\n.sf-app #info .up{color:var(--up)} .sf-app #info .down{color:var(--down)}\n.sf-app #info .pd-period{color:var(--yellow)}\n.sf-app #legend{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--dim2);flex:0 0 auto}\n.sf-app #legend .track{width:132px;height:8px;border-radius:2px;border:1px solid #000;overflow:hidden}\n.sf-app .map-search{position:relative;width:320px;flex:0 1 320px;min-width:140px}\n.sf-app .map-search .combo{flex:none;width:100%}\n.sf-app .map-search .combo .input{height:22px;padding:0 8px 0 26px;font-size:11px;border-radius:5px;background:var(--bg2);min-width:0}\n.sf-app .map-search .combo-list{left:0;right:auto;top:calc(100% + 4px);width:360px;max-width:calc(100vw - 32px);z-index:70}\n.sf-app .map-search .combo-item{height:28px}\n.sf-app .map-search-icon{position:absolute;left:7px;top:50%;width:12px;height:12px;transform:translateY(-50%);\n  display:flex;align-items:center;justify-content:center;color:var(--dim2);pointer-events:none;z-index:1}\n.sf-app .map-search-icon svg{display:block;width:12px;height:12px}\n.sf-app #map{flex:1;min-height:0;position:relative;overflow:hidden;background:#080a0d}\n.sf-app #mapHint{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--dim2);\n  font-size:13px;pointer-events:none;text-align:center;padding:20px}\n.sf-app #periodMask{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;\n  background:rgba(8,10,13,.78)}\n.sf-app #periodMask .pm-card{display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px 26px;\n  border:1px solid var(--line2);border-radius:10px;background:var(--panel);color:var(--txt);font-size:13px;\n  box-shadow:0 10px 30px rgba(0,0,0,.45)}\n.sf-app #periodMask .pm-card strong{font-size:14px;font-weight:600}\n.sf-app #periodMask .pm-sub{font-size:11px;color:var(--dim);font-family:var(--mono)}\n.sf-app .sector{position:absolute;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.65)}\n.sf-app .sec-head{height:18px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 6px;\n  background:var(--bar);color:#cfd6e2;font-size:10.5px;font-weight:600;letter-spacing:.02em;white-space:nowrap;overflow:hidden}\n.sf-app .sec-head .nm{overflow:hidden;text-overflow:ellipsis}\n.sf-app .sec-head .pct{font-family:var(--mono);font-size:10px;font-weight:500;flex:0 0 auto}\n.sf-app .sector.hdr-sh .sec-head,.sf-app .sector.ih .sec-head{background:var(--yellow);color:#111}\n.sf-app .sector.hdr-sh .sec-head .pct,.sf-app .sector.ih .sec-head .pct{color:#111}\n.sf-app .sector.ih{outline:2px solid var(--yellow);outline-offset:-2px;z-index:6}\n.sf-app .sector.ih .sec-body,.sf-app .sector.ih .ind-body{background:var(--yellow)}\n.sf-app .sec-body{position:absolute;left:0;right:0;bottom:0;overflow:hidden}\n.sf-app .industry{position:absolute;overflow:hidden}\n.sf-app .ind-head{height:12px;display:flex;align-items:center;justify-content:space-between;gap:4px;padding:0 4px;\n  background:#20242c;color:#b9c2d0;font-size:9px;font-weight:600;letter-spacing:.01em;white-space:nowrap;overflow:hidden}\n.sf-app .ind-head .nm{overflow:hidden;text-overflow:ellipsis}\n.sf-app .ind-head .pct{font-family:var(--mono);font-size:8.5px;font-weight:500;flex:0 0 auto}\n.sf-app .ind-head.narrow .pct{display:none}\n.sf-app .industry.sh,.sf-app .industry.ih{outline:2px solid var(--yellow);outline-offset:-2px;z-index:5}\n.sf-app .industry.sh .ind-head,.sf-app .industry.ih .ind-head{background:var(--yellow);color:#111}\n.sf-app .industry.sh .ind-head .pct,.sf-app .industry.ih .ind-head .pct{color:#111}\n.sf-app .industry.sh .ind-body,.sf-app .industry.ih .ind-body{background:var(--yellow)}\n.sf-app .ind-body{position:absolute;left:0;right:0;bottom:0;overflow:hidden}\n.sf-app .tile{position:absolute;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;align-items:center;\n  justify-content:center;gap:1px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.45);line-height:1}\n.sf-app .tile .tk{font-family:var(--num);font-weight:700;letter-spacing:.01em}\n.sf-app .tile .nm{font-weight:600;opacity:1;max-width:98%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sf-app .tile .sub{display:flex;align-items:baseline;gap:4px;font-family:var(--num);opacity:.9;max-width:96%;overflow:hidden;white-space:nowrap}\n.sf-app .tile .code{opacity:.72;letter-spacing:.02em}\n.sf-app .tile .pct{font-family:var(--num);opacity:.95}\n.sf-app .tile.hot{box-shadow:inset 0 0 0 3px var(--yellow);z-index:5}\n.sf-app .tile.loc{outline:3px solid var(--yellow);outline-offset:-3px;z-index:7;animation:pulse 1.5s ease-out}\n@keyframes pulse{0%{box-shadow:inset 0 0 0 3px var(--yellow),0 0 0 0 rgba(255,212,0,.75)}\n  70%{box-shadow:inset 0 0 0 3px var(--yellow),0 0 22px 8px rgba(255,212,0,.25)}\n  100%{box-shadow:inset 0 0 0 3px var(--yellow),0 0 0 0 rgba(255,212,0,0)}}\n\n/* hover card */\n.sf-app #card{position:fixed;left:0;top:0;width:322px;max-height:calc(100vh - 16px);background:#12161d;border:1px solid var(--line2);\n  border-radius:8px;box-shadow:0 18px 50px rgba(0,0,0,.6);z-index:50;font-size:12px;overflow:auto;will-change:left,top}\n.sf-app #card .head{padding:9px 12px 8px;border-bottom:1px solid #232a35}\n.sf-app #card .sec-line{font-size:10px;color:var(--dim);letter-spacing:.02em;display:flex;gap:6px;align-items:center;\n  white-space:nowrap;overflow:hidden}\n.sf-app #card .sec-line .sep{color:var(--dim2)}\n.sf-app #card .name{font-size:15px;font-weight:600;margin-top:3px}\n.sf-app #card .name .code{font-family:var(--mono);font-weight:400;color:var(--dim);font-size:12px;margin-left:7px;letter-spacing:.02em}\n.sf-app #card .price-row{display:flex;align-items:baseline;gap:8px;margin-top:4px}\n.sf-app #card .price{font-family:var(--mono);font-size:23px;font-weight:700;letter-spacing:-.02em}\n.sf-app #card .chg{font-family:var(--mono);font-size:12.5px}\n.sf-app #card .spark{position:relative;height:56px;padding:6px 12px 4px;border-bottom:1px solid #232a35}\n.sf-app #card .spark svg{display:block;width:100%;height:40px}\n.sf-app #card .spark-note{font-size:9.5px;color:var(--dim2);margin-top:1px;font-family:var(--mono)}\n.sf-app #card .grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#232a35}\n.sf-app #card .cell{background:#12161d;padding:5px 10px}\n.sf-app #card .cell .k{font-size:9.5px;color:var(--dim);letter-spacing:.02em}\n.sf-app #card .cell .v{font-family:var(--mono);font-size:12px;margin-top:1px}\n.sf-app #card .peers{padding:7px 12px 8px;border-top:1px solid #232a35}\n.sf-app #card .peers .pt{font-size:9.5px;color:var(--dim);margin-bottom:4px}\n.sf-app #card .prow{display:flex;align-items:center;gap:6px;padding:2px 0;font-size:11px;cursor:pointer;border-radius:3px}\n.sf-app #card .prow:hover{background:#1a212b}\n.sf-app #card .prow .pn{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sf-app #card .prow .pc{font-family:var(--mono);font-size:9.5px;color:var(--dim2)}\n.sf-app #card .prow .pp{font-family:var(--mono);font-size:10.5px;width:52px;text-align:right}\n.sf-app #card .actions{display:flex;gap:6px;padding:8px 12px;border-top:1px solid #232a35;background:#0f1319}\n.sf-app #card .actions .btn{flex:1;justify-content:center}\n\n/* 点击个股的详情浮卡：盖在云图上，内容复用自选详情 */\n.sf-app .dlayer{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;\n  padding:16px;background:rgba(4,6,10,.62);backdrop-filter:blur(2px);animation:dfade .14s ease}\n.sf-app .dcard{position:relative;width:min(1040px,100%);max-height:100%;display:flex;flex-direction:column;\n  background:#0e1218;border:1px solid var(--line2);border-radius:12px;overflow:hidden;outline:0;\n  box-shadow:0 30px 90px rgba(0,0,0,.7);animation:dpop .16s ease}\n.sf-app .dhead{flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:space-between;gap:12px;\n  padding:0 8px 0 20px;border-bottom:1px solid var(--line);background:var(--bg2)}\n.sf-app .dcrumb{display:flex;align-items:center;gap:7px;min-width:0;overflow:hidden;white-space:nowrap;\n  font-size:11px;color:var(--dim)}\n.sf-app .dcrumb b{font-weight:600;color:#cfd6e2}\n.sf-app .dcrumb .mono{font-size:10.5px}\n.sf-app .dcrumb .sep{color:var(--dim2)}\n.sf-app .dclose{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;\n  border-radius:6px;color:var(--dim);font-size:15px;line-height:1}\n.sf-app .dclose:hover{background:#242c38;color:#fff}\n.sf-app .dclose:focus-visible{outline:2px solid #3f5bd0;outline-offset:1px}\n.sf-app .dbody{flex:1;min-height:0;overflow:auto;padding:18px 22px 26px;scrollbar-width:thin;container-type:inline-size}\n.sf-app .dbody .wd-detail{overflow:visible;padding:0}\n.sf-app .btn.sm.on{border-color:var(--yellow);color:var(--yellow)}\n@container (max-width:760px){\n  .sf-app .dbody .wd-stats{grid-template-columns:repeat(4,minmax(0,1fr))}\n  .sf-app .dbody .wd-grid2{grid-template-columns:1fr}\n}\n@keyframes dfade{from{opacity:0}to{opacity:1}}\n@keyframes dpop{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}\n/* ---------------- list views ---------------- */\n.sf-app .view-list{flex:1;min-height:0;overflow:auto;padding:18px 24px 48px;background:var(--bg)}\n.sf-app .panel{max-width:1280px;margin:0 auto}\n.sf-app .vhead{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}\n.sf-app .vhead h2{font-size:14.5px}\n.sf-app .vhead .hint{font-size:11px;color:var(--dim2)}\n.sf-app .input{height:28px;padding:0 9px;background:#0c1015;border:1px solid var(--line2);border-radius:6px;\n  font-size:12px;color:var(--txt);outline:none;min-width:150px}\n.sf-app .input:focus{border-color:#3f5bd0}\n.sf-app .input::placeholder{color:var(--dim2)}\n.sf-app .filebtn{position:relative;overflow:hidden}\n.sf-app .filebtn input{position:absolute;inset:0;opacity:0;cursor:pointer}\n.sf-app .tbl-wrap{width:100%;overflow:auto;border:1px solid var(--line);border-radius:8px;background:#0d1117}\n.sf-app .tbl{width:100%;border-collapse:separate;border-spacing:0;font-size:12px;min-width:900px}\n.sf-app .tbl th{position:sticky;top:0;z-index:2;background:#11161d;color:var(--dim);font-weight:500;text-align:right;\n  padding:8px 10px;border-bottom:1px solid var(--line);white-space:nowrap;cursor:pointer;user-select:none}\n.sf-app .tbl th:hover{color:var(--txt)}\n.sf-app .tbl th.l{text-align:left}\n.sf-app .tbl th.sorted{color:#fff}\n.sf-app .tbl th .ar{font-size:9px;color:var(--yellow);margin-left:2px}\n.sf-app .tbl td{padding:6px 10px;border-bottom:1px solid #161c25;text-align:right;white-space:nowrap;\n  font-family:var(--mono);font-variant-numeric:tabular-nums}\n.sf-app .tbl td.l{text-align:left;font-family:inherit}\n.sf-app .tbl tbody tr{cursor:pointer}\n.sf-app .tbl tbody tr:hover{background:#121820}\n.sf-app .tbl tbody tr:last-child td{border-bottom:0}\n.sf-app .tbl tbody tr.sel{background:#1a1f28}\n.sf-app .tbl .dim{color:var(--dim)}\n.sf-app .tbl .nmcell{max-width:150px;overflow:hidden;text-overflow:ellipsis}\n.sf-app .tbl input{width:84px;height:24px;background:#0a0d11;border:1px solid var(--line2);border-radius:4px;\n  color:var(--txt);padding:0 6px;text-align:right;font-family:var(--mono);font-size:11.5px;outline:none}\n.sf-app .tbl input:focus{border-color:#3f5bd0}\n.sf-app .tbl .act{width:86px;text-align:right}\n.sf-app .iconbtn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;\n  color:var(--dim);font-size:13px}\n.sf-app .iconbtn:hover{background:#242c38;color:#fff}\n.sf-app .iconbtn.warn:hover{background:#3a1d22;color:#ff7b86}\n.sf-app .empty{padding:46px 20px;text-align:center;color:var(--dim2);font-size:12.5px;line-height:1.9}\n.sf-app .empty.sm{padding:18px 10px;font-size:11.5px}\n.sf-app .summary{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 12px}\n.sf-app .stat{background:#10151c;border:1px solid var(--line);border-radius:8px;padding:8px 14px;min-width:132px}\n.sf-app .stat .k{font-size:10px;color:var(--dim);letter-spacing:.02em}\n.sf-app .stat .v{font-family:var(--mono);font-size:18px;margin-top:2px;letter-spacing:-.01em}\n.sf-app .stat .s{font-family:var(--mono);font-size:10px;color:var(--dim2);margin-top:1px}\n.sf-app .stat.wide{flex:1;min-width:300px;padding:8px 12px}\n.sf-app .subhead{display:flex;align-items:baseline;gap:10px;margin:22px 0 8px}\n.sf-app .subhead h3{font-size:13px}\n.sf-app .subhead .hint{font-size:10.5px;color:var(--dim2)}\n.sf-app .chip{display:inline-block;min-width:26px;padding:1px 5px;border-radius:3px;font-size:10.5px;font-family:var(--mono);text-align:center}\n.sf-app .chip.buy{background:#3a171d;color:#ff8b97}\n.sf-app .chip.sell{background:#0f3225;color:#4ee0a4}\n\n/* ---------------- 自选（dingpan 风格） ---------------- */\n.sf-app .watch-page{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--bg);overflow:hidden}\n.sf-app .hold-page{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--bg);overflow:hidden}\n.sf-app .hold-body{flex:1;min-height:0;overflow:auto;padding:16px 24px 40px}\n.sf-app .hold-body .panel{max-width:1560px;margin:0 auto}\n.sf-app .watch-head{flex:0 0 auto;display:flex;align-items:flex-start;justify-content:space-between;gap:20px;\n  padding:18px 24px 14px;border-bottom:1px solid var(--line);background:var(--bg2)}\n.sf-app .watch-heading{min-width:0}\n.sf-app .watch-eyebrow{display:flex;align-items:center;gap:7px;font-size:10px;letter-spacing:.12em;\n  text-transform:uppercase;color:var(--dim2)}\n.sf-app .watch-eyebrow .dot{width:6px;height:6px;border-radius:50%;background:var(--blue)}\n.sf-app .watch-title{margin:7px 0 0;font-size:22px;line-height:1.2;font-weight:650;letter-spacing:-.02em}\n.sf-app .watch-subtitle{margin:5px 0 0;font-size:11.5px;color:var(--dim)}\n.sf-app .watch-head-side{display:flex;align-items:center;gap:10px;padding-top:8px}\n.sf-app .watch-asof{font-size:10.5px;color:var(--dim2);font-variant-numeric:tabular-nums}\n.sf-app .watch-body{flex:1;min-height:0;width:100%;max-width:1560px;margin:0 auto;display:grid;\n  grid-template-columns:356px minmax(0,1fr);gap:16px;padding:16px 24px 0;overflow:hidden}\n.sf-app .wl-panel{min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;\n  padding-bottom:24px;scrollbar-width:thin}\n.sf-app .wl-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 2px}\n.sf-app .wl-head h2{margin:0;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dim)}\n.sf-app .wl-count{font-size:10.5px;color:var(--dim2);font-variant-numeric:tabular-nums}\n.sf-app .wl-add{display:flex;gap:6px;padding:6px;border:1px solid var(--line2);border-radius:10px;background:var(--panel2)}\n.sf-app .wl-add:focus-within{border-color:#3f5bd0}\n.sf-app .wl-add .combo .input{height:30px;background:transparent;border-color:transparent;padding:0 6px}\n.sf-app .wl-add .combo .input:focus{border-color:transparent}\n.sf-app .wl-add .combo-list{width:344px;max-width:calc(100vw - 32px);z-index:30}\n.sf-app .wl-add-btn{height:30px;padding:0 12px;border-radius:7px;border:1px solid #3f5bd0;background:#2f4bd0;\n  color:#fff;font-size:11.5px;white-space:nowrap}\n.sf-app .wl-add-btn:hover{background:#3a56e0}\n.sf-app .wl-error{font-size:10.5px;color:#ff8b97;padding:0 2px;line-height:1.6}\n.sf-app .wl-hint{margin:0;padding:0 2px;font-size:10.5px;line-height:1.7;color:var(--dim2)}\n.sf-app .wl-imports{display:flex;gap:16px;padding:0 2px}\n.sf-app .wl-link{color:#8fa6ff;font-size:10.5px;cursor:pointer;background:none;border:0;padding:0}\n.sf-app .wl-link:hover{color:#b9c6ff}\n.sf-app .wl-list{display:flex;flex-direction:column;gap:8px;min-height:0}\n.sf-app .wl-card{position:relative;border:1px solid var(--line);border-radius:10px;background:var(--panel);\n  transition:border-color .15s,background .15s;user-select:none;-webkit-user-select:none}\n.sf-app .wl-card:hover{border-color:#3a4252}\n.sf-app .wl-card.on{border-color:#cfd6e2;background:#151b24;box-shadow:0 0 0 1px rgba(207,214,226,.08)}\n.sf-app .wl-card-main{display:block;width:100%;padding:11px 12px 10px;text-align:left;border-radius:10px;cursor:pointer}\n.sf-app .wl-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-right:14px}\n.sf-app .wl-card-name{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sf-app .wl-card-chg{font-family:var(--mono);font-size:11px;font-weight:600;white-space:nowrap}\n.sf-app .wl-card-sub{margin-top:2px;font-size:9.5px;color:var(--dim2);letter-spacing:.02em;\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sf-app .wl-card-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:8px}\n.sf-app .wl-card-price{font-family:var(--mono);font-size:17px;font-weight:650;letter-spacing:-.01em}\n.sf-app .wl-card-meta{font-size:9.5px;color:var(--dim2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sf-app .wl-spark{display:block;width:100%;height:30px;margin-top:6px;overflow:visible}\n.sf-app .wl-spark-empty{height:30px;margin-top:6px;border-radius:4px;\n  background:linear-gradient(90deg,#141a22,#1c232e,#141a22);background-size:200% 100%;animation:wlshim 1.5s infinite linear}\n@keyframes wlshim{to{background-position:-200% 0}}\n.sf-app .wl-del{position:absolute;top:6px;right:6px;width:18px;height:18px;border-radius:4px;color:var(--dim2);\n  font-size:13px;line-height:1;opacity:0;transition:.15s}\n.sf-app .wl-card:hover .wl-del{opacity:1}\n.sf-app .wl-del:hover{background:#3a1d22;color:#ff7b86}\n/* 拖拽排序：和 DSH 侧栏会话栏同款——悬停卡片上半/下半，在它的上方/下方画\n   一条左侧带小箭头的蓝色插入线（不占位、不改布局）。.wl-list 的 gap 是 8px，\n   after/before 的线都往缝里挪 4px，落在两张卡正中：同一个落位无论用上一张\n   after 还是下一张 before 表示，都是同一条线，不会左右跳。 */\n.sf-app .wl-card.wl-drop-before::before,\n.sf-app .wl-card.wl-drop-after::after{content:'';position:absolute;z-index:2;left:-8px;right:4px;height:12px;pointer-events:none;\n  background:linear-gradient(#7aa7ff 0 0) 4px 5px/calc(100% - 4px) 2px no-repeat}\n.sf-app .wl-card.wl-drop-before::after,\n.sf-app .wl-card.wl-drop-after::before{content:'';position:absolute;z-index:3;left:-6px;width:7px;height:7px;\n  border-top:2px solid #7aa7ff;border-right:2px solid #7aa7ff;transform:rotate(45deg);pointer-events:none}\n.sf-app .wl-card.wl-drop-before::before{top:-11px}\n.sf-app .wl-card.wl-drop-after::after{bottom:-11px}\n.sf-app .wl-card.wl-drop-before::after{top:-9px}\n.sf-app .wl-card.wl-drop-after::before{bottom:-9px}\n/* 原生 setDragImage 用的屏幕外卡片副本（把 .sf-app 变量和选择器一起带上） */\n.sf-app.wl-drag-preview{position:fixed;top:0;z-index:13000;pointer-events:none;overflow:hidden}\n.sf-app.wl-drag-preview>.wl-card{width:100%;height:100%;margin:0;box-sizing:border-box}\n.sf-app.wl-drag-preview .wl-del{opacity:0}\n.sf-app .wl-empty{padding:26px 12px;text-align:center;color:var(--dim2);font-size:11px;line-height:1.9}\n.sf-app .wl-empty strong{display:block;color:#cfd6e2;font-size:12px;font-weight:600;margin-bottom:4px}\n\n.sf-app .wd-detail{min-width:0;min-height:0;overflow:auto;display:block;padding:2px 2px 30px;scrollbar-width:thin}\n.sf-app .wd-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;flex-wrap:wrap}\n.sf-app .wd-name-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.sf-app .wd-title{margin:0;font-size:20px;line-height:1.2;font-weight:650;letter-spacing:-.02em}\n.sf-app .wd-code{display:inline-flex;align-items:center;min-height:20px;padding:0 7px;border:1px solid var(--line2);\n  border-radius:5px;font-family:var(--mono);font-size:10px;color:var(--dim);letter-spacing:.04em}\n.sf-app .wd-trend{padding:2px 7px;border-radius:5px;border:1px solid var(--line2);font-size:10px;font-weight:600;color:var(--dim)}\n.sf-app .wd-trend.up{color:var(--up);border-color:#4a2a30;background:#201216}\n.sf-app .wd-trend.down{color:var(--down);border-color:#1d3a2d;background:#0f1e17}\n.sf-app .wd-price-row{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:12px}\n.sf-app .wd-price{font-family:var(--mono);font-size:34px;line-height:1;font-weight:650;letter-spacing:-.03em}\n.sf-app .wd-change{font-family:var(--mono);font-size:13px;font-weight:600}\n.sf-app .wd-asof{margin-top:8px;font-size:10px;color:var(--dim2)}\n.sf-app .wd-side-stats{display:flex;gap:8px;flex-wrap:wrap}\n.sf-app .wd-side{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:7px 11px;min-width:88px}\n.sf-app .wd-side span{display:block;font-size:9px;color:var(--dim2)}\n.sf-app .wd-side strong{display:block;margin-top:2px;font-family:var(--mono);font-size:13px;font-weight:600}\n.sf-app .wd-stats{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:1px;background:var(--line);\n  border:1px solid var(--line);border-radius:9px;overflow:hidden;margin-top:14px}\n.sf-app .wd-stat{background:var(--panel);padding:7px 9px;min-width:0}\n.sf-app .wd-stat span{display:block;font-size:9px;color:var(--dim2);white-space:nowrap}\n.sf-app .wd-stat strong{display:block;margin-top:2px;font-family:var(--mono);font-size:11.5px;font-weight:500;\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sf-app .wd-meta{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px;font-size:10px;color:var(--dim2)}\n.sf-app .wd-meta b{color:var(--dim);font-weight:400}\n.sf-app .wd-chart-card{margin-top:14px;border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:10px 12px 8px}\n.sf-app .wd-chart-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:0 2px 6px}\n.sf-app .wd-chart-title{font-size:11px;font-weight:600;color:var(--dim)}\n.sf-app .wd-chart-title.up{color:var(--up)}\n.sf-app .wd-chart-title.down{color:var(--down)}\n.sf-app .wd-legend{display:flex;gap:10px;flex-wrap:wrap;font-size:9.5px;color:var(--dim2)}\n.sf-app .wd-legend i{display:inline-block;width:7px;height:7px;border-radius:1px;margin-right:3px}\n.sf-app .wd-periods{display:flex;gap:2px;background:#090c10;border:1px solid var(--line);border-radius:6px;padding:2px}\n.sf-app .wd-periods button{height:22px;padding:0 9px;border-radius:4px;font-size:10.5px;color:var(--dim)}\n.sf-app .wd-periods button:hover{color:#fff}\n.sf-app .wd-periods button.on{background:#232b37;color:#fff}\n.sf-app .wd-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 2px 4px}\n.sf-app .wd-nav{display:flex;align-items:center;gap:4px;font-size:10px;color:var(--dim2);min-width:0}\n.sf-app .wd-nav .range{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}\n.sf-app .wd-nav button,.sf-app .wd-zoom button{width:22px;height:22px;border:1px solid var(--line2);border-radius:5px;\n  color:var(--dim);font-size:12px;line-height:1}\n.sf-app .wd-nav button:hover,.sf-app .wd-zoom button:hover{background:#222b37;color:#fff}\n.sf-app .wd-nav button:disabled{opacity:.3;cursor:not-allowed}\n.sf-app .wd-zoom{display:flex;gap:4px}\n.sf-app .wd-chart-wrap{position:relative;height:360px;background:#0b0f14;border-radius:6px;overflow:hidden}\n.sf-app .wd-chart-wrap canvas{display:block;width:100%;height:100%;cursor:crosshair}\n.sf-app .wd-chart-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:0 2px 6px}\n.sf-app .wd-minute-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:12px;min-width:0}\n.sf-app .wd-minute-head .mh-time{font-family:var(--mono);font-size:10.5px;color:var(--dim2)}\n.sf-app .wd-minute-head .mh-price{font-family:var(--mono);font-size:14px;font-weight:650}\n.sf-app .wd-minute-head .mh-pct{font-family:var(--mono);font-size:11px}\n.sf-app .wd-minute-head .mh-avg{font-size:10.5px;color:var(--dim)}\n.sf-app .wd-minute-head .mh-avg b{color:#e8c34a;font-family:var(--mono);font-weight:500}\n.sf-app .wd-source{margin-left:auto;font-size:9.5px;color:var(--dim2);letter-spacing:.03em;white-space:nowrap}\n.sf-app .wd-minute-legend{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:0 2px 6px;font-size:10px;color:var(--dim2)}\n.sf-app .wd-minute-legend i{display:inline-block;width:14px;height:2px;border-radius:1px;margin-right:4px;vertical-align:2px}\n.sf-app .wd-minute-legend .ml-avg i{background:#e8c34a}\n.sf-app .wd-minute-legend .ml-price b,.sf-app .wd-minute-legend .ml-avg b{font-family:var(--mono);font-weight:500}\n.sf-app .wd-minute-legend .ml-avg b{color:#e8c34a}\n.sf-app .wd-minute-legend .ml-time{margin-left:auto;font-family:var(--mono)}\n\n.sf-app .wd-grid2{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:12px;margin-top:12px}\n.sf-app .wd-box{border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:13px;min-width:0}\n.sf-app .wd-box-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px}\n.sf-app .wd-box-title{margin:0;font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--dim2)}\n.sf-app .wd-summary{margin:0;font-size:11.5px;line-height:1.75;color:#cdd5e2}\n.sf-app .wd-score-row{display:flex;align-items:baseline;gap:8px;margin-top:8px}\n.sf-app .wd-score{font-family:var(--mono);font-size:24px;font-weight:650;letter-spacing:-.02em}\n.sf-app .wd-score small{font-size:9px;margin-left:2px;color:var(--dim2)}\n.sf-app .wd-bias{font-size:10.5px;font-weight:600}\n.sf-app .wd-meter{position:relative;height:6px;border-radius:3px;margin-top:10px;\n  background:linear-gradient(90deg,var(--down),#424355 50%,var(--up));opacity:.85}\n.sf-app .wd-meter i{position:absolute;top:50%;width:11px;height:11px;border-radius:50%;background:#0b0e12;\n  border:2px solid var(--txt);transform:translate(-50%,-50%);box-shadow:0 0 0 2px #0b0e12}\n.sf-app .wd-meter-labels{display:flex;justify-content:space-between;margin-top:5px;font-size:9px;color:var(--dim2)}\n.sf-app .wd-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line);\n  border:1px solid var(--line);border-radius:8px;overflow:hidden;margin-top:10px}\n.sf-app .wd-metric{background:var(--panel);padding:6px 8px;min-width:0}\n.sf-app .wd-metric span{display:block;font-size:9px;color:var(--dim2)}\n.sf-app .wd-metric strong{display:block;margin-top:1px;font-family:var(--mono);font-size:11px;font-weight:500}\n.sf-app .wd-signals{display:flex;flex-wrap:wrap;gap:5px}\n.sf-app .wd-signal{padding:2px 7px;border:1px solid var(--line2);border-radius:5px;font-size:10px;color:var(--dim)}\n.sf-app .wd-signal.up{color:var(--up);border-color:#4a2a30;background:#201216}\n.sf-app .wd-signal.down{color:var(--down);border-color:#1d3a2d;background:#0f1e17}\n.sf-app .wd-levels{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}\n.sf-app .wd-level{border:1px solid var(--line);border-radius:8px;background:#10151c;padding:7px 9px}\n.sf-app .wd-level span{display:block;font-size:9px;color:var(--dim2)}\n.sf-app .wd-level strong{display:block;margin-top:1px;font-family:var(--mono);font-size:13px;font-weight:600}\n.sf-app .wd-scenario{margin-top:10px;font-size:10.5px;line-height:1.7;color:var(--dim)}\n.sf-app .wd-risk{margin-top:8px;font-size:9.5px;line-height:1.6;color:var(--dim2)}\n.sf-app .wd-empty{min-height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  color:var(--dim2);text-align:center;gap:6px;font-size:11.5px;line-height:1.8}\n.sf-app .wd-empty strong{color:#cfd6e2;font-size:13px;font-weight:600}\n.sf-app .wd-loading{min-height:420px;display:flex;align-items:center;justify-content:center;color:var(--dim2);font-size:12px}\n.sf-app .wd-locate{font-size:10px;color:#8fa6ff;margin-top:6px}\n.sf-app .wd-locate:hover{color:#b9c6ff}\n@media (max-width:1080px){\n  .sf-app .watch-page{overflow:auto}\n  .sf-app .watch-body{display:flex;flex-direction:column;overflow:visible;height:auto;padding-bottom:24px}\n  .sf-app .wl-panel{overflow:visible}\n  .sf-app .wd-detail{overflow:visible}\n  .sf-app .wd-stats{grid-template-columns:repeat(4,minmax(0,1fr))}\n  .sf-app .wd-grid2{grid-template-columns:1fr}\n  .sf-app .watch-head{flex-wrap:wrap}\n}\n\n/* ---------------- modals ---------------- */\n.sf-app .modal{position:fixed;inset:0;background:rgba(4,6,10,.62);backdrop-filter:blur(2px);\n  display:flex;align-items:center;justify-content:center;z-index:70}\n.sf-app .kpanel{width:min(1060px,94vw);height:min(690px,89vh);background:#0e1218;border:1px solid var(--line2);\n  border-radius:10px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.7)}\n.sf-app .khead{height:48px;flex:0 0 48px;display:flex;align-items:center;gap:12px;padding:0 14px;border-bottom:1px solid var(--line)}\n.sf-app .khead .ktitle{font-size:14px;font-weight:600}\n.sf-app .khead .ktitle .mono{color:var(--dim);font-weight:400;font-size:11.5px;margin-left:7px}\n.sf-app .khead .kmeta{font-family:var(--mono);font-size:11.5px;color:var(--dim)}\n.sf-app .khead .grow{flex:1}\n.sf-app .kbody{flex:1;min-height:0;position:relative;background:#0b0f14}\n.sf-app #kcv{display:block;cursor:crosshair}\n.sf-app .kfoot{height:28px;flex:0 0 28px;display:flex;align-items:center;padding:0 14px;\n  border-top:1px solid var(--line);color:var(--dim2);font-size:10.5px}\n.sf-app .ktip{position:absolute;z-index:3;background:rgba(16,21,28,.96);border:1px solid var(--line2);\n  border-radius:6px;padding:7px 9px;font-size:10.5px;font-family:var(--mono);pointer-events:none;\n  box-shadow:0 8px 24px rgba(0,0,0,.5);min-width:172px}\n.sf-app .ktip .d{color:var(--dim);margin-bottom:4px}\n.sf-app .ktip .row{display:flex;justify-content:space-between;gap:14px;line-height:1.6}\n.sf-app .ktip .row span:first-child{color:var(--dim2)}\n.sf-app .tpanel{width:380px;background:#10151c;border:1px solid var(--line2);border-radius:10px;\n  box-shadow:0 30px 90px rgba(0,0,0,.7)}\n.sf-app .tpanel .thead{height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid var(--line)}\n.sf-app .tpanel form{padding:14px;display:flex;flex-direction:column;gap:10px}\n.sf-app .tpanel label,.sf-app .tpanel .frow{display:flex;align-items:center;gap:10px;font-size:11.5px;color:var(--dim)}\n.sf-app .tpanel label .input{flex:1}\n\n/* 记一笔里的股票下拉（输入名称或代码） */\n.sf-app .combo{position:relative;flex:1;min-width:0}\n.sf-app .combo .input{width:100%}\n.sf-app .combo-list{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:20;margin:0;padding:4px;list-style:none;\n  background:#10151c;border:1px solid var(--line2);border-radius:8px;box-shadow:0 16px 50px rgba(0,0,0,.6)}\n.sf-app .combo-item{display:flex;align-items:center;gap:8px;height:30px;padding:0 8px;border-radius:5px;cursor:pointer;\n  font-size:12px;color:var(--txt)}\n.sf-app .combo-item.on{background:#1b2431}\n.sf-app .combo-item .ci-name{flex:0 0 auto;font-weight:600;white-space:nowrap}\n.sf-app .combo-item mark{background:none;color:var(--yellow)}\n.sf-app .combo-item .ci-code{flex:0 0 auto;font-family:var(--mono);font-size:10.5px;color:var(--dim)}\n.sf-app .combo-item .ci-tag{flex:0 0 auto;font-size:9px;line-height:14px;padding:0 4px;border:1px solid var(--line2);\n  border-radius:3px;color:var(--dim)}\n.sf-app .combo-item .ci-ind{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n  font-size:10px;color:var(--dim2)}\n.sf-app .combo-item .ci-pct{flex:0 0 auto;min-width:50px;text-align:right;font-family:var(--mono);font-size:10.5px}\n.sf-app .combo-empty,.sf-app .combo-more{padding:7px 8px;font-size:10.5px;line-height:1.5;color:var(--dim2)}\n.sf-app .combo-more{border-top:1px solid var(--line);margin-top:2px}\n.sf-app .tpanel .tfoot{display:flex;gap:8px;justify-content:flex-end;margin-top:4px}\n.sf-app .tpanel .hint{font-size:10.5px;color:var(--dim2);line-height:1.6}\n\n/* ---------------- alert drawer ---------------- */\n.sf-app .drawer{position:fixed;top:46px;right:0;bottom:0;width:392px;background:#0f1319;border-left:1px solid var(--line2);\n  z-index:60;display:flex;flex-direction:column;transform:translateX(102%);transition:transform .18s ease;\n  box-shadow:-20px 0 60px rgba(0,0,0,.45)}\n.sf-app .drawer.open{transform:none}\n.sf-app .drawer-head{height:46px;flex:0 0 46px;display:flex;align-items:center;justify-content:space-between;\n  padding:0 14px;border-bottom:1px solid var(--line)}\n.sf-app .drawer-head h3{font-size:13px}\n.sf-app .drawer-body{flex:1;min-height:0;overflow:auto;padding:12px 14px 40px}\n.sf-app .alert-form{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}\n.sf-app .alert-form .input{width:100%;min-width:0}\n.sf-app .alert-form .full{grid-column:1/-1}\n.sf-app .alert-form select{height:28px;background:#0c1015;border:1px solid var(--line2);border-radius:6px;padding:0 6px;color:var(--txt);font-size:12px}\n.sf-app .alert-row{display:flex;align-items:center;gap:8px;padding:8px 6px;border-bottom:1px solid #171d26}\n.sf-app .alert-row.off{opacity:.5}\n.sf-app .alert-row .ar-main{flex:1;min-width:0;font-size:11.5px}\n.sf-app .alert-row .ar-main b{font-weight:600}\n.sf-app .alert-row .ar-main .mono{color:var(--dim2);font-size:10px;margin-left:4px}\n.sf-app .alert-row .ar-cond{display:block;color:var(--dim);font-size:10.5px;margin-top:1px}\n.sf-app .alert-row .ar-act{display:flex;align-items:center;gap:4px}\n.sf-app .switch{position:relative;display:inline-block;width:28px;height:16px}\n.sf-app .switch input{opacity:0;width:0;height:0}\n.sf-app .switch span{position:absolute;inset:0;background:#2a3140;border-radius:8px;transition:.15s;cursor:pointer}\n.sf-app .switch span::after{content:\"\";position:absolute;width:12px;height:12px;left:2px;top:2px;background:#8b95a6;border-radius:50%;transition:.15s}\n.sf-app .switch input:checked+span{background:#4b5fd6}\n.sf-app .switch input:checked+span::after{transform:translateX(12px);background:#fff}\n.sf-app .log-row{display:flex;align-items:center;gap:8px;padding:5px 2px;border-bottom:1px solid #171d26;font-size:10.5px;color:var(--dim)}\n.sf-app .log-row b{color:#cfd6e2;font-weight:500;max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sf-app .log-row .cond{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n\n/* ---------------- toast / error ---------------- */\n.sf-app #toasts{position:fixed;right:14px;bottom:14px;z-index:90;display:flex;flex-direction:column;gap:8px;align-items:flex-end}\n.sf-app .toast{width:300px;background:#151b24;border:1px solid var(--line2);border-left:3px solid var(--yellow);\n  border-radius:6px;padding:9px 11px;box-shadow:0 12px 40px rgba(0,0,0,.55);animation:tin .16s ease;\n  transition:opacity .3s,transform .3s}\n.sf-app .toast b{font-size:12px;font-weight:600}\n.sf-app .toast div{font-size:11px;color:var(--dim);margin-top:2px;line-height:1.5}\n.sf-app .toast.out{opacity:0;transform:translateY(6px)}\n@keyframes tin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\n.sf-app #errbar{position:fixed;left:12px;bottom:12px;z-index:95;max-width:60vw;background:#3a171d;color:#ffb3bb;\n  border:1px solid #6b2a33;border-radius:6px;padding:8px 12px;font-family:var(--mono);font-size:11px;white-space:pre-wrap}\n\n@media (max-width:1180px){\n  .sf-app #status{display:none}\n  .sf-app .brand .tag{display:none}\n  .sf-app .map-search{width:260px;flex-basis:260px}\n}\n@media (max-width:980px){\n  .sf-app #mapTools .seg:last-of-type{display:none}\n  .sf-app #infoText{overflow:hidden;text-overflow:ellipsis}\n  .sf-app .map-search{width:220px;flex-basis:220px}\n}\n\n/* ---------- P2 shell (React) ---------- */\n.sf-app .sf-view{flex:1;min-height:0;display:flex;flex-direction:column}\n.sf-app .sf-view.hide{display:none!important}\n.sf-app #watchView,.sf-app #holdView{flex:1;min-height:0}\n.sf-app .sf-app-status{color:var(--dim2)}\n\n/* ---------------- 设置菜单 ---------------- */\n.sf-app .settings-title{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;\n  color:var(--dim2);margin:0 2px 6px}\n.sf-app .settings-menu .seg{width:100%}\n.sf-app .settings-menu .seg button{flex:1;padding:0 6px;text-align:center;justify-content:center}\n\n/* ---------------- 浅色主题 ---------------- */\n.sf-app[data-theme=\"light\"]{\n  --bg:#f3f6fb; --bg2:#ffffff; --panel:#ffffff; --panel2:#f1f5fb;\n  --line:#dde5f0; --line2:#c6d0de; --txt:#1a2433; --dim:#5e6b7f; --dim2:#8b96a8;\n  --yellow:#b98500; --up:#d9364b; --down:#0d9465; --blue:#3657d6;\n  --bar:#e8eef7;\n}\n.sf-app[data-theme=\"light\"] .tabs{background:#eef3fa}\n.sf-app[data-theme=\"light\"] .tabs button.on{background:#dfe8f6;color:#1a2433}\n.sf-app[data-theme=\"light\"] .tabs button.on .n{color:#5e6b7f}\n.sf-app[data-theme=\"light\"] .seg{background:#eef3fa}\n.sf-app[data-theme=\"light\"] .seg button.on{background:#dfe8f6;color:#1a2433}\n.sf-app[data-theme=\"light\"] .btn{background:#eef2f8;color:#263247}\n.sf-app[data-theme=\"light\"] .btn:hover{background:#e4ebf5}\n.sf-app[data-theme=\"light\"] .btn.primary{background:#2f4bd0;border-color:#3f5bd0;color:#fff}\n.sf-app[data-theme=\"light\"] .btn.primary:hover{background:#3a56e0}\n.sf-app[data-theme=\"light\"] .btn.ghost{background:transparent}\n.sf-app[data-theme=\"light\"] #status b{color:#263247}\n.sf-app[data-theme=\"light\"] .dropdown{background:#ffffff;box-shadow:0 16px 40px rgba(25,45,80,.16)}\n.sf-app[data-theme=\"light\"] .drop-head button{color:#3157d6}\n.sf-app[data-theme=\"light\"] .drop-head button:hover{color:#2446b8}\n.sf-app[data-theme=\"light\"] .inditem:hover{background:#eef3fa}\n.sf-app[data-theme=\"light\"] #info{background:#ffffff}\n.sf-app[data-theme=\"light\"] #info .i{color:#6b7a90}\n.sf-app[data-theme=\"light\"] #info b{color:#263247}\n.sf-app[data-theme=\"light\"] #map{background:#e9eff7}\n.sf-app[data-theme=\"light\"] #periodMask{background:rgba(240,244,250,.82)}\n.sf-app[data-theme=\"light\"] #periodMask .pm-card{box-shadow:0 10px 30px rgba(30,50,80,.16)}\n.sf-app[data-theme=\"light\"] .sec-head{color:#263247}\n.sf-app[data-theme=\"light\"] .ind-head{background:#eef2f8;color:#4b586b}\n.sf-app[data-theme=\"light\"] #card{background:#ffffff;box-shadow:0 18px 48px rgba(25,45,80,.2)}\n.sf-app[data-theme=\"light\"] #card .head,\n.sf-app[data-theme=\"light\"] #card .spark,\n.sf-app[data-theme=\"light\"] #card .peers,\n.sf-app[data-theme=\"light\"] #card .actions{border-color:var(--line)}\n.sf-app[data-theme=\"light\"] #card .grid{background:var(--line)}\n.sf-app[data-theme=\"light\"] #card .cell{background:#ffffff}\n.sf-app[data-theme=\"light\"] #card .prow:hover{background:#f2f6fc}\n.sf-app[data-theme=\"light\"] #card .actions{background:#f7f9fd}\n.sf-app[data-theme=\"light\"] .dlayer,\n.sf-app[data-theme=\"light\"] .modal{background:rgba(15,23,42,.38)}\n.sf-app[data-theme=\"light\"] .dcard{background:#ffffff;box-shadow:0 30px 80px rgba(25,45,80,.28)}\n.sf-app[data-theme=\"light\"] .dcrumb b{color:#263247}\n.sf-app[data-theme=\"light\"] .dclose:hover{background:#eef2f8;color:#1a2433}\n.sf-app[data-theme=\"light\"] .input{background:#ffffff}\n.sf-app[data-theme=\"light\"] .tbl-wrap{background:#ffffff}\n.sf-app[data-theme=\"light\"] .tbl th{background:#f1f5fb}\n.sf-app[data-theme=\"light\"] .tbl th.sorted{color:#1a2433}\n.sf-app[data-theme=\"light\"] .tbl td{border-bottom-color:var(--line)}\n.sf-app[data-theme=\"light\"] .tbl tbody tr:hover{background:#f3f7fc}\n.sf-app[data-theme=\"light\"] .tbl tbody tr.sel{background:#e8eef9}\n.sf-app[data-theme=\"light\"] .tbl input{background:#ffffff}\n.sf-app[data-theme=\"light\"] .iconbtn:hover{background:#eef2f8;color:#1a2433}\n.sf-app[data-theme=\"light\"] .stat{background:#ffffff}\n.sf-app[data-theme=\"light\"] .chip.buy{background:#fdecef;color:#c53030}\n.sf-app[data-theme=\"light\"] .chip.sell{background:#e8f7ef;color:#0f7a52}\n.sf-app[data-theme=\"light\"] .wl-error{color:#c53030}\n.sf-app[data-theme=\"light\"] .wl-link{color:#3157d6}\n.sf-app[data-theme=\"light\"] .wl-link:hover{color:#2446b8}\n.sf-app[data-theme=\"light\"] .wl-card:hover{border-color:#c4cedd}\n.sf-app[data-theme=\"light\"] .wl-card.on{border-color:#7d8ca3;background:#f7faff;box-shadow:0 0 0 1px rgba(61,84,122,.12)}\n.sf-app[data-theme=\"light\"] .wl-spark-empty{background:linear-gradient(90deg,#eef2f8,#e1e8f3,#eef2f8)}\n.sf-app[data-theme=\"light\"] .wl-del:hover{background:#fdecef;color:#c53030}\n.sf-app[data-theme=\"light\"] .wl-empty strong{color:#263247}\n.sf-app[data-theme=\"light\"] .wd-trend.up{color:var(--up);border-color:#f0b8c0;background:#fff0f2}\n.sf-app[data-theme=\"light\"] .wd-trend.down{color:var(--down);border-color:#b6e4d1;background:#eaf9f1}\n.sf-app[data-theme=\"light\"] .wd-summary{color:#334155}\n.sf-app[data-theme=\"light\"] .wd-meter{background:linear-gradient(90deg,var(--down),#cbd5e1 50%,var(--up))}\n.sf-app[data-theme=\"light\"] .wd-meter i{background:var(--bg);box-shadow:0 0 0 2px var(--bg)}\n.sf-app[data-theme=\"light\"] .wd-signal.up{color:var(--up);border-color:#f0b8c0;background:#fff0f2}\n.sf-app[data-theme=\"light\"] .wd-signal.down{color:var(--down);border-color:#b6e4d1;background:#eaf9f1}\n.sf-app[data-theme=\"light\"] .wd-level{background:#f7f9fd}\n.sf-app[data-theme=\"light\"] .wd-empty strong{color:#263247}\n.sf-app[data-theme=\"light\"] .wd-locate{color:#3157d6}\n.sf-app[data-theme=\"light\"] .wd-locate:hover{color:#2446b8}\n.sf-app[data-theme=\"light\"] .wd-periods{background:#eef3fa}\n.sf-app[data-theme=\"light\"] .wd-periods button:hover{color:#1a2433}\n.sf-app[data-theme=\"light\"] .wd-periods button.on{background:#dfe8f6;color:#1a2433}\n.sf-app[data-theme=\"light\"] .wd-nav button:hover,\n.sf-app[data-theme=\"light\"] .wd-zoom button:hover{background:#eef2f8;color:#1a2433}\n.sf-app[data-theme=\"light\"] .kpanel{background:#ffffff;box-shadow:0 30px 80px rgba(25,45,80,.28)}\n.sf-app[data-theme=\"light\"] .tpanel{background:#ffffff;box-shadow:0 30px 80px rgba(25,45,80,.28)}\n.sf-app[data-theme=\"light\"] .combo-list{background:#ffffff;box-shadow:0 16px 40px rgba(25,45,80,.18)}\n.sf-app[data-theme=\"light\"] .combo-item.on{background:#eaf1fb}\n.sf-app[data-theme=\"light\"] .drawer{background:#ffffff;box-shadow:-20px 0 50px rgba(25,45,80,.16)}\n.sf-app[data-theme=\"light\"] .alert-form select{background:#ffffff}\n.sf-app[data-theme=\"light\"] .alert-row,\n.sf-app[data-theme=\"light\"] .log-row{border-bottom-color:var(--line)}\n.sf-app[data-theme=\"light\"] .log-row b{color:#263247}\n.sf-app[data-theme=\"light\"] .switch span{background:#cbd5e1}\n.sf-app[data-theme=\"light\"] .switch span::after{background:#ffffff}\n.sf-app[data-theme=\"light\"] .toast{background:#ffffff;box-shadow:0 12px 34px rgba(25,45,80,.18)}\n.sf-app[data-theme=\"light\"] #errbar{background:#fdecef;color:#a61b31;border-color:#f0b8c0}\n";

    /* ------------------------------------------------------------ 工具 */

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const num = (v) => {
      const n = typeof v === 'number' ? v : parseFloat(v);
      return Number.isFinite(n) ? n : null;
    };
    const finiteVal = (v) => typeof v === 'number' && Number.isFinite(v);

    const fmtPrice = (v) => (v == null ? '—' : Number(v).toFixed(3));
    const fmtPct = (v) => (v == null ? '—' : (v > 0 ? '+' : '') + Number(v).toFixed(2) + '%');
    const fmtMoney = (v) => {
      if (v == null) return '—';
      const a = Math.abs(v);
      if (isEnglish()) {
        if (a >= 1e12) return (v / 1e12).toFixed(2) + 'T';
        if (a >= 1e9) return (v / 1e9).toFixed(2) + 'B';
        if (a >= 1e6) return (v / 1e6).toFixed(1) + 'M';
        if (a >= 1e3) return (v / 1e3).toFixed(1) + 'K';
        return v.toFixed(0);
      }
      if (a >= 1e12) return (v / 1e12).toFixed(2) + '万亿';
      if (a >= 1e8) return (v / 1e8).toFixed(2) + '亿';
      if (a >= 1e4) return (v / 1e4).toFixed(1) + '万';
      return v.toFixed(0);
    };
    const fmtSigned = (v, digits = 2) => (v == null ? '—' : (v > 0 ? '+' : '') + Number(v).toFixed(digits));
    const signCls = (v) => (v > 0.0001 ? 'up' : v < -0.0001 ? 'down' : 'flat');
    const fmtTs = (t) => {
      const d = new Date(t);
      const p = (n) => String(n).padStart(2, '0');
      return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    };
    const fmtVolHands = (v) => {
      if (v == null) return '—';
      const a = Math.abs(v);
      if (isEnglish()) {
        if (a >= 1e8) return (v / 1e8).toFixed(2) + 'M lots';
        if (a >= 1e4) return (v / 1e4).toFixed(2) + 'K lots';
        return Math.round(v) + ' lots';
      }
      if (a >= 1e8) return (v / 1e8).toFixed(2) + '亿手';
      if (a >= 1e4) return (v / 1e4).toFixed(2) + '万手';
      return Math.round(v) + '手';
    };
    const fmtQuoteTs = (ts) => {
      if (!ts) return '—';
      const s = String(ts);
      if (/^\d{14}$/.test(s)) return `${s.slice(8, 10)}:${s.slice(10, 12)}:${s.slice(12, 14)}`;
      if (/^\d{2}:\d{2}:\d{2}$/.test(s)) return s;
      return s;
    };
    const codeMarket = (stock) => {
      const sym = stock?.symbol || '';
      if (sym.startsWith('sh')) return '沪A';
      if (sym.startsWith('sz')) return '深A';
      if (sym.startsWith('bj')) return '北A';
      return 'A股';
    };

    async function fetchJson(url, opts) {
      const r = await fetch(url, opts);
      const text = await r.text();
      let v = null;
      try { v = JSON.parse(text); } catch { throw new Error(`返回不是 JSON（${r.status}）`); }
      if (v && v.ok === false && v.error) throw new Error(v.error);
      return v;
    }

    function readFileText(file) {
      return new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(String(fr.result || ''));
        fr.onerror = () => reject(fr.error || new Error('读取失败'));
        fr.readAsText(file, 'utf-8');
      });
    }

    /* Finviz 色阶：0 灰 → ±40% 刻度 → ±80% 刻度 → 满色；A 股红涨绿跌。
       日线用 ±5%，周线 ±10%，月线 ±20%（scale 由调用方按周期传）。 */
    const COLOR_STOPS = [
      [-1, [50, 204, 90]], [-0.8, [50, 204, 90]], [-0.4, [43, 150, 80]],
      [0, [66, 67, 85]], [0.4, [199, 62, 67]], [0.8, [246, 52, 56]], [1, [246, 52, 56]],
    ];
    function colorFor(pct, scale = 5) {
      const p = clamp((pct == null ? 0 : pct) / (scale || 5), -1, 1);
      for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
        const [a, ca] = COLOR_STOPS[i];
        const [b, cb] = COLOR_STOPS[i + 1];
        if (p >= a && p <= b) {
          const t = b === a ? 0 : (p - a) / (b - a);
          return `rgb(${Math.round(ca[0] + (cb[0] - ca[0]) * t)},${Math.round(ca[1] + (cb[1] - ca[1]) * t)},${Math.round(ca[2] + (cb[2] - ca[2]) * t)})`;
        }
      }
      return 'rgb(66,67,85)';
    }

    function metricVal(s, metric) {
      if (!s) return 0;
      return metric === 'mktcap' ? (s.mktcap || 0) : metric === 'amount' ? (s.amount || 0) : (s.nmc || 0);
    }
    const METRIC_LABEL = { nmc: '流通市值', mktcap: '总市值', amount: '成交额' };

    /* 周/月视图：用基准收盘价和当前价算每只股票的区间涨跌，再按流通市值加权重组行业、
       申万一级和涨跌家数。只改 pct 及由它派生的汇总，其余行情字段仍是快照里的最新值。 */
    function buildPeriodView(snap, bases) {
      if (!snap || !bases) return null;
      const r2 = (v) => Math.round(v * 100) / 100;
      const stocks = snap.stocks.map((s) => {
        const base = bases[s.code];
        const pct = Number.isFinite(base) && base > 0 && s.price != null
          ? r2((s.price / base - 1) * 100)
          : null;
        return { ...s, pct };
      });
      const sec = new Map();
      const ind = new Map();
      let sumNmc = 0;
      let weighted = 0;
      let up = 0;
      let down = 0;
      let flat = 0;
      for (const s of stocks) {
        const p = s.pct ?? 0;
        if (p > 0.01) up++; else if (p < -0.01) down++; else flat++;
        if (!s.nmc) continue;
        sumNmc += s.nmc;
        weighted += p * s.nmc;
        let a = sec.get(s.sw1);
        if (!a) { a = { nmc: 0, w: 0 }; sec.set(s.sw1, a); }
        a.nmc += s.nmc; a.w += p * s.nmc;
        let b = ind.get(s.sw2);
        if (!b) { b = { nmc: 0, w: 0 }; ind.set(s.sw2, b); }
        b.nmc += s.nmc; b.w += p * s.nmc;
      }
      const withPct = (x, table) => {
        const a = table.get(x.name);
        return { ...x, pct: a && a.nmc ? r2(a.w / a.nmc) : 0 };
      };
      return {
        ...snap,
        stocks,
        sectors: snap.sectors.map((x) => withPct(x, sec)),
        industries: snap.industries.map((x) => withPct(x, ind)),
        meta: {
          ...snap.meta,
          weightedPct: sumNmc ? r2(weighted / sumNmc) : null,
          sample: { ...snap.meta.sample, up, down, flat },
        },
      };
    }

    /* squarified treemap：输入面积数组与矩形，返回同序矩形 */
    function squarify(values, rect) {
      const total = values.reduce((a, b) => a + (b > 0 ? b : 0), 0);
      const n = values.length;
      if (!n) return [];
      if (!(total > 0) || rect.w <= 0 || rect.h <= 0) {
        return values.map(() => ({ x: rect.x, y: rect.y, w: 0, h: 0 }));
      }
      const scale = (rect.w * rect.h) / total;
      const items = values.map((v, i) => ({ v: Math.max(v, 0) * scale, i }));
      const out = new Array(n);
      let x = rect.x, y = rect.y, w = rect.w, h = rect.h;
      let row = [];

      const worst = (r, side) => {
        const s = r.reduce((a, b) => a + b.v, 0);
        if (!(s > 0)) return Infinity;
        let mx = -Infinity, mn = Infinity;
        for (const it of r) { if (it.v > mx) mx = it.v; if (it.v < mn) mn = it.v; }
        const s2 = s * s, side2 = side * side;
        return Math.max((side2 * mx) / s2, s2 / (side2 * (mn || 1e-9)));
      };
      const layoutRow = (r) => {
        const s = r.reduce((a, b) => a + b.v, 0);
        if (!(s > 0)) return;
        if (w >= h) {
          const rw = s / h;
          let yy = y;
          for (const it of r) {
            const rh = h > 0 ? (it.v / s) * h : 0;
            out[it.i] = { x, y: yy, w: rw, h: rh };
            yy += rh;
          }
          x += rw; w -= rw;
        } else {
          const rh = s / w;
          let xx = x;
          for (const it of r) {
            const rw = w > 0 ? (it.v / s) * w : 0;
            out[it.i] = { x: xx, y, w: rw, h: rh };
            xx += rw;
          }
          y += rh; h -= rh;
        }
      };

      let i = 0;
      while (i < items.length) {
        const it = items[i];
        if (!row.length) { row.push(it); i++; continue; }
        const side = Math.min(w, h);
        if (worst([...row, it], side) <= worst(row, side)) { row.push(it); i++; }
        else { layoutRow(row); row = []; }
      }
      if (row.length) layoutRow(row);
      for (let k = 0; k < n; k++) if (!out[k]) out[k] = { x, y, w: 0, h: 0 };
      return out;
    }

    /* ------------------------------------------------------ 量化研判（dingpan 口径） */

    function roundVal(v, digits) {
      if (!finiteVal(v)) return null;
      const f = 10 ** digits;
      return Math.round(v * f) / f;
    }
    function avgLast(values, n) {
      if (!Array.isArray(values) || values.length < n) return null;
      let sum = 0;
      for (let i = values.length - n; i < values.length; i++) {
        if (!Number.isFinite(values[i])) return null;
        sum += values[i];
      }
      return sum / n;
    }
    function returnOver(closes, price, period) {
      if (closes.length <= period) return null;
      const base = closes[closes.length - 1 - period];
      if (!finiteVal(base) || base === 0 || !finiteVal(price)) return null;
      return (price / base - 1) * 100;
    }
    function rsi14(closes, period = 14) {
      if (closes.length <= period) return null;
      let gains = 0, losses = 0;
      for (let i = 1; i <= period; i++) {
        const ch = closes[i] - closes[i - 1];
        if (ch >= 0) gains += ch; else losses -= ch;
      }
      let avgGain = gains / period;
      let avgLoss = losses / period;
      for (let i = period + 1; i < closes.length; i++) {
        const ch = closes[i] - closes[i - 1];
        avgGain = (avgGain * (period - 1) + (ch > 0 ? ch : 0)) / period;
        avgLoss = (avgLoss * (period - 1) + (ch < 0 ? -ch : 0)) / period;
      }
      if (avgLoss === 0) return 100;
      return 100 - 100 / (1 + avgGain / avgLoss);
    }
    function emaSeries(values, period) {
      if (!Array.isArray(values) || !values.length) return [];
      const k = 2 / (period + 1);
      const out = [values[0]];
      for (let i = 1; i < values.length; i++) out.push(values[i] * k + out[i - 1] * (1 - k));
      return out;
    }
    function macdAt(closes) {
      if (closes.length < 35) return null;
      const e12 = emaSeries(closes, 12);
      const e26 = emaSeries(closes, 26);
      const dif = closes.map((_, i) => e12[i] - e26[i]);
      const dea = emaSeries(dif, 9);
      const last = closes.length - 1;
      return { dif: dif[last], dea: dea[last], hist: (dif[last] - dea[last]) * 2 };
    }
    function atr14(bars, period = 14) {
      if (bars.length <= period) return null;
      let sum = 0, count = 0;
      for (let i = bars.length - period; i < bars.length; i++) {
        const high = bars[i].h, low = bars[i].l, prev = bars[i - 1].c;
        if (!finiteVal(high) || !finiteVal(low) || !finiteVal(prev)) continue;
        sum += Math.max(high - low, Math.abs(high - prev), Math.abs(low - prev));
        count++;
      }
      return count === period ? sum / period : null;
    }
    function annualizedVolatility(closes, period = 20) {
      if (closes.length <= period) return null;
      const rets = [];
      for (let i = closes.length - period; i < closes.length; i++) {
        const prev = closes[i - 1];
        if (!finiteVal(prev) || prev <= 0) return null;
        rets.push(Math.log(closes[i] / prev));
      }
      const mean = rets.reduce((s, v) => s + v, 0) / rets.length;
      const variance = rets.reduce((s, v) => s + (v - mean) ** 2, 0) / rets.length;
      return Math.sqrt(variance) * Math.sqrt(252) * 100;
    }

    const WATCH_TREND_LABEL = { bull: '多头排列', bear: '空头排列', range: '区间震荡', rebound: '反弹修复', pullback: '回调走弱' };
    const WATCH_SUMMARY = {
      bull: '均线呈多头排列，价格运行在中期均线上方，趋势结构偏强。',
      bear: '均线呈空头排列，价格位于中期均线下方，趋势结构偏弱。',
      range: '均线交织，价格缺乏明确方向，短线以区间震荡看待。',
      rebound: '价格回到中期均线上方，但短期均线尚未完全转强，属于反弹修复。',
      pullback: '价格跌破中期均线，短期均线仍偏强，属于上涨后的回调。',
    };
    const WATCH_SIGNAL = {
      ma_bull: ['均线多头', 'up'],
      ma_bear: ['均线空头', 'down'],
      macd_bull: ['MACD 红柱', 'up'],
      macd_bear: ['MACD 绿柱', 'down'],
      rsi_hot: ['RSI 偏热', 'up'],
      rsi_oversold: ['RSI 超卖', 'down'],
      volume_expand: ['放量', 'up'],
      volume_dry: ['缩量', 'down'],
      breakout: ['突破 20 日压力', 'up'],
      breakdown: ['跌破 20 日支撑', 'down'],
      near_resistance: ['逼近压力', 'up'],
      near_support: ['逼近支撑', 'down'],
    };
    function watchTrendTone(trend) {
      if (trend === 'bull' || trend === 'rebound') return 'up';
      if (trend === 'bear' || trend === 'pullback') return 'down';
      return 'flat';
    }
    function watchScoreTone(score) {
      if (!finiteVal(score)) return 'flat';
      if (score >= 60) return 'up';
      if (score <= 40) return 'down';
      return 'flat';
    }
    function watchBiasLabel(bias) {
      if (bias === 'bullish') return '偏多';
      if (bias === 'bearish') return '偏空';
      return '中性';
    }

    function analyzeWatch(stock, bars) {
      if (!Array.isArray(bars) || bars.length < 2) return null;
      const closes = bars.map((b) => b.c);
      const volumes = bars.map((b) => b.v || 0);
      const length = closes.length;
      const last = bars[length - 1];
      const price = finiteVal(stock?.price) ? stock.price : last.c;

      const ma5 = avgLast(closes, 5);
      const ma10 = avgLast(closes, 10);
      const ma20 = avgLast(closes, 20);
      const ma60 = length >= 60 ? avgLast(closes, 60) : null;
      const rsi = rsi14(closes);
      const macd = macdAt(closes);
      const atr = atr14(bars);
      const volatility20 = annualizedVolatility(closes, 20);
      const return5 = returnOver(closes, price, 5);
      const return20 = returnOver(closes, price, 20);
      const return60 = returnOver(closes, price, 60);
      const avgVolume20 = avgLast(volumes, 20);
      const volumeRatio = finiteVal(stock?.ratio)
        ? stock.ratio
        : (avgVolume20 && avgVolume20 > 0 ? (volumes[length - 1] || 0) / avgVolume20 : null);

      const prior20 = bars.slice(0, -1).slice(-20);
      const prior60 = bars.slice(0, -1).slice(-60);
      const support1 = prior20.length >= 5 ? Math.min(...prior20.map((b) => b.l)) : null;
      const resistance1 = prior20.length >= 5 ? Math.max(...prior20.map((b) => b.h)) : null;
      const support2Raw = prior60.length >= 10 ? Math.min(...prior60.map((b) => b.l)) : null;
      const resistance2Raw = prior60.length >= 10 ? Math.max(...prior60.map((b) => b.h)) : null;
      const support2 = support2Raw != null && support2Raw < price ? support2Raw : null;
      const resistance2 = resistance2Raw != null && resistance2Raw > price ? resistance2Raw : null;

      const breakout20 = support1 != null && resistance1 != null && price > resistance1;
      const breakdown20 = support1 != null && resistance1 != null && price < support1;
      const nearResistance = resistance1 != null && !breakout20 && price >= resistance1 * 0.985;
      const nearSupport = support1 != null && !breakdown20 && price <= support1 * 1.015;

      let trend = 'range';
      if (ma5 != null && ma10 != null && ma20 != null) {
        if (ma5 > ma10 && ma10 > ma20 && price > ma20) trend = 'bull';
        else if (ma5 < ma10 && ma10 < ma20 && price < ma20) trend = 'bear';
        else if (price > ma20 && ma5 < ma10) trend = 'rebound';
        else if (price < ma20 && ma5 > ma10) trend = 'pullback';
      }

      const signals = [];
      if (ma5 != null && ma10 != null && ma20 != null) {
        if (ma5 > ma10 && ma10 > ma20) signals.push('ma_bull');
        else if (ma5 < ma10 && ma10 < ma20) signals.push('ma_bear');
      }
      if (macd) signals.push(macd.hist >= 0 ? 'macd_bull' : 'macd_bear');
      if (rsi != null) {
        if (rsi >= 70) signals.push('rsi_hot');
        else if (rsi <= 30) signals.push('rsi_oversold');
      }
      if (volumeRatio != null) {
        if (volumeRatio >= 1.4) signals.push('volume_expand');
        else if (volumeRatio <= 0.7) signals.push('volume_dry');
      }
      if (breakout20) signals.push('breakout');
      else if (breakdown20) signals.push('breakdown');
      else if (nearResistance) signals.push('near_resistance');
      else if (nearSupport) signals.push('near_support');

      let score = 50;
      if (ma5 != null) score += price > ma5 ? 4 : -4;
      if (ma5 != null && ma10 != null) score += ma5 > ma10 ? 5 : -5;
      if (ma10 != null && ma20 != null) score += ma10 > ma20 ? 6 : -6;
      if (ma20 != null && ma60 != null) score += ma20 > ma60 ? 6 : -6;
      if (macd) score += macd.hist >= 0 ? 8 : -8;
      if (rsi != null) {
        if (rsi >= 45 && rsi <= 65) score += 4;
        else if (rsi > 75) score -= 8;
        else if (rsi < 25) score += 3;
        else if (rsi < 40) score -= 3;
      }
      if (return20 != null) score += return20 > 0 ? 5 : -5;
      if (volumeRatio != null && return5 != null) {
        if (volumeRatio > 1.25 && return5 > 0) score += 4;
        else if (volumeRatio > 1.25 && return5 < 0) score -= 4;
      }
      if (breakout20) score += 5;
      else if (breakdown20) score -= 6;
      score = Math.max(0, Math.min(100, Math.round(score)));
      const bias = score >= 60 ? 'bullish' : score <= 40 ? 'bearish' : 'neutral';

      return {
        price: roundVal(price, 3),
        lastDate: last.d,
        bars: length,
        ma5: roundVal(ma5, 3),
        ma10: roundVal(ma10, 3),
        ma20: roundVal(ma20, 3),
        ma60: roundVal(ma60, 3),
        rsi14: roundVal(rsi, 2),
        macd: macd ? { dif: roundVal(macd.dif, 4), dea: roundVal(macd.dea, 4), hist: roundVal(macd.hist, 4) } : null,
        atr14: roundVal(atr, 3),
        volatility20: roundVal(volatility20, 2),
        return5: roundVal(return5, 2),
        return20: roundVal(return20, 2),
        return60: roundVal(return60, 2),
        volumeRatio: roundVal(volumeRatio, 2),
        trend,
        score,
        bias,
        signals,
        levels: {
          support1: roundVal(support1, 2),
          support2: roundVal(support2, 2),
          resistance1: roundVal(resistance1, 2),
          resistance2: roundVal(resistance2, 2),
        },
        flags: { breakout20, breakdown20, nearResistance, nearSupport },
      };
    }

    function fmtLevel(v) { return v == null ? '—' : Number(v).toFixed(3); }
    function watchScenario(a) {
      if (!a) return '';
      const r = a.levels.resistance1;
      const s = a.levels.support1;
      if (a.flags.breakout20) return `已突破 20 日压力 ${fmtLevel(r)}，若回踩不破可视为强势延续；跌回 ${fmtLevel(r)} 下方则警惕假突破。`;
      if (a.flags.breakdown20) return `已跌破 20 日支撑 ${fmtLevel(s)}，反抽 ${fmtLevel(s)} 不过则弱势延续；站回上方才算修复。`;
      if (a.trend === 'bull') return `中期结构偏多，上方压力 ${fmtLevel(r)}，下方支撑 ${fmtLevel(s)}；放量站上压力打开空间。`;
      if (a.trend === 'bear') return `中期结构偏弱，下方支撑 ${fmtLevel(s)}，上方压力 ${fmtLevel(r)}；缩量止跌才谈反弹。`;
      return `区间参考：支撑 ${fmtLevel(s)}，压力 ${fmtLevel(r)}；突破哪边往哪边走，未突破前按震荡处理。`;
    }

    /* --------------------------------------------------------- 状态模型 */

    const MAX_WATCH = 20;
    function defaultDb() {
      return {
        watch: [], holdings: [], trades: [], alerts: [], alertLog: [], equity: [],
        settings: { metric: 'nmc', period: 'day', theme: 'system', lang: 'zh-Hans' },
      };
    }

    function normalizeDb(raw) {
      const s = defaultDb();
      if (!raw || typeof raw !== 'object') return s;
      if (Array.isArray(raw.watch)) {
        const seen = new Set();
        for (const v of raw.watch) {
          const c = String(v || '');
          if (!/^\d{6}$/.test(c) || seen.has(c)) continue;
          seen.add(c);
          s.watch.push(c);
          if (s.watch.length >= MAX_WATCH) break;
        }
      }
      if (Array.isArray(raw.holdings)) {
        for (const x of raw.holdings) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          s.holdings.push({
            code: c,
            name: String(x.name || ''),
            shares: Math.max(0, Math.round(Number(x.shares) || 0)),
            cost: Math.max(0, Number(x.cost) || 0),
          });
        }
      }
      if (Array.isArray(raw.trades)) {
        for (const x of raw.trades) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          s.trades.push({
            id: String(x.id || `${Date.now()}-${s.trades.length}`),
            t: Number(x.t ?? x.ts) || Date.now(),
            code: c,
            name: String(x.name || ''),
            side: x.side === 'sell' ? 'sell' : 'buy',
            price: Math.max(0, Number(x.price) || 0),
            shares: Math.max(0, Math.round(Number(x.shares) || 0)),
            realized: Number(x.realized) || 0,
          });
        }
        s.trades.sort((a, b) => a.t - b.t);
      }
      if (Array.isArray(raw.alerts)) {
        for (const x of raw.alerts) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          const k = x.kind === 'pct' ? 'pct' : 'price';
          const v = Number(x.value);
          if (!Number.isFinite(v)) continue;
          if (k === 'price' && v <= 0) continue;
          if (k === 'pct' && v === 0) continue;
          s.alerts.push({
            id: String(x.id || `${Date.now()}-${s.alerts.length}`),
            code: c,
            name: String(x.name || ''),
            kind: k,
            op: x.op === '<=' ? '<=' : '>=',
            value: v,
            on: x.on !== false,
            last: Number(x.last) || 0,
          });
        }
      }
      if (Array.isArray(raw.alertLog)) {
        for (const x of raw.alertLog.slice(-100)) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          s.alertLog.push({
            id: String(x.id || `${Date.now()}-${s.alertLog.length}`),
            t: Number(x.t ?? x.ts) || Date.now(),
            code: c,
            name: String(x.name || ''),
            cond: String(x.cond || ''),
            price: Number(x.price) || null,
            pct: Number(x.pct) || null,
          });
        }
      }
      if (Array.isArray(raw.equity)) {
        for (const x of raw.equity.slice(-180)) {
          const d = String(x?.d || x?.date || '');
          if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
          const pct = Number(x.plPct ?? x.pct);
          s.equity.push({ d, mv: Number(x.mv) || 0, pl: Number(x.pl) || 0, plPct: Number.isFinite(pct) ? pct : 0 });
        }
        s.equity.sort((a, b) => a.d.localeCompare(b.d));
      }
      const metric = raw.settings?.metric;
      if (metric === 'nmc' || metric === 'mktcap' || metric === 'amount') s.settings.metric = metric;
      const period = raw.settings?.period;
      if (period === 'day' || period === 'week' || period === 'month') s.settings.period = period;
      const theme = raw.settings?.theme;
      if (theme === 'system' || theme === 'light' || theme === 'dark') s.settings.theme = theme;
      const lang = raw.settings?.lang;
      if (lang === 'zh-Hans' || lang === 'zh-Hant' || lang === 'en') s.settings.lang = lang;
      return s;
    }

    const condText = (a) =>
      `${a.kind === 'pct' ? '涨跌幅' : '价格'} ${a.op === '>=' ? '≥' : '≤'} ${a.kind === 'pct' ? Number(a.value).toFixed(2) + '%' : Number(a.value).toFixed(3)}`;

    /* ------------------------------------------------------- 数据 hooks */

    const minuteCache = new Map();   // symbol -> { at, data }
    const minuteInflight = new Map();
    const klineCache = new Map();    // symbol|period -> { at, bars }
    const klineInflight = new Map();

    function cachedMinute(symbol) {
      const hit = minuteCache.get(symbol);
      if (hit && Date.now() - hit.at < 60_000) return hit.data;
      return null;
    }
    function loadMinute(symbol) {
      if (!symbol) return Promise.reject(new Error('缺少代码'));
      const hit = cachedMinute(symbol);
      if (hit) return Promise.resolve(hit);
      if (minuteInflight.has(symbol)) return minuteInflight.get(symbol);
      const p = fetchJson(`${API}/api/minute?symbol=${encodeURIComponent(symbol)}`)
        .then((data) => {
          if (!data || !Array.isArray(data.bars)) throw new Error(data?.error || '分时数据为空');
          minuteCache.set(symbol, { at: Date.now(), data });
          if (minuteCache.size > 60) minuteCache.delete(minuteCache.keys().next().value);
          return data;
        })
        .finally(() => minuteInflight.delete(symbol));
      minuteInflight.set(symbol, p);
      return p;
    }

    function loadKline(symbol, period = 'day', count = 320) {
      if (!symbol) return Promise.reject(new Error('缺少代码'));
      const key = `${symbol}|${period}|${count}`;
      const hit = klineCache.get(key);
      if (hit && Date.now() - hit.at < 60_000) return Promise.resolve(hit.bars);
      if (klineInflight.has(key)) return klineInflight.get(key);
      const p = fetchJson(`${API}/api/kline?symbol=${encodeURIComponent(symbol)}&period=${period}&count=${count}`)
        .then((data) => {
          if (!data || !Array.isArray(data.bars)) throw new Error(data?.error || 'K 线数据为空');
          klineCache.set(key, { at: Date.now(), bars: data.bars });
          if (klineCache.size > 60) klineCache.delete(klineCache.keys().next().value);
          return data.bars;
        })
        .finally(() => klineInflight.delete(key));
      klineInflight.set(key, p);
      return p;
    }

    /** 分时：返回 5 个交易日的 bars（按需要切片在组件里做） */
    function useMinute(symbol) {
      const [v, setV] = useState(() => ({ data: symbol ? cachedMinute(symbol) : null, loading: false, failed: false }));
      useEffect(() => {
        if (!symbol) { setV({ data: null, loading: false, failed: false }); return undefined; }
        let alive = true;
        const hit = cachedMinute(symbol);
        if (hit) { setV({ data: hit, loading: false, failed: false }); return undefined; }
        setV({ data: null, loading: true, failed: false });
        loadMinute(symbol)
          .then((data) => { if (alive) setV({ data, loading: false, failed: false }); })
          .catch(() => { if (alive) setV({ data: null, loading: false, failed: true }); });
        return () => { alive = false; };
      }, [symbol]);
      return v;
    }

    function useKline(symbol, period = 'day', count = 320) {
      const [v, setV] = useState(() => {
        const hit = symbol ? klineCache.get(`${symbol}|${period}|${count}`) : null;
        return { bars: hit && Date.now() - hit.at < 60_000 ? hit.bars : [], loading: !hit, failed: false };
      });
      useEffect(() => {
        if (!symbol) { setV({ bars: [], loading: false, failed: false }); return undefined; }
        let alive = true;
        const key = `${symbol}|${period}|${count}`;
        const hit = klineCache.get(key);
        if (hit && Date.now() - hit.at < 60_000) { setV({ bars: hit.bars, loading: false, failed: false }); return undefined; }
        setV({ bars: [], loading: true, failed: false });
        loadKline(symbol, period, count)
          .then((bars) => { if (alive) setV({ bars, loading: false, failed: false }); })
          .catch(() => { if (alive) setV({ bars: [], loading: false, failed: true }); });
        return () => { alive = false; };
      }, [symbol, period, count]);
      return v;
    }

    /** 周/月涨跌幅基准：Host 按交易日算一次（首次约 30 秒），这里轮询到 ready 或 error。 */
    function usePeriodData(period, tradeDate) {
      const active = period !== 'day' && Boolean(tradeDate);
      const [state, setState] = useState({ loading: false, data: null, error: '', done: 0, total: 0 });
      const [retryNo, setRetryNo] = useState(0);
      useEffect(() => {
        if (!active) {
          setState((old) => (old.loading || old.error ? { loading: false, data: null, error: '', done: 0, total: 0 } : old));
          return undefined;
        }
        let alive = true;
        let timer = null;
        let failures = 0;
        const load = async () => {
          try {
            const q = new URLSearchParams({ tradeDate, t: String(Date.now()) });
            if (retryNo > 0) q.set('retry', '1');
            const v = await fetchJson(`${API}/api/period?${q.toString()}`);
            if (!alive) return;
            if (v && v.ready && v.tradeDate === tradeDate) {
              setState({ loading: false, data: v, error: '', done: v.total || 0, total: v.total || 0 });
              return;
            }
            if (v && v.error) {
              setState({ loading: false, data: null, error: v.error, done: v.done || 0, total: v.total || 0 });
              return;
            }
            setState({ loading: true, data: null, error: '', done: v?.done || 0, total: v?.total || 0 });
            timer = setTimeout(load, 800);
          } catch (e) {
            if (!alive) return;
            failures++;
            if (failures <= 2) timer = setTimeout(load, 1200);
            else setState({ loading: false, data: null, error: e?.message || '加载失败', done: 0, total: 0 });
          }
        };
        setState((old) => (
          old.data && old.data.tradeDate === tradeDate
            ? old
            : { loading: true, data: null, error: '', done: 0, total: 0 }
        ));
        load();
        return () => { alive = false; if (timer) clearTimeout(timer); };
      }, [active, tradeDate, retryNo]);
      return { ...state, retry: () => setRetryNo((n) => n + 1) };
    }

    function useElementSize() {
      const ref = useRef(null);
      const [size, setSize] = useState({ w: 0, h: 0 });
      useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const ro = new ResizeObserver((entries) => {
          const r = entries[0]?.contentRect;
          if (r) setSize((old) => (old.w === r.width && old.h === r.height ? old : { w: r.width, h: r.height }));
        });
        ro.observe(el);
        setSize({ w: el.clientWidth, h: el.clientHeight });
        return () => ro.disconnect();
      }, []);
      return [ref, size];
    }

    function useToasts() {
      const [toasts, setToasts] = useState([]);
      const timers = useRef(new Map());
      useEffect(() => () => { for (const t of timers.current.values()) clearTimeout(t); }, []);
      const push = useCallback((title, body, kind) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        setToasts((list) => [...list.slice(-3), { id, title, body, kind }]);
        const timer = setTimeout(() => {
          setToasts((list) => list.filter((x) => x.id !== id));
          timers.current.delete(id);
        }, 3200);
        timers.current.set(id, timer);
      }, []);
      return { toasts, push };
    }

    function useAppData() {
      const [snap, setSnap] = useState(null);
      const [db, setDb] = useState(() => defaultDb());
      const [ready, setReady] = useState(false);
      const [error, setError] = useState('');
      const [snapshotAt, setSnapshotAt] = useState(0);
      const [savedAt, setSavedAt] = useState(0);
      const [countdown, setCountdown] = useState(15);
      const dbRef = useRef(db);
      const saveTimer = useRef(null);
      const loadedRef = useRef(false);
      const inflight = useRef(false);

      const persist = useCallback((next) => {
        if (!loadedRef.current) return;
        clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => {
          fetch(`${API}/api/state`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(next),
          })
            .then((r) => r.json())
            .then((v) => {
              if (v && v.ok) setSavedAt(Date.now());
              else if (v && v.error) setError('状态保存失败：' + v.error);
            })
            .catch((e) => setError('状态保存失败：' + e.message));
        }, 450);
      }, []);

      const updateDb = useCallback((fn) => {
        setDb((prev) => {
          const next = typeof fn === 'function' ? fn(prev) : fn;
          dbRef.current = next;
          persist(next);
          return next;
        });
      }, [persist]);

      const loadSnapshot = useCallback(async (force) => {
        if (inflight.current && !force) return;
        inflight.current = true;
        try {
          const data = await fetchJson(`${API}/api/snapshot${force ? `?t=${Date.now()}` : ''}`);
          if (data && Array.isArray(data.stocks)) {
            setSnap(data);
            setSnapshotAt(Date.now());
            setError('');
          } else {
            setError(data?.error || '快照尚未就绪');
          }
        } catch (e) {
          setError('快照刷新失败：' + e.message);
        } finally {
          inflight.current = false;
        }
      }, []);

      useEffect(() => {
        let alive = true;
        (async () => {
          const [snapRes, stateRes] = await Promise.allSettled([
            fetchJson(`${API}/api/snapshot`),
            fetchJson(`${API}/api/state`),
          ]);
          if (!alive) return;
          if (snapRes.status === 'fulfilled' && snapshotOk(snapRes.value)) {
            setSnap(snapRes.value);
            setSnapshotAt(Date.now());
          } else if (snapRes.status === 'fulfilled') {
            setError(snapRes.value?.error || '快照尚未就绪');
          } else {
            setError('快照请求失败：' + (snapRes.reason?.message || '未知错误'));
          }
          if (stateRes.status === 'fulfilled' && stateRes.value?.state) {
            const next = normalizeDb(stateRes.value.state);
            dbRef.current = next;
            setDb(next);
          }
          loadedRef.current = true;
          setReady(true);
        })();
        return () => { alive = false; };
      }, []);

      useEffect(() => {
        const t = setInterval(() => loadSnapshot(false), 15_000);
        const c = setInterval(() => setCountdown((n) => (n <= 1 ? 15 : n - 1)), 1000);
        return () => { clearInterval(t); clearInterval(c); };
      }, [loadSnapshot]);

      /* 首次打开时 Host 会先回随包种子、后台再抓实时报价；种子旧就补两次快速刷新 */
      const refreshedOnce = useRef(false);
      useEffect(() => {
        if (!snap || refreshedOnce.current) return undefined;
        refreshedOnce.current = true;
        const gen = Date.parse(snap.meta?.generatedAt || '');
        if (gen && Date.now() - gen < 60_000) return undefined;
        const a = setTimeout(() => loadSnapshot(true), 4000);
        const b = setTimeout(() => loadSnapshot(true), 9000);
        return () => { clearTimeout(a); clearTimeout(b); };
      }, [snap, loadSnapshot]);

      useEffect(() => {
        if (!snapshotAt) return;
        setCountdown(15);
      }, [snapshotAt]);

      useEffect(() => () => clearTimeout(saveTimer.current), []);

      const replaceDb = useCallback((next) => {
        const clean = normalizeDb(next);
        dbRef.current = clean;
        setDb(clean);
        persist(clean);
      }, [persist]);

      return { snap, db, dbRef, ready, error, setError, snapshotAt, savedAt, countdown, loadSnapshot, updateDb, replaceDb };
    }

    function snapshotOk(v) {
      return Boolean(v && Array.isArray(v.stocks) && v.meta);
    }

    /* --------------------------------------------------------- 云图 */

    function buildMapLayout(snap, inds, metric, W, H) {
      if (!snap || !W || !H || !inds) return { sectors: [], count: 0 };
      const stocks = snap.stocks.filter((s) => inds.has(s.sw2) && metricVal(s, metric) > 0);
      if (!stocks.length) return { sectors: [], count: 0 };

      const secMap = new Map();
      for (const s of stocks) {
        let sec = secMap.get(s.sw1);
        if (!sec) { sec = { name: s.sw1, stocks: [], sw2Map: new Map() }; secMap.set(s.sw1, sec); }
        sec.stocks.push(s);
        let ind = sec.sw2Map.get(s.sw2);
        if (!ind) { ind = { name: s.sw2, stocks: [] }; sec.sw2Map.set(s.sw2, ind); }
        ind.stocks.push(s);
      }
      const secMeta = new Map(snap.sectors.map((x) => [x.name, x]));
      const indMeta = new Map(snap.industries.map((x) => [x.name, x]));
      const secs = [...secMap.values()]
        .map((sec) => {
          sec.pct = (secMeta.get(sec.name) || { pct: 0 }).pct;
          sec.v = sec.stocks.reduce((sum, s) => sum + Math.max(1, metricVal(s, metric)), 0);
          sec.sw2s = [...sec.sw2Map.values()]
            .map((ind) => {
              ind.stocks.sort((a, b) => metricVal(b, metric) - metricVal(a, metric));
              ind.v = ind.stocks.reduce((sum, s) => sum + Math.max(1, metricVal(s, metric)), 0);
              ind.pct = (indMeta.get(ind.name) || { pct: 0 }).pct;
              return ind;
            })
            .sort((a, b) => b.v - a.v);
          return sec;
        })
        .sort((a, b) => b.v - a.v);

      const secRects = squarify(secs.map((s) => s.v), { x: 0, y: 0, w: W, h: H });
      const sectors = [];
      let count = 0;

      secs.forEach((sec, si) => {
        const r = secRects[si];
        if (!r || r.w < 2 || r.h < 2) return;
        const headH = Math.min(18, Math.max(11, r.h * 0.18));
        const bodyH = Math.max(0, r.h - headH - 1);
        const industries = [];
        if (bodyH >= 4) {
          const indRects = squarify(sec.sw2s.map((i) => i.v), { x: 0, y: 0, w: Math.max(1, r.w), h: bodyH });
          sec.sw2s.forEach((ind, ii) => {
            const ir = indRects[ii];
            if (!ir || ir.w < 0.8 || ir.h < 0.8) return;
            const showHead = ir.h >= 19 && ir.w >= 34;
            const subH = showHead ? 11 : 0;
            const innerW = Math.max(1, ir.w - 1);
            const innerH = Math.max(1, ir.h - 1 - subH);
            const trs = squarify(ind.stocks.map((s) => Math.max(1, metricVal(s, metric))), { x: 0, y: 0, w: innerW, h: innerH });
            const tiles = [];
            ind.stocks.forEach((s, j) => {
              const t = trs[j];
              if (!t || t.w <= 0 || t.h <= 0) return;
              const w = Math.max(1, t.w - 1);
              const hh = Math.max(1, t.h - 1);
              let nmSize = 0;
              let subSize = 0;
              let showSub = false;
              if (w >= 16 && hh >= 11) {
                const nameLen = Math.max(2, String(s.name).length);
                nmSize = Math.min(40, w / (nameLen * 1.22), hh / 2.1);
                if (nmSize < 6.5) nmSize = 0;
                else if (w >= 52 && hh >= 24) { showSub = true; subSize = Math.max(6, Math.min(12, w / 13.5)); }
              }
              tiles.push({
                code: s.code, name: s.name, pct: s.pct,
                x: t.x + 0.5, y: t.y + 0.5, w, h: hh,
                nmSize, showSub, subSize,
              });
              count++;
            });
            industries.push({
              name: ind.name, pct: ind.pct,
              x: ir.x + 0.5, y: ir.y + 0.5,
              w: Math.max(1, ir.w - 1), h: Math.max(1, ir.h - 1),
              showHead, subH, tiles,
            });
          });
        }
        sectors.push({
          name: sec.name, pct: sec.pct, x: r.x, y: r.y, w: r.w, h: r.h,
          headH, industries,
        });
      });
      return { sectors, count };
    }

    const Tile = React.memo(function Tile(props) {
      const { t, hot, located, onEnter, onLeave, onOpen, scale } = props;
      return h('div', {
        className: 'tile' + (hot ? ' hot' : '') + (located ? ' loc' : ''),
        'data-code': t.code,
        style: { left: t.x, top: t.y, width: t.w, height: t.h, background: colorFor(t.pct, scale) },
        title: `${t.name} ${fmtPct(t.pct)}`,
        onMouseEnter: (e) => onEnter(t, e),
        onMouseLeave: onLeave,
        onClick: () => onOpen(t),
      },
        t.nmSize > 0 ? h('span', { className: 'nm', style: { fontSize: t.nmSize.toFixed(1) + 'px' } }, t.name) : null,
        t.showSub ? h('span', { className: 'sub' },
          h('span', { className: 'code', style: { fontSize: t.subSize.toFixed(1) + 'px' } }, t.code),
          h('span', { className: 'pct', style: { fontSize: t.subSize.toFixed(1) + 'px' } }, fmtPct(t.pct)),
        ) : null,
      );
    });

    function openQuote(code, symbol) {
      const prefix = String(symbol || '').slice(0, 2);
      const path = prefix === 'sh' ? 'sh' : prefix === 'bj' ? 'bj' : 'sz';
      try { window.open(`https://quote.eastmoney.com/${path}${code}.html`, '_blank', 'noopener'); } catch { /* noop */ }
    }

    /* 加入 / 移出自选（悬停小卡和点击浮卡共用） */
    function toggleWatchStock(code, name, { db, updateDb, pushToast }) {
      if (db.watch.includes(code)) {
        updateDb((d) => ({ ...d, watch: d.watch.filter((c) => c !== code) }));
        pushToast('已移出自选', name);
      } else if (db.watch.length >= MAX_WATCH) {
        pushToast('自选已满', `最多 ${MAX_WATCH} 只`);
      } else {
        updateDb((d) => ({ ...d, watch: [...d.watch, code] }));
        pushToast('已加入自选', name);
      }
    }

    /* 点击个股弹出的详情浮卡：内容复用自选页的 WatchDetail（报价、分时/K 线、量化研判），
       右上角 ✕、点空白处或按 Esc 关闭，关掉就回到云图。 */
    function StockDetailCard({ code, stock, snap, db, updateDb, pushToast, onKline, onOpenAlerts, onClose, blocked }) {
      const ref = useRef(null);

      useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);

      // K 线弹窗 / 预警抽屉盖在浮卡上面时，Esc 先关它们，浮卡留着
      useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape' && !blocked) onClose(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
      }, [blocked, onClose]);

      const ind = stock ? snap.industries.find((i) => i.name === stock.sw2) : null;
      const parent = stock ? snap.sectors.find((i) => i.name === stock.sw1) : null;
      let rank = 0;
      let peerCount = 0;
      if (stock) {
        rank = 1;
        for (const x of snap.stocks) {
          if (x.sw2 !== stock.sw2) continue;
          peerCount++;
          if ((x.nmc || 0) > (stock.nmc || 0)) rank++;
        }
      }
      const inWatch = db.watch.includes(code);

      const actions = stock ? [
        h('button', {
          key: 'watch', type: 'button', className: 'btn sm' + (inWatch ? ' on' : ''),
          onClick: () => toggleWatchStock(code, stock.name, { db, updateDb, pushToast }),
        }, inWatch ? '✓ 已在自选' : '+ 加入自选'),
        h('button', { key: 'alert', type: 'button', className: 'btn sm', onClick: () => onOpenAlerts(code) }, '加预警'),
        h('button', { key: 'k', type: 'button', className: 'btn sm', onClick: () => onKline(code) }, 'K 线弹窗'),
        h('button', {
          key: 'em', type: 'button', className: 'btn sm', title: '在新窗口打开东方财富行情页',
          onClick: () => openQuote(code, stock.symbol),
        }, '东方财富 ↗'),
      ] : null;

      return h('div', {
        className: 'dlayer',
        onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); },
      },
        h('section', {
          className: 'dcard', ref, tabIndex: -1, role: 'dialog', 'aria-modal': 'true',
          'aria-label': `${stock?.name || code} 详情`,
        },
          h('div', { className: 'dhead' },
            h('div', { className: 'dcrumb' },
              stock ? [
                h('span', { key: 's1' }, stock.sw1),
                h('span', { key: 'p1', className: 'mono ' + signCls(parent?.pct) }, fmtPct(parent?.pct)),
                h('span', { key: 'a', className: 'sep' }, '›'),
                h('b', { key: 's2' }, stock.sw2),
                h('span', { key: 'p2', className: 'mono ' + signCls(ind?.pct) }, fmtPct(ind?.pct)),
                peerCount ? h('span', { key: 'r', className: 'sep' }, '·') : null,
                peerCount ? h('span', { key: 'rk' }, `行业内流通市值第 ${rank} / ${peerCount}`) : null,
              ] : '云图个股详情',
            ),
            h('button', {
              type: 'button', className: 'dclose', title: '关闭（Esc）', 'aria-label': '关闭详情', onClick: onClose,
            }, '✕'),
          ),
          h('div', { className: 'dbody' },
            h(WatchDetail, {
              key: code, stock, code, snap, db, updateDb, pushToast, onKline, onOpenAlerts, actions,
            }),
          ),
        ),
      );
    }

    function StockCard(props) {
      const { code, snap, period = 'day', db, updateDb, pushToast, onKline, onOpenAlerts, onPeer, onCardEnter, onCardLeave } = props;
      const periodWord = period === 'week' ? '本周' : period === 'month' ? '本月' : '';
      const ref = useRef(null);
      const [pos, setPos] = useState(null);
      const s = snap.stocks.find((x) => x.code === code);
      const minute = useMinute(s?.symbol);

      useLayoutEffect(() => {
        const place = (clientX, clientY) => {
          const el = ref.current;
          const w = el?.offsetWidth || 322;
          const h = el?.offsetHeight || 400;
          let left = clientX + 18;
          let top = clientY + 18;
          if (left + w > window.innerWidth - 8) left = clientX - w - 18;
          if (top + h > window.innerHeight - 8) top = clientY - h - 18;
          left = clamp(left, 8, Math.max(8, window.innerWidth - w - 8));
          top = clamp(top, 8, Math.max(8, window.innerHeight - h - 8));
          setPos({ left, top });
        };
        const tile = document.querySelector(`.tile[data-code="${code}"]`);
        const rect = tile?.getBoundingClientRect();
        place(rect ? rect.left + rect.width / 2 : window.innerWidth / 2, rect ? rect.top + rect.height / 2 : 120);

        const onMove = (e) => {
          if (ref.current && ref.current.contains(e.target)) return;
          place(e.clientX, e.clientY);
        };
        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
      }, [code]);

      const spark = useMemo(() => {
        const bars = minute.data?.bars || [];
        if (!bars.length || !s) return null;
        const lastDay = bars[bars.length - 1].day;
        const pts = bars.filter((b) => b.day === lastDay);
        if (!pts.length) return null;
        const base = s.prevClose || pts[0].price;
        let lo = Math.min(base, ...pts.map((p) => p.price));
        let hi = Math.max(base, ...pts.map((p) => p.price));
        if (hi - lo < 1e-6) { hi += 0.01; lo -= 0.01; }
        const W = 298, H = 40, pad = 2;
        const X = (i) => pad + (i / Math.max(1, pts.length - 1)) * (W - pad * 2);
        const Y = (v) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
        const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.price).toFixed(1)}`).join('');
        const area = `${line}L${X(pts.length - 1).toFixed(1)},${H}L${X(0).toFixed(1)},${H}Z`;
        const last = pts[pts.length - 1].price;
        const color = last >= base ? 'var(--up)' : 'var(--down)';
        return { line, area, color, base, last, baseY: Y(base), lastX: X(pts.length - 1), lastY: Y(last), n: pts.length };
      }, [minute.data, s]);

      if (!s) return null;
      const ind = snap.industries.find((i) => i.name === s.sw2);
      const parent = snap.sectors.find((i) => i.name === s.sw1);
      const peers = snap.stocks.filter((x) => x.sw2 === s.sw2).sort((a, b) => b.nmc - a.nmc);
      const rank = peers.findIndex((x) => x.code === s.code) + 1;
      const peerRows = peers.slice(0, 5);
      const amp = s.high != null && s.low != null && s.prevClose ? ((s.high - s.low) / s.prevClose) * 100 : null;
      const inWatch = db.watch.includes(code);

      const cells = [
        ['成交额', fmtMoney(s.amount)],
        ['换手率', s.turnover == null ? '—' : s.turnover.toFixed(2) + '%'],
        ['量比', s.ratio == null ? '—' : s.ratio.toFixed(2)],
        ['振幅', amp == null ? '—' : amp.toFixed(2) + '%'],
        ['流通市值', fmtMoney(s.nmc)],
        ['总市值', fmtMoney(s.mktcap)],
        ['今开', fmtPrice(s.open)],
        ['昨收', fmtPrice(s.prevClose)],
        ['最高', fmtPrice(s.high)],
        ['最低', fmtPrice(s.low)],
      ];

      return h('aside', {
        id: 'card', ref,
        style: pos ? { left: pos.left, top: pos.top } : { left: 8, top: 8, visibility: 'hidden' },
        onMouseEnter: onCardEnter, onMouseLeave: onCardLeave,
      },
        h('div', { className: 'head' },
          h('div', { className: 'sec-line' },
            h('span', null, s.sw2), h('span', { className: 'sep' }, '·'),
            h('span', null, '行业 ' + fmtPct(ind?.pct)),
            rank ? h('span', { className: 'sep' }, '·') : null,
            rank ? h('span', null, '第 ' + rank) : null,
          ),
          h('div', { className: 'sec-line dim' },
            h('span', null, s.sw1), h('span', { className: 'sep' }, '·'), h('span', null, fmtPct(parent?.pct)),
          ),
          h('div', { className: 'name' }, s.name, h('span', { className: 'code' }, s.code)),
          h('div', { className: 'price-row' },
            h('span', { className: 'price ' + signCls(s.pct) }, fmtPrice(s.price)),
            h('span', { className: 'chg ' + signCls(s.pct) }, (periodWord ? periodWord + ' ' : '') + fmtPct(s.pct)),
            h('span', { className: 'chg ' + signCls(s.pct) },
              s.price == null ? '—'
                : period !== 'day'
                  ? (s.pct == null ? '—' : fmtSigned(s.price - s.price / (1 + s.pct / 100), 3))
                  : (s.prevClose != null ? fmtSigned(s.price - s.prevClose, 3) : '—')),
          ),
        ),
        h('div', { className: 'spark' },
          h('svg', { viewBox: '0 0 298 40', preserveAspectRatio: 'none' },
            spark ? [
              h('path', { key: 'a', d: spark.area, fill: spark.color, opacity: '.13' }),
              h('path', { key: 'l', d: spark.line, fill: 'none', stroke: spark.color, strokeWidth: 1.3 }),
              h('line', { key: 'b', x1: 0, x2: 298, y1: spark.baseY, y2: spark.baseY, stroke: '#5b6574', strokeWidth: 1, strokeDasharray: '2 3' }),
              h('circle', { key: 'c', cx: spark.lastX, cy: spark.lastY, r: 2, fill: spark.color }),
            ] : null,
          ),
          h('div', { className: 'spark-note' },
            spark ? `分时 · 昨收 ${spark.base.toFixed(3)} · ${spark.n} 点`
              : minute.failed ? '分时不可用（接口受限）' : '分时加载中…'),
        ),
        h('div', { className: 'grid' },
          cells.map(([k, v]) => h('div', { className: 'cell', key: k },
            h('div', { className: 'k' }, k),
            h('div', { className: 'v' + (k === '最高' ? ' up' : k === '最低' ? ' down' : '') }, v),
          )),
        ),
        peerRows.length ? h('div', { className: 'peers' },
          h('div', { className: 'pt' }, '同行业 · 按流通市值'),
          peerRows.map((p) => h('div', {
            className: 'prow', key: p.code,
            onClick: () => onPeer(p.code),
          },
            h('span', { className: 'pn' }, p.name),
            h('span', { className: 'pc' }, p.code),
            h('span', { className: 'pp ' + signCls(p.pct) }, fmtPct(p.pct)),
          )),
        ) : null,
        h('div', { className: 'actions' },
          h('button', {
            className: 'btn sm',
            onClick: () => toggleWatchStock(code, s.name, { db, updateDb, pushToast }),
          }, inWatch ? '✓ 已在自选' : '+ 自选'),
          h('button', { className: 'btn sm', onClick: () => onOpenAlerts(code) }, '预警'),
          h('button', { className: 'btn sm', onClick: () => onKline(code) }, 'K 线'),
        ),
      );
    }

    function IndustryPanel({ snap, inds, setInds, onClose }) {
      const [q, setQ] = useState('');
      const list = useMemo(() => {
        if (!snap) return [];
        const needle = q.trim().toLowerCase();
        return snap.industries
          .filter((i) => !needle || i.name.toLowerCase().includes(needle) || String(i.sw1 || '').toLowerCase().includes(needle))
          .slice()
          .sort((a, b) => String(a.sw1).localeCompare(String(b.sw1), 'zh') || a.name.localeCompare(b.name, 'zh'));
      }, [snap, q]);

      return h('div', { className: 'dropdown', id: 'indDrop', onClick: (e) => e.stopPropagation() },
        h('div', { className: 'drop-head' },
          h('span', null, `申万二级 · 多选`),
          h('span', null,
            h('button', { onClick: () => setInds(new Set(snap?.industries.map((i) => i.name) || [])) }, '全选'),
            h('button', { onClick: () => setInds(new Set()) }, '清空'),
          ),
        ),
        h('input', {
          className: 'input drop-search', value: q, placeholder: '搜索二级行业 / 一级', autoComplete: 'off',
          onChange: (e) => setQ(e.target.value),
        }),
        h('div', { className: 'drop-list' },
          list.map((i) => h('label', { className: 'inditem', key: i.name },
            h('input', {
              type: 'checkbox', checked: inds.has(i.name),
              onChange: (e) => {
                const next = new Set(inds);
                if (e.target.checked) next.add(i.name); else next.delete(i.name);
                setInds(next);
              },
            }),
            h('span', null, h('i', { className: 'sw1' }, i.sw1), i.name),
            h('em', { className: signCls(i.pct) }, fmtPct(i.pct)),
          )),
          list.length ? null : h('div', { className: 'empty sm', style: { gridColumn: '1 / -1' } }, '没有匹配的行业'),
        ),
      );
    }

    function MapView(props) {
      const { snap, daySnap, period = 'day', periodState = null, db, updateDb, inds, setInds, metric, pushToast, onKline, onOpenAlerts, locate, onLocate, active = true, overlayOpen = false } = props;
      const periodWord = period === 'week' ? '本周' : period === 'month' ? '本月' : '';
      const pctScale = period === 'week' ? 10 : period === 'month' ? 20 : 5;
      const detailSnap = daySnap || snap;
      const [mapRef, size] = useElementSize();
      const [hover, setHover] = useState(null);
      const [detail, setDetail] = useState(null); // 点击个股后打开详情浮卡的股票代码
      const [hint, setHint] = useState('');
      const [search, setSearch] = useState('');
      const [searchPicked, setSearchPicked] = useState('');
      const hideTimer = useRef(null);
      const watchSet = useMemo(() => new Set(db.watch), [db.watch]);
      const pickedStock = searchPicked ? (snap?.stocks || []).find((s) => s.code === searchPicked) : null;

      const layout = useMemo(() => buildMapLayout(snap, inds, metric, size.w, size.h), [snap, inds, metric, size.w, size.h]);

      const hoveredStock = hover?.kind === 'stock' ? snap?.stocks.find((s) => s.code === hover.code) : null;
      const hoveredSw2 = hover?.kind === 'sw2' ? hover.name : hoveredStock?.sw2 || null;
      const hoveredSw1 = hover?.kind === 'sw1' ? hover.name : hoveredStock?.sw1 || (hoveredSw2 ? snap?.industries.find((i) => i.name === hoveredSw2)?.sw1 : null);

      const clearHide = () => { if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; } };
      const scheduleHide = () => {
        clearHide();
        hideTimer.current = setTimeout(() => setHover(null), 200);
      };

      const detailStock = detail && detailSnap ? detailSnap.stocks.find((s) => s.code === detail) : null;

      // 关闭浮卡后，鼠标停在原地时浏览器会补发一次 mouseenter，会让正下方不相干的股票弹出小卡；
      // 所以关闭时记下鼠标位置，直到鼠标真的移动（≥6px）之前不响应悬停。
      const lastMouse = useRef({ x: -100, y: -100 });
      const quiet = useRef(null);

      const onEnter = useCallback((t) => {
        if (quiet.current) return;
        clearHide();
        setHover({ kind: 'stock', code: t.code });
      }, []);
      const onLeave = useCallback(() => { scheduleHide(); }, []);
      // 点击个股：收起跟随鼠标的小卡，打开详情浮卡（原来的「跳东方财富」挪进了浮卡的按钮里）
      const onOpen = useCallback((t) => { quiet.current = null; clearHide(); setHover(null); setDetail(t.code); }, []);
      const closeDetail = useCallback(() => { quiet.current = { ...lastMouse.current }; setDetail(null); }, []);
      const onMapMove = (e) => {
        lastMouse.current = { x: e.clientX, y: e.clientY };
        const q0 = quiet.current;
        if (!q0 || Math.hypot(e.clientX - q0.x, e.clientY - q0.y) < 6) return;
        quiet.current = null;
        const code = e.target.closest ? e.target.closest('.tile')?.dataset.code : null;
        if (code) { clearHide(); setHover({ kind: 'stock', code }); }
      };

      // 切到别的页签就关掉浮卡，回来时看到的是干净的云图
      useEffect(() => { if (!active) setDetail(null); }, [active]);

      const lastLocate = useRef(null);
      useEffect(() => {
        if (!locate || lastLocate.current === locate || !layout.count) return;
        const t = layout.sectors.flatMap((x) => x.industries).flatMap((x) => x.tiles).find((x) => x.code === locate.code);
        if (!t) return;
        clearHide();
        setHover({ kind: 'stock', code: t.code });
        lastLocate.current = locate;
      }, [locate, layout]);

      const onSearchQuery = (text) => {
        setSearch(text);
        setSearchPicked('');
      };
      const onSearchPick = (st) => {
        setSearch(`${st.name} ${st.code}`);
        setSearchPicked(st.code);
        if (inds && !inds.has(st.sw2)) {
          const next = new Set(inds);
          next.add(st.sw2);
          setInds(next);
        }
        if (onLocate) onLocate(st.code);
      };

      useEffect(() => {
        if (!layout.count && inds && inds.size) setHint('当前行业筛选下没有可展示的股票');
        else setHint('');
      }, [layout.count, inds]);

      const stats = snap?.meta || {};
      const info = snap ? [
        h('span', { className: 'i', key: 'i' }, 'ⓘ'),
        h('span', { key: 'txt', id: 'infoText' },
          periodWord ? h('span', { key: 'pd', className: 'pd-period' },
            periodWord, periodState?.since ? `（${periodState.since.slice(5)} 收盘起）` : '', ' · ') : null,
          h('b', null, stats.universe), ' 只 A 股 · ',
          h('b', null, stats.sectorCount), ' 一级 / ', h('b', null, stats.industryCount), ' 二级 · ',
          '覆盖流通市值 ', h('b', null, stats.coverage == null ? '—' : (stats.coverage * 100).toFixed(1) + '%'), ' · ',
          '加权 ', h('b', { className: signCls(stats.weightedPct) }, fmtPct(stats.weightedPct)), ' · ',
          '涨 ', h('b', { className: 'up' }, stats.sample?.up ?? '—'),
          ' / 跌 ', h('b', { className: 'down' }, stats.sample?.down ?? '—'),
          ' / 平 ', h('b', null, stats.sample?.flat ?? '—'),
          stats.tickTime ? ` · ${stats.tickTime}` : '',
          stats.live === false ? ' · 缓存' : '',
        ),
      ] : [h('span', { key: 'load', className: 'i' }, '加载快照…')];

      return h('main', { id: 'mapView' },
        h('div', { id: 'info' },
          ...info,
          h('div', { id: 'infoRight' },
            snap ? h('div', { className: 'map-search' },
              h('span', { className: 'map-search-icon', 'aria-hidden': true },
                h('svg', { viewBox: '0 0 24 24', width: 12, height: 12, fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
                  h('circle', { cx: 11, cy: 11, r: 7 }),
                  h('path', { d: 'M20 20l-3.6-3.6' }),
                ),
              ),
              h(StockPicker, {
                inputId: 'mapStockSearch', stocks: snap?.stocks, query: search, selected: pickedStock, held: watchSet,
                onQuery: onSearchQuery, onPick: onSearchPick,
                placeholder: '搜索股票名称或代码', tagLabel: '已自选',
              }),
            ) : null,
            h('div', { id: 'legend' },
              h('span', null, `-${pctScale}%`),
              h('i', {
                className: 'track',
                style: { background: 'linear-gradient(90deg,rgb(50,204,90),rgb(43,150,80),rgb(66,67,85),rgb(199,62,67),rgb(246,52,56))' },
              }),
              h('span', null, `+${pctScale}%`),
            ),
          ),
        ),
        h('div', { id: 'map', ref: mapRef, onMouseLeave: scheduleHide, onMouseMove: onMapMove },
          layout.sectors.map((sec) => {
            const secCls = 'sector' + (hoveredSw1 === sec.name && hover?.kind === 'sw1' ? ' ih' : '') + (hoveredSw1 === sec.name && (hover?.kind === 'stock' || hover?.kind === 'sw2') ? ' hdr-sh' : '');
            return h('section', {
              key: sec.name, className: secCls, 'data-sw1': sec.name,
              style: { left: sec.x, top: sec.y, width: sec.w, height: sec.h },
            },
              h('div', {
                className: 'sec-head', style: { height: sec.headH },
                onMouseEnter: () => { if (quiet.current) return; clearHide(); setHover({ kind: 'sw1', name: sec.name }); },
              },
                h('span', { className: 'nm' }, sec.name),
                h('span', { className: 'pct ' + signCls(sec.pct) }, fmtPct(sec.pct)),
              ),
              h('div', { className: 'sec-body', style: { top: sec.headH } },
                sec.industries.map((ind) => {
                  const indCls = 'industry' + (hoveredSw2 === ind.name && hover?.kind === 'sw2' ? ' ih' : '') + (hoveredSw2 === ind.name && hover?.kind === 'stock' ? ' sh' : '');
                  return h('div', {
                    key: ind.name, className: indCls, 'data-sw2': ind.name,
                    style: { left: ind.x, top: ind.y, width: ind.w, height: ind.h },
                  },
                    ind.showHead ? h('div', {
                      className: 'ind-head' + (ind.w < 72 ? ' narrow' : ''), style: { height: ind.subH },
                      onMouseEnter: () => { if (quiet.current) return; clearHide(); setHover({ kind: 'sw2', name: ind.name }); },
                    },
                      h('span', { className: 'nm' }, ind.name),
                      h('span', { className: 'pct ' + signCls(ind.pct) }, fmtPct(ind.pct)),
                    ) : null,
                    h('div', { className: 'ind-body', style: { top: ind.subH } },
                      ind.tiles.map((t) => h(Tile, {
                        key: t.code, t, hot: (hover?.kind === 'stock' && hover.code === t.code) || detail === t.code,
                        located: locate?.code === t.code,
                        onEnter, onLeave, onOpen, scale: pctScale,
                      })),
                    ),
                  );
                }),
              ),
            );
          }),
          hint ? h('div', { id: 'mapHint' }, hint) : null,
          layout.count ? null : h('div', { id: 'mapHint' }, !snap ? '加载快照…' : '没有可展示的股票'),
          period !== 'day' && periodState && !periodState.ready ? h('div', { id: 'periodMask' },
            h('div', { className: 'pm-card' },
              periodState.error ? [
                h('strong', { key: 't' }, `${periodWord}涨跌幅加载失败`),
                h('div', { key: 'e', className: 'pm-sub' }, periodState.error),
                h('button', { key: 'r', className: 'btn sm', onClick: periodState.retry }, '重试'),
              ] : [
                h('strong', { key: 't' }, `正在加载${periodWord}涨跌幅…`),
                h('div', { key: 's', className: 'pm-sub' },
                  periodState.total ? `${periodState.done} / ${periodState.total} 只` : '正在准备…'),
              ],
            ),
          ) : null,
          detail && snap ? h(StockDetailCard, {
            key: detail, code: detail, stock: detailStock, snap: detailSnap, db, updateDb, pushToast, onKline, onOpenAlerts,
            onClose: closeDetail, blocked: overlayOpen,
          }) : null,
        ),
        hoveredStock && !detail ? h(StockCard, {
          key: hoveredStock.code,
          code: hoveredStock.code,
          snap, period, db, updateDb, pushToast, onKline, onOpenAlerts,
          onPeer: (c) => setHover({ kind: 'stock', code: c }),
          onCardEnter: clearHide,
          onCardLeave: scheduleHide,
        }) : null,
      );
    }

    /* --------------------------------------------------------- 图表 */

    function sessionMinute(time) {
      const [h, m] = String(time || '09:30').split(':').map(Number);
      const minutes = (h || 0) * 60 + (m || 0);
      if (minutes <= 690) return Math.max(0, minutes - 570);
      return 120 + Math.max(0, minutes - 780);
    }

    function nicePctStep(maxAbs) {
      const steps = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 3, 4, 5, 8, 10, 12, 16, 20];
      const target = Math.max(0.05, maxAbs / 4);
      return steps.find((s) => s >= target) || 20;
    }

    function sizeCanvas(cv, box) {
      if (!cv || !box) return null;
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (W < 20 || H < 20) return null;
      const dpr = window.devicePixelRatio || 1;
      const pw = Math.floor(W * dpr);
      const ph = Math.floor(H * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
        cv.style.width = W + 'px';
        cv.style.height = H + 'px';
      }
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      return { ctx, W, H };
    }

    function useCanvasDraw(draw, deps) {
      const boxRef = useRef(null);
      const canvasRef = useRef(null);
      const [size, setSize] = useState({ w: 0, h: 0 });
      useLayoutEffect(() => {
        const box = boxRef.current;
        if (!box) return undefined;
        const ro = new ResizeObserver(() => setSize({ w: box.clientWidth, h: box.clientHeight }));
        ro.observe(box);
        setSize({ w: box.clientWidth, h: box.clientHeight });
        return () => ro.disconnect();
      }, []);
      useLayoutEffect(() => {
        const cv = canvasRef.current;
        const box = boxRef.current;
        if (!cv || !box) return;
        const sized = sizeCanvas(cv, box);
        if (sized) draw(sized.ctx, sized.W, sized.H);
      }, [size, ...deps]);
      return { boxRef, canvasRef, size };
    }

    function pickIndex(geom, clientX, rect) {
      if (!geom || !geom.xs || !geom.xs.length) return null;
      const x = clientX - rect.left;
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < geom.xs.length; i++) {
        const d = Math.abs(geom.xs[i] - x);
        if (d < bestD) { bestD = d; best = i; }
      }
      return best;
    }

    function WatchMinuteChart({ bars, base, hover, setHover, linePct }) {
      const geomRef = useRef(null);
      const { boxRef, canvasRef } = useCanvasDraw((ctx, W, H) => {
        if (!bars.length) {
          ctx.fillStyle = '#5b6574';
          ctx.font = '11px -apple-system,sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText('暂无分时数据', 12, 22);
          geomRef.current = null;
          return;
        }
        const padL = 8, padR = 100, padT = 18, padB = 22;
        const cw = Math.max(10, W - padL - padR);
        const ch = Math.max(10, H - padT - padB);
        const priceH = ch * 0.72;
        const volGap = ch * 0.06;
        const volH = ch * 0.20;
        const volTop = padT + priceH + volGap;

        const dayList = [];
        for (const b of bars) if (!dayList.includes(b.day)) dayList.push(b.day);
        const dayIdx = new Map(dayList.map((d, i) => [d, i]));
        const xVals = bars.map((b) => (dayIdx.get(b.day) || 0) * 240 + sessionMinute(b.time));
        const oneDay = dayList.length === 1;
        /* 1 日分时按「已走完的时段」缩放：开盘半小时也不会把线挤在最左边；
           3/5 日仍按完整交易日铺开。 */
        const dataMax = xVals.length ? Math.max(...xVals) : 0;
        const minX = 0;
        const maxX = oneDay
          ? Math.max(30, Math.min(240, dataMax))
          : Math.max(...xVals, (dayList.length - 1) * 240 + 240);
        const spanX = Math.max(1, maxX - minX);
        const X = (v) => padL + ((v - minX) / spanX) * cw;
        const minuteLabel = (v) => {
          if (v >= 240) return '15:00';
          if (v === 120) return maxX > 120 ? '11:30/13:00' : '11:30';
          const total = v <= 120 ? 570 + v : 780 + (v - 120);
          const hh = Math.floor(total / 60);
          const mm = Math.round(total % 60);
          return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
        };

        const prices = bars.map((b) => b.price);
        const avgs = bars.map((b) => b.avg || b.price);
        const loP = Math.min(...prices, ...avgs, base);
        const hiP = Math.max(...prices, ...avgs, base);
        const maxAbs = Math.max(Math.abs((loP / base - 1) * 100), Math.abs((hiP / base - 1) * 100), 0.3);
        const step = nicePctStep(maxAbs);
        const axisMax = Math.ceil(maxAbs / step) * step;
        const lo = base * (1 - axisMax / 100);
        const hi = base * (1 + axisMax / 100);
        const Y = (v) => padT + ((hi - v) / (hi - lo)) * priceH;

        ctx.font = '9px "SF Mono",Menlo,monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        for (let p = -axisMax; p <= axisMax + 1e-9; p += step) {
          const price = base * (1 + p / 100);
          const yy = Y(price);
          ctx.strokeStyle = p === 0 ? '#5b6574' : '#1b212b';
          ctx.setLineDash(p === 0 ? [3, 3] : []);
          ctx.beginPath();
          ctx.moveTo(padL, yy);
          ctx.lineTo(padL + cw, yy);
          ctx.stroke();
          ctx.setLineDash([]);
          const tone = p > 0 ? '#ff6b7a' : p < 0 ? '#48d597' : '#5b6574';
          ctx.fillStyle = tone;
          ctx.fillText(price.toFixed(3), padL + cw + 4, yy);
          ctx.fillText(`${p > 0 ? '+' : ''}${p.toFixed(2)}%`, padL + cw + 56, yy);
        }

        ctx.textAlign = 'center';
        if (oneDay) {
          const step = maxX <= 30 ? 10 : maxX <= 60 ? 15 : maxX <= 120 ? 30 : 60;
          for (let v = 0; v <= maxX + 1e-9; v += step) {
            const xx = X(v);
            ctx.strokeStyle = '#1b212b';
            ctx.beginPath();
            ctx.moveTo(xx, padT);
            ctx.lineTo(xx, volTop + volH);
            ctx.stroke();
            ctx.fillStyle = '#5b6574';
            ctx.fillText(minuteLabel(v), clamp(xx, padL + 24, padL + cw - 24), H - 6);
          }
        } else {
          dayList.forEach((d, i) => {
            if (i > 0) {
              const xx = X(i * 240);
              ctx.strokeStyle = '#1b212b';
              ctx.beginPath();
              ctx.moveTo(xx, padT);
              ctx.lineTo(xx, volTop + volH);
              ctx.stroke();
            }
            const center = X(i * 240 + 120);
            ctx.fillStyle = '#5b6574';
            ctx.fillText(d.slice(5), clamp(center, padL + 20, padL + cw - 20), H - 6);
          });
        }

        const vmax = Math.max(1, ...bars.map((b) => b.v || 0));
        const bw = Math.max(1, Math.min(18, (cw / Math.max(1, bars.length)) * 0.7));
        bars.forEach((b, i) => {
          const up = i > 0 ? b.price >= bars[i - 1].price : true;
          ctx.globalAlpha = 0.5;
          ctx.fillStyle = up ? '#ff4d5e' : '#35d08a';
          const vh = Math.max(0, ((b.v || 0) / vmax) * volH);
          ctx.fillRect(X(xVals[i]) - bw / 2, volTop + volH - vh, bw, vh);
          ctx.globalAlpha = 1;
        });
        ctx.strokeStyle = '#1b212b';
        ctx.beginPath();
        ctx.moveTo(padL, volTop + volH);
        ctx.lineTo(padL + cw, volTop + volH);
        ctx.stroke();

        const lastPct = linePct != null ? linePct : (bars[bars.length - 1].price / base - 1) * 100;
        const lineColor = lastPct >= 0 ? '#ff5a5f' : '#35d08a';
        const fill = ctx.createLinearGradient(0, padT, 0, padT + priceH);
        fill.addColorStop(0, lastPct >= 0 ? 'rgba(255,90,95,.22)' : 'rgba(53,208,138,.22)');
        fill.addColorStop(1, lastPct >= 0 ? 'rgba(255,90,95,.02)' : 'rgba(53,208,138,.02)');
        ctx.beginPath();
        ctx.moveTo(X(xVals[0]), Y(bars[0].price));
        for (let i = 1; i < bars.length; i++) ctx.lineTo(X(xVals[i]), Y(bars[i].price));
        ctx.lineTo(X(xVals[xVals.length - 1]), padT + priceH);
        ctx.lineTo(X(xVals[0]), padT + priceH);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(X(xVals[0]), Y(bars[0].price));
        for (let i = 1; i < bars.length; i++) ctx.lineTo(X(xVals[i]), Y(bars[i].price));
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1.25;
        ctx.lineJoin = 'round';
        ctx.stroke();

        ctx.beginPath();
        let prevDay = '';
        let began = false;
        bars.forEach((b, i) => {
          if (b.day !== prevDay) { prevDay = b.day; began = false; }
          const xx = X(xVals[i]);
          const yy = Y(b.avg || b.price);
          if (!began) { ctx.moveTo(xx, yy); began = true; }
          else ctx.lineTo(xx, yy);
        });
        ctx.strokeStyle = '#e8c34a';
        ctx.lineWidth = 1.05;
        ctx.stroke();

        ctx.strokeStyle = '#7a8496';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(padL, Y(base));
        ctx.lineTo(padL + cw, Y(base));
        ctx.stroke();
        ctx.setLineDash([]);

        if (hover != null && bars[hover]) {
          const b = bars[hover];
          const xx = X(xVals[hover]);
          const yy = Y(b.price);
          ctx.strokeStyle = '#8b95a6';
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(xx, padT);
          ctx.lineTo(xx, volTop + volH);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(padL, yy);
          ctx.lineTo(padL + cw, yy);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = lineColor;
          ctx.beginPath();
          ctx.arc(xx, yy, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#2a3140';
          const tagY = clamp(yy - 8, padT, padT + priceH - 16);
          ctx.fillRect(padL + cw + 1, tagY, 58, 16);
          ctx.fillStyle = '#e6eaf0';
          ctx.textAlign = 'left';
          ctx.font = '10px "SF Mono",Menlo,monospace';
          ctx.fillText(b.price.toFixed(3), padL + cw + 5, tagY + 8);
        }

        geomRef.current = { xs: bars.map((_, i) => X(xVals[i])), bars };
      }, [bars, base, hover, linePct]);

      return h('div', { className: 'wd-chart-wrap', ref: boxRef },
        h('canvas', {
          ref: canvasRef,
          onMouseMove: (e) => {
            const idx = pickIndex(geomRef.current, e.clientX, e.currentTarget.getBoundingClientRect());
            if (idx != null) setHover(idx);
          },
          onMouseLeave: () => setHover(null),
        }),
      );
    }

    function WatchKlineChart({ bars, start, end, hover, setHover }) {
      const geomRef = useRef(null);
      const vis = useMemo(() => (bars.length ? bars.slice(start, end) : []), [bars, start, end]);
      const { boxRef, canvasRef } = useCanvasDraw((ctx, W, H) => {
        if (!vis.length) {
          ctx.fillStyle = '#5b6574';
          ctx.font = '11px -apple-system,sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText('暂无数据', 12, 22);
          geomRef.current = null;
          return;
        }
        const padL = 8, padR = 54, padT = 16, padB = 20;
        const cw = Math.max(10, W - padL - padR);
        const ch = Math.max(10, H - padT - padB);
        const priceH = ch * 0.74;
        const volGap = ch * 0.06;
        const volH = ch * 0.20;
        const volTop = padT + priceH + volGap;

        let lo = Infinity, hi = -Infinity;
        for (const b of vis) {
          if (b.l < lo) lo = b.l;
          if (b.h > hi) hi = b.h;
          for (const key of ['ma5', 'ma20']) {
            const v = b[key];
            if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; }
          }
        }
        if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) {
          hi = (hi || 1) * 1.01 + 0.01;
          lo = (lo || 0) * 0.99 - 0.01;
        }
        const pad = (hi - lo) * 0.06 || 0.01;
        lo -= pad;
        hi += pad;
        const y = (v) => padT + ((hi - v) / (hi - lo)) * priceH;
        const cx = (i) => padL + (i + 0.5) * (cw / vis.length);
        const bw = cw / vis.length;

        ctx.font = '9px "SF Mono",Menlo,monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        for (let g = 0; g <= 2; g++) {
          const v = hi - ((hi - lo) * g) / 2;
          const yy = y(v);
          ctx.strokeStyle = '#1b212b';
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.fillStyle = '#5b6574';
          ctx.fillText(v.toFixed(3), padL + cw + 4, yy);
        }

        const vmax = Math.max(1, ...vis.map((b) => b.v || 0));
        const bodyW = Math.max(1, bw * 0.6);
        vis.forEach((b, i) => {
          const x = cx(i);
          const up = b.c >= b.o;
          const color = up ? '#ff4d5e' : '#35d08a';
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y(b.h)); ctx.lineTo(x, y(b.l)); ctx.stroke();
          ctx.fillStyle = color;
          const yo = y(b.o);
          const yc = y(b.c);
          const top = Math.min(yo, yc);
          const hh = Math.max(1, Math.abs(yc - yo));
          ctx.fillRect(x - bodyW / 2, top, bodyW, hh);
          const vh = Math.max(0, ((b.v || 0) / vmax) * volH);
          ctx.globalAlpha = 0.5;
          ctx.fillRect(x - bodyW / 2, volTop + volH - vh, bodyW, vh);
          ctx.globalAlpha = 1;
        });

        const drawMA = (key, color) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          let began = false;
          vis.forEach((b, i) => {
            const v = b[key];
            if (v == null) { began = false; return; }
            const X = cx(i), Y = y(v);
            if (!began) { ctx.moveTo(X, Y); began = true; }
            else ctx.lineTo(X, Y);
          });
          ctx.stroke();
        };
        drawMA('ma5', '#f5a623');
        drawMA('ma20', '#d7dde8');

        ctx.strokeStyle = '#1b212b';
        ctx.beginPath(); ctx.moveTo(padL, volTop + volH); ctx.lineTo(padL + cw, volTop + volH); ctx.stroke();

        ctx.fillStyle = '#5b6574';
        ctx.textAlign = 'center';
        const ticks = Math.min(3, vis.length);
        for (let t = 0; t < ticks; t++) {
          const i = Math.round((t * (vis.length - 1)) / Math.max(1, ticks - 1));
          const label = String(vis[i].d).slice(5);
          ctx.fillText(label, clamp(cx(i), padL + 20, padL + cw - 20), H - 7);
        }

        if (hover != null && vis[hover]) {
          const i = clamp(hover, 0, vis.length - 1);
          const b = vis[i];
          const x = cx(i);
          const yy = y(b.c);
          ctx.strokeStyle = '#7a8496';
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, volTop + volH); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.setLineDash([]);
          const tagY = clamp(yy - 8, padT, padT + priceH - 16);
          ctx.fillStyle = '#2a3140';
          ctx.fillRect(padL + cw + 1, tagY, 58, 16);
          ctx.fillStyle = '#e6eaf0';
          ctx.textAlign = 'left';
          ctx.font = '10px "SF Mono",Menlo,monospace';
          ctx.fillText(b.c.toFixed(3), padL + cw + 5, tagY + 8);
        }

        geomRef.current = { xs: vis.map((_, i) => cx(i)), vis };
      }, [vis, hover]);

      return h('div', { className: 'wd-chart-wrap', ref: boxRef },
        h('canvas', {
          ref: canvasRef,
          onMouseMove: (e) => {
            const idx = pickIndex(geomRef.current, e.clientX, e.currentTarget.getBoundingClientRect());
            if (idx != null) setHover(idx);
          },
          onMouseLeave: () => setHover(null),
        }),
      );
    }

    function EquitySpark({ pts }) {
      if (pts.length < 2) {
        return h('div', { className: 'empty sm', style: { padding: '10px 0', textAlign: 'left', fontSize: '10.5px' } },
          pts.length ? '今天开始记录组合净值，明日起显示曲线。' : '暂无持仓。');
      }
      const { boxRef, canvasRef } = useCanvasDraw((ctx, W, H) => {
        if (pts.length < 2) return;
        const pad = 4;
        const vals = pts.map((p) => p.plPct || 0);
        let lo = Math.min(0, ...vals);
        let hi = Math.max(0, ...vals);
        if (hi - lo < 0.5) { hi += 0.5; lo -= 0.5; }
        const X = (i) => pad + (i / (pts.length - 1)) * (W - pad * 2);
        const Y = (v) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
        const last = vals[vals.length - 1];
        const color = last >= 0 ? '#ff4d5e' : '#35d08a';
        ctx.strokeStyle = '#2a3140';
        ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(W, Y(0)); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        pts.forEach((p, i) => { const x = X(i), y = Y(p.plPct || 0); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(X(pts.length - 1), Y(last), 2.2, 0, Math.PI * 2); ctx.fill();
      }, [pts]);
      return h('div', { ref: boxRef, style: { height: 46, width: '100%' } },
        h('canvas', { ref: canvasRef }),
      );
    }

    /* --------------------------------------------------------- 自选 */

    function sliceMinuteDays(bars, days) {
      if (!bars.length) return [];
      const dates = [];
      for (const b of bars) if (!dates.includes(b.day)) dates.push(b.day);
      const keep = new Set(dates.slice(-days));
      return bars.filter((b) => keep.has(b.day));
    }

    function WatchCard({ code, stock, active, onSelect, onRemove, dragProps }) {
      const k = useKline(stock?.symbol, 'day', 30);
      const closes = k.bars.slice(-30).map((b) => b.c);
      let spark = null;
      if (closes.length >= 2) {
        let lo = Math.min(...closes);
        let hi = Math.max(...closes);
        if (hi - lo < 1e-9) { hi += 0.01; lo -= 0.01; }
        const W = 300, H = 30, pad = 2;
        const X = (i) => pad + (i / Math.max(1, closes.length - 1)) * (W - pad * 2);
        const Y = (v) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
        const line = closes.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
        const area = `${line}L${X(closes.length - 1).toFixed(1)},${H}L${X(0).toFixed(1)},${H}Z`;
        const color = (stock?.pct ?? 0) >= 0 ? 'var(--up)' : 'var(--down)';
        spark = h('svg', { className: 'wl-spark', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none' },
          h('path', { d: area, fill: color, opacity: '.12' }),
          h('path', { d: line, fill: 'none', stroke: color, strokeWidth: 1.2 }),
        );
      } else {
        spark = h('div', { className: 'wl-spark-empty' });
      }
      const name = stock?.name || code;
      const pct = stock?.pct;
      const sub = `${codeMarket(stock)} ${code}${stock?.sw2 ? ` · ${stock.sw2}` : ''}`;
      return h('div', {
        className: 'wl-card' + (active ? ' on' : '') + (dragProps?.marker ? ` wl-drop-${dragProps.marker}` : ''),
        'data-code': code,
        draggable: Boolean(dragProps),
        onDragStart: dragProps?.onDragStart,
        onDragEnd: dragProps?.onDragEnd,
      },
        h('button', {
          type: 'button', className: 'wl-card-main', title: `${name} · 按住拖动排序`,
          onClick: () => onSelect(code),
        },
          h('div', { className: 'wl-card-top' },
            h('span', { className: 'wl-card-name' }, name),
            h('span', { className: 'wl-card-chg ' + signCls(pct) }, fmtPct(pct)),
          ),
          h('div', { className: 'wl-card-sub' }, sub),
          h('div', { className: 'wl-card-row' },
            h('span', { className: 'wl-card-price ' + signCls(pct) }, fmtPrice(stock?.price)),
            h('span', { className: 'wl-card-meta' },
              `成交量 ${fmtVolHands(stock?.volume)} · 市盈率 ${stock?.pe == null ? '—' : stock.pe.toFixed(2)}`),
          ),
          spark,
        ),
        h('button', { type: 'button', className: 'wl-del', title: `移除 ${name}`, onClick: () => onRemove(code) }, '×'),
      );
    }

    /* actions：调用方想换掉头部那排操作按钮时传入（云图浮卡里不需要「在云图定位」）；不传就是自选页的默认三个 */
    function WatchDetail({ stock, code, snap, db, updateDb, pushToast, onLocate, onKline, onOpenAlerts, actions }) {
      const symbol = stock?.symbol;
      const daily = useKline(symbol, 'day', 320);
      const analysis = useMemo(
        () => (daily.bars.length ? analyzeWatch(stock, daily.bars) : null),
        [stock, daily.bars],
      );
      const [mode, setMode] = useState('minute');
      const [days, setDays] = useState(1);
      const [period, setPeriod] = useState('day');
      const [count, setCount] = useState(60);
      const [end, setEnd] = useState(0);
      const [hover, setHover] = useState(null);
      const minute = useMinute(symbol);
      const kline = useKline(symbol, period, period === 'day' ? 320 : period === 'week' ? 200 : 120);

      const minuteBars = useMemo(() => sliceMinuteDays(minute.data?.bars || [], days), [minute.data, days]);

      useEffect(() => { setHover(null); }, [mode, days, period, code]);
      useEffect(() => {
        if (kline.bars.length) {
          setEnd(kline.bars.length);
          setCount(period === 'day' ? 60 : period === 'week' ? 50 : 40);
        }
      }, [kline.bars, period]);

      if (!stock) {
        return h('div', { className: 'wd-empty' },
          h('strong', null, '行情不可用'),
          h('p', null, '该代码不在当前快照覆盖范围。'),
        );
      }

      const total = kline.bars.length;
      const cnt = total ? Math.min(count || 60, total) : 0;
      const e = total ? clamp(end || total, cnt || 1, total) : 0;
      const start = total ? Math.max(0, e - cnt) : 0;
      const visible = total ? kline.bars.slice(start, e) : [];

      const chg = stock.price != null && stock.prevClose != null ? stock.price - stock.prevClose : null;
      const trend = analysis?.trend || 'range';
      const scoreCls = watchScoreTone(analysis?.score);
      const base = stock.prevClose || minuteBars[0]?.price || 0;

      const mIdx = minuteBars.length
        ? (hover != null && mode === 'minute' ? clamp(hover, 0, minuteBars.length - 1) : minuteBars.length - 1)
        : -1;
      const mb = mIdx >= 0 ? minuteBars[mIdx] : null;
      const mbPct = mb && base ? (mb.price / base - 1) * 100 : null;

      const stats = [
        ['今开', fmtPrice(stock.open)],
        ['最高', fmtPrice(stock.high)],
        ['最低', fmtPrice(stock.low)],
        ['昨收', fmtPrice(stock.prevClose)],
        ['成交量', fmtVolHands(stock.volume)],
        ['成交额', fmtMoney(stock.amount)],
        ['换手', stock.turnover == null ? '—' : stock.turnover.toFixed(2) + '%'],
        ['量比', stock.ratio == null ? '—' : stock.ratio.toFixed(2)],
      ];

      const metrics = analysis ? [
        ['RSI(14)', analysis.rsi14 == null ? '—' : analysis.rsi14.toFixed(2),
          analysis.rsi14 != null && analysis.rsi14 >= 70 ? 'up' : analysis.rsi14 != null && analysis.rsi14 <= 30 ? 'down' : ''],
        ['MACD 柱', analysis.macd?.hist == null ? '—' : analysis.macd.hist.toFixed(4), signCls(analysis.macd?.hist)],
        ['20日年化波动', analysis.volatility20 == null ? '—' : analysis.volatility20.toFixed(2) + '%', ''],
        ['ATR(14)', analysis.atr14 == null ? '—' : analysis.atr14.toFixed(2), ''],
        ['20日涨跌', fmtPct(analysis.return20), signCls(analysis.return20)],
        ['60日涨跌', fmtPct(analysis.return60), signCls(analysis.return60)],
        ['量比', analysis.volumeRatio == null ? '—' : analysis.volumeRatio.toFixed(2), ''],
        ['样本', `${analysis.bars} 根`, ''],
      ] : [];

      const signals = analysis
        ? analysis.signals.slice(0, 8).map((c) => {
          const meta = WATCH_SIGNAL[c];
          return meta ? h('span', { className: 'wd-signal ' + meta[1], key: c }, meta[0]) : null;
        })
        : [];

      const rangeText = visible.length
        ? `${visible[0].d} ~ ${visible[visible.length - 1].d} · ${visible.length} 根`
        : daily.loading || kline.loading ? '加载中…' : (kline.failed ? 'K 线加载失败' : '暂无数据');

      return h('section', { className: 'wd-detail' },
        h('div', { className: 'wd-head' },
          h('div', null,
            h('div', { className: 'wd-name-row' },
              h('h1', { className: 'wd-title' }, stock.name),
              h('span', { className: 'wd-code' }, `${codeMarket(stock)} ${stock.code}`),
              analysis ? h('span', { className: 'wd-trend ' + watchTrendTone(trend) }, WATCH_TREND_LABEL[trend]) : null,
            ),
            h('div', { className: 'wd-price-row' },
              h('span', { className: 'wd-price ' + signCls(stock.pct) }, fmtPrice(stock.price)),
              h('span', { className: 'wd-change ' + signCls(stock.pct) }, `${chg == null ? '—' : fmtSigned(chg, 3)} ${fmtPct(stock.pct)}`),
            ),
            h('div', { className: 'wd-asof' }, `最新交易日 ${analysis?.lastDate || '—'} · 行情时间 ${fmtQuoteTs(stock.ts)}`),
            h('div', { style: { display: 'flex', gap: 8, marginTop: 6 } },
              actions || [
                h('button', { key: 'loc', type: 'button', className: 'wd-locate', onClick: () => onLocate(stock.code) }, '在云图定位'),
                h('button', { key: 'alert', type: 'button', className: 'wd-locate', onClick: () => onOpenAlerts(stock.code) }, '加预警'),
                h('button', { key: 'k', type: 'button', className: 'wd-locate', onClick: () => onKline(stock.code) }, 'K 线弹窗'),
              ],
            ),
          ),
          h('div', { className: 'wd-side-stats' },
            h('div', { className: 'wd-side' },
              h('span', null, '20日'),
              h('strong', { className: signCls(analysis?.return20) }, fmtPct(analysis?.return20)),
            ),
            h('div', { className: 'wd-side' },
              h('span', null, '60日'),
              h('strong', { className: signCls(analysis?.return60) }, fmtPct(analysis?.return60)),
            ),
            h('div', { className: 'wd-side' },
              h('span', null, '量化评分'),
              h('strong', { className: scoreCls }, analysis ? analysis.score : '—'),
            ),
          ),
        ),
        h('div', { className: 'wd-stats' },
          stats.map(([k, v]) => h('div', { className: 'wd-stat', key: k }, h('span', null, k), h('strong', null, v))),
        ),
        h('div', { className: 'wd-meta' },
          h('span', null, '市盈率 ', h('b', null, stock.pe == null ? '—' : stock.pe.toFixed(2))),
          h('span', null, '市净率 ', h('b', null, stock.pb == null ? '—' : stock.pb.toFixed(2))),
          h('span', null, '总市值 ', h('b', null, fmtMoney(stock.mktcap))),
          h('span', null, '流通市值 ', h('b', null, fmtMoney(stock.nmc))),
          h('span', null, '行情时间 ', h('b', null, fmtQuoteTs(stock.ts))),
        ),
        h('div', { className: 'wd-chart-card' },
          h('div', { className: 'wd-chart-top' },
            h('div', { className: 'wd-periods' },
              [['minute', '分时'], ['kline', 'K线']].map(([k, l]) => h('button', {
                key: k, type: 'button', className: mode === k ? 'on' : '',
                onClick: () => setMode(k),
              }, l)),
            ),
            h('div', { className: 'wd-periods' },
              mode === 'minute'
                ? [1, 3, 5].map((d) => h('button', {
                  key: d, type: 'button', className: days === d ? 'on' : '',
                  onClick: () => setDays(d),
                }, `${d}日`))
                : [['day', '日线'], ['week', '周线'], ['month', '月线']].map(([k, l]) => h('button', {
                  key: k, type: 'button', className: period === k ? 'on' : '',
                  onClick: () => setPeriod(k),
                }, l)),
            ),
          ),
          mode === 'minute' ? h('div', null,
            h('div', { className: 'wd-chart-head' },
              h('span', { className: 'wd-chart-title ' + signCls(stock.pct) }, `分时（${days}日）`),
              h('span', { className: 'wd-minute-head' },
                mb ? [
                  h('span', { className: 'mh-time', key: 't' }, `${mb.t.slice(5, 10)} ${mb.time}`),
                  h('span', { className: 'mh-price ' + signCls(mbPct), key: 'p' }, mb.price.toFixed(3)),
                  h('span', { className: 'mh-pct ' + signCls(mbPct), key: 'c' }, fmtPct(mbPct)),
                  h('span', { className: 'mh-avg', key: 'a' }, '均 ', h('b', null, mb.avg.toFixed(3))),
                ] : h('span', { className: 'mh-time' },
                  minute.failed ? '分时数据加载失败' : minute.loading ? '加载中…' : '暂无分时数据'),
              ),
              h('span', { className: 'wd-source' }, '新浪 1 分钟'),
            ),
            h('div', { className: 'wd-minute-legend' },
              mb ? [
                h('span', { className: 'ml-price', key: 'p' },
                  h('i', { style: { background: mbPct >= 0 ? 'var(--up)' : 'var(--down)' } }),
                  '价格 ', h('b', { className: signCls(mbPct) }, mb.price.toFixed(3))),
                h('span', { className: 'ml-avg', key: 'a' }, h('i', null), '均价 ', h('b', null, mb.avg.toFixed(3))),
                h('span', { className: 'ml-time', key: 't' }, `← ${mb.t.slice(5, 10)} ${mb.time}`),
              ] : null,
            ),
            h(WatchMinuteChart, {
              bars: minuteBars, base: base || 1, hover, setHover,
              linePct: stock.pct != null ? stock.pct : null,
            }),
          ) : h('div', null,
            h('div', { className: 'wd-chart-head' },
              h('span', { className: 'wd-chart-title' }, '价格走势'),
              h('div', { className: 'wd-legend' },
                h('span', null, h('i', { style: { background: 'var(--up)' } }), '涨'),
                h('span', null, h('i', { style: { background: 'var(--down)' } }), '跌'),
                h('span', null, h('i', { style: { background: '#f5a623' } }), 'MA5'),
                h('span', null, h('i', { style: { background: '#d7dde8' } }), 'MA20'),
              ),
              h('span', { className: 'wd-source' }, '腾讯前复权'),
            ),
            h('div', { className: 'wd-toolbar' },
              h('div', { className: 'wd-nav' },
                h('button', { type: 'button', disabled: start <= 0, onClick: () => setEnd((v) => Math.max(cnt, (v || total) - Math.max(10, Math.round(cnt / 4)))) }, '‹'),
                h('button', { type: 'button', disabled: e >= total, onClick: () => setEnd((v) => Math.min(total, (v || total) + Math.max(10, Math.round(cnt / 4)))) }, '›'),
                h('span', { className: 'range' }, rangeText),
              ),
              h('div', { className: 'wd-zoom' },
                h('button', { type: 'button', onClick: () => setCount((c) => Math.max(20, Math.round(c / 1.25))) }, '−'),
                h('button', { type: 'button', onClick: () => setCount((c) => Math.min(200, Math.round(c * 1.25))) }, '+'),
              ),
            ),
            h(WatchKlineChart, {
              bars: kline.bars, start, end: e, hover: mode === 'kline' ? hover : null, setHover,
            }),
          ),
        ),
        analysis ? h('div', { className: 'wd-grid2' },
          h('div', { className: 'wd-box' },
            h('div', { className: 'wd-box-head' },
              h('h3', { className: 'wd-box-title' }, '走势与后续研判'),
              h('span', { className: 'wd-trend ' + watchTrendTone(trend) }, WATCH_TREND_LABEL[trend]),
            ),
            h('p', { className: 'wd-summary' }, WATCH_SUMMARY[trend]),
            h('div', { className: 'wd-score-row' },
              h('span', { className: 'wd-score ' + scoreCls }, analysis.score, h('small', null, '分')),
              h('span', { className: 'wd-bias ' + scoreCls }, watchBiasLabel(analysis.bias)),
            ),
            h('div', { className: 'wd-meter' }, h('i', { style: { left: clamp(analysis.score, 0, 100) + '%' } })),
            h('div', { className: 'wd-meter-labels' }, h('span', null, '偏空'), h('span', null, '偏多')),
            h('div', { className: 'wd-metrics' },
              metrics.map(([k, v, tone]) => h('div', { className: 'wd-metric', key: k },
                h('span', null, k), h('strong', { className: tone }, v))),
            ),
          ),
          h('div', { className: 'wd-box' },
            h('div', { className: 'wd-box-head' }, h('h3', { className: 'wd-box-title' }, '关键信号')),
            h('div', { className: 'wd-signals' }, signals.length ? signals : h('span', { className: 'wd-signal' }, '暂无')),
            h('div', { className: 'wd-levels' },
              h('div', { className: 'wd-level' },
                h('span', null, '支撑位'), h('strong', null, fmtLevel(analysis.levels.support1))),
              h('div', { className: 'wd-level' },
                h('span', null, '压力位'), h('strong', null, fmtLevel(analysis.levels.resistance1))),
            ),
            h('p', { className: 'wd-scenario' }, watchScenario(analysis)),
            h('p', { className: 'wd-risk' }, '以上为基于历史价格与成交量的量化统计，不构成投资建议。市场有风险，决策需谨慎。'),
          ),
        ) : h('div', { className: 'wd-loading' }, daily.failed ? 'K 线加载失败（接口受限）' : '正在获取日线数据…'),
      );
    }

    function WatchView({ snap, db, updateDb, pushToast, onLocate, onKline, onOpenAlerts, locateCode }) {
      const [sel, setSel] = useState(null);
      const [input, setInput] = useState('');
      const [pickedCode, setPickedCode] = useState('');
      const [err, setErr] = useState('');
      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);
      const watchSet = useMemo(() => new Set(db.watch), [db.watch]);
      const pickedStock = pickedCode ? byCode.get(pickedCode) : null;
      const dragPreviewRef = useRef(null);
      const dropCommitted = useRef(false);
      const dragStateRef = useRef(null);
      const [dragState, setDragState] = useState(null);

      useEffect(() => {
        if (sel && db.watch.includes(sel)) return;
        setSel(db.watch[0] || null);
      }, [db.watch, sel]);

      useEffect(() => {
        if (locateCode && db.watch.includes(locateCode)) setSel(locateCode);
      }, [locateCode, db.watch]);

      const addCodes = (text) => {
        setErr('');
        if (!snap) { setErr('快照还没加载完成'); return; }
        const raw = String(text || '').toUpperCase().split(/[\s,;，；]+/).filter(Boolean);
        const codes = [];
        for (const part of raw) {
          const m = part.match(/(\d{6})/);
          if (m && !codes.includes(m[1])) codes.push(m[1]);
        }
        if (!codes.length) { setErr('请在下拉里选一只股票，或输入 6 位 A 股代码'); return; }
        const unknown = codes.filter((c) => !byCode.has(c));
        const dup = codes.filter((c) => db.watch.includes(c));
        const fresh = codes.filter((c) => byCode.has(c) && !db.watch.includes(c));
        if (db.watch.length + fresh.length > MAX_WATCH) {
          setErr(`最多 ${MAX_WATCH} 只，当前 ${db.watch.length} 只`);
          return;
        }
        if (fresh.length) {
          updateDb((d) => ({ ...d, watch: [...d.watch, ...fresh] }));
          setSel(fresh[0]);
          setInput('');
          setPickedCode('');
          pushToast('已加入自选', fresh.map((c) => byCode.get(c)?.name || c).join('、'));
        }
        const notes = [];
        if (unknown.length) notes.push(`未识别：${unknown.join(' ')}`);
        if (dup.length) notes.push(`已在自选：${dup.join(' ')}`);
        if (notes.length) setErr(notes.join('；'));
      };

      const remove = (code) => {
        updateDb((d) => ({ ...d, watch: d.watch.filter((c) => c !== code) }));
        pushToast('已移出自选', byCode.get(code)?.name || code);
      };

      /* 自选排序：用浏览器原生 HTML5 拖拽，照搬 DSH 侧栏会话栏的交互——
         拖起时是跟手的卡片副本，落到某张卡片上半/下半就在其前面/后面画
         蓝色小箭头 + 2px 插入线；松手后把新顺序写回 db.watch（Host 持久化）。 */
      const clearDragPreview = () => {
        const image = dragPreviewRef.current;
        dragPreviewRef.current = null;
        if (image) image.remove();
      };

      const startDragPreview = (e, rowEl) => {
        clearDragPreview();
        const rect = rowEl.getBoundingClientRect();
        const style = getComputedStyle(rowEl);
        /* 复制下来的 font 简写会把行高固化成 18.85px；克隆里的 9.5px 小字
           会因此继承错行高、把整张卡片撑高裁掉底部。把行高还原成无单位的
           比例交给子元素自己算（和原卡片继承 1.45 时的结果一致）。 */
        const lineHeight = parseFloat(style.lineHeight) / parseFloat(style.fontSize);
        const copy = rowEl.cloneNode(true);
        copy.removeAttribute('data-code');
        copy.tabIndex = -1;
        for (const control of copy.querySelectorAll('button, a[href], input, select, textarea, [tabindex], [contenteditable]')) {
          control.tabIndex = -1;
        }
        copy.style.color = style.color;
        const image = document.createElement('div');
        image.className = 'sf-app wl-drag-preview';
        image.inert = true;
        image.setAttribute('aria-hidden', 'true');
        Object.assign(image.style, {
          left: `${-rect.width}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
          font: style.font,
          lineHeight: Number.isFinite(lineHeight) && lineHeight > 0 ? String(lineHeight) : 'normal',
          background: style.backgroundColor,
        });
        image.append(copy);
        document.body.append(image);
        dragPreviewRef.current = image;
        try {
          e.dataTransfer.setDragImage(image, e.clientX - rect.left, e.clientY - rect.top);
        } catch {
          image.remove();
          dragPreviewRef.current = null;
        }
      };

      const reorderWatch = (watch, code, over) => {
        const from = watch.indexOf(code);
        if (from < 0 || !over) return null;
        const target = watch.indexOf(over.code);
        if (target < 0 || target === from) return null;
        const rest = watch.filter((c) => c !== code);
        rest.splice(rest.indexOf(over.code) + (over.half === 'after' ? 1 : 0), 0, code);
        return rest.every((c, i) => c === watch[i]) ? null : rest;
      };

      const commitWatchDrag = (activeDrag, over) => {
        if (dropCommitted.current) return;
        dropCommitted.current = true;
        dragStateRef.current = null;
        setDragState(null);
        updateDb((d) => {
          const next = reorderWatch(d.watch, activeDrag.code, over);
          return next ? { ...d, watch: next } : d;
        });
      };

      /* 落点只用指针坐标算，和 dragover 的 target 无关：
         卡片上半 → 这张卡的 before；卡片下半 → 下一张卡的 before（最后一张才 after）。
         卡间的 8px 缝归到下一张卡的 before，所以同一道插入槽永远只有一张卡、
         只有一个 before 表示，不会再在上一张的 after / 下一张的 before 之间跳。 */
      const dropTargetAt = (clientX, clientY) => {
        const list = document.querySelector('#watchView .wl-list');
        if (!list) return null;
        const lr = list.getBoundingClientRect();
        if (clientX < lr.left || clientX > lr.right || clientY < lr.top || clientY > lr.bottom) return null;
        const cards = Array.from(list.querySelectorAll(':scope > .wl-card'));
        for (const el of cards) {
          const r = el.getBoundingClientRect();
          if (clientY <= r.top + r.height / 2) return { code: el.dataset.code, half: 'before' };
        }
        if (cards.length) return { code: cards[cards.length - 1].dataset.code, half: 'after' };
        return null;
      };

      const setDropTarget = (code, half) => {
        setDragState((d) => {
          if (!d) return d;
          if (d.over && d.over.code === code && d.over.half === half) return d;
          const next = { ...d, over: { code, half } };
          dragStateRef.current = next;
          return next;
        });
      };

      const startCardDrag = (e, code) => {
        dropCommitted.current = false;
        e.dataTransfer.effectAllowed = 'copyMove';
        e.dataTransfer.setData('application/x-dsh-stock-watch', code);
        e.dataTransfer.setData('text/plain', code);
        /* 拖起时先用同一套几何落点放好插入线，不等第一个 dragover。 */
        const hit = dropTargetAt(e.clientX, e.clientY) || { code, half: 'after' };
        const next = { code, over: hit };
        dragStateRef.current = next;
        setDragState(next);
        startDragPreview(e, e.currentTarget);
      };

      const endCardDrag = () => {
        clearDragPreview();
        const activeDrag = dragStateRef.current;
        if (!dropCommitted.current) {
          if (activeDrag && activeDrag.over) commitWatchDrag(activeDrag, activeDrag.over);
          else {
            dragStateRef.current = null;
            setDragState(null);
          }
        }
        dropCommitted.current = false;
      };

      /* 整个文档都接住 dragover/drop：拖出列表再松开也会按最后的插入线落位（和 DSH 会话栏一致）。
         dragover 的 target 在原生拖拽里并不可靠（可能在卡片子节点、列表缝里，甚至还是
         起拖的源卡），所以这里完全不用 target/closest，直接用指针的 clientX/clientY
         和各卡片的 rect 做几何判断；只要指针在列表范围内，就一定能算出 before/after。
         卡片自己的 onDragOver/onDragEnter/onDrop 不再挂，落点只有一个来源。 */
      const dragActive = dragState !== null;
      useEffect(() => {
        if (!dragActive) return undefined;
        const acceptDrag = (ev) => {
          ev.preventDefault();
          if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
          const hit = dropTargetAt(ev.clientX, ev.clientY);
          if (hit) setDropTarget(hit.code, hit.half);
        };
        const acceptDrop = (ev) => {
          ev.preventDefault();
          const activeDrag = dragStateRef.current;
          if (!activeDrag) return;
          const hit = dropTargetAt(ev.clientX, ev.clientY);
          commitWatchDrag(activeDrag, hit || activeDrag.over);
        };
        document.addEventListener('dragover', acceptDrag);
        document.addEventListener('drop', acceptDrop);
        return () => {
          document.removeEventListener('dragover', acceptDrag);
          document.removeEventListener('drop', acceptDrop);
        };
      }, [dragActive]);

      /* 兜底：拖拽结束时万一有卡片还留着插入线 class（Chrome 原生拖拽偶发），手动清掉 */
      useEffect(() => {
        if (dragState) return;
        for (const el of document.querySelectorAll('#watchView .wl-card.wl-drop-before, #watchView .wl-card.wl-drop-after')) {
          el.classList.remove('wl-drop-before', 'wl-drop-after');
        }
      }, [dragState]);

      useEffect(() => () => { clearDragPreview(); }, []);

      const importMd = async (file) => {
        if (!file) return;
        try {
          const text = await readFileText(file);
          const codes = [];
          for (const line of text.split('\n')) {
            const m = line.match(/\|\s*(\d{6})\s*\|/) || line.match(/(?<!\d)(\d{6})(?!\d)/);
            if (m && !codes.includes(m[1])) codes.push(m[1]);
          }
          if (!codes.length) { setErr('文件里没有 6 位股票代码'); return; }
          addCodes(codes.join(' '));
        } catch (e) {
          setErr('读取文件失败：' + e.message);
        }
      };

      const stock = sel ? byCode.get(sel) : null;
      const meta = snap?.meta;
      const asof = meta ? `${meta.session} · 行情 ${meta.tickTime ? meta.tickTime.slice(11) : '—'}` : '等待行情…';
      const onStockQuery = (text) => {
        setInput(text);
        setErr('');
        const t = text.trim();
        if (/^\d{6}$/.test(t) && byCode.has(t)) setPickedCode(t);
        else setPickedCode('');
      };
      const onStockPick = (st) => {
        setPickedCode(st.code);
        setInput(`${st.name} ${st.code}`);
        setErr('');
      };

      return h('main', { id: 'watchView', className: 'watch-page' },
        h('div', { className: 'watch-head' },
          h('div', { className: 'watch-heading' },
            h('div', { className: 'watch-eyebrow' }, h('i', { className: 'dot' }), 'WATCHLIST'),
            h('h2', { className: 'watch-title' }, '自选'),
            h('p', { className: 'watch-subtitle' }, '自选行情、趋势结构与后续涨跌情景'),
          ),
          h('div', { className: 'watch-head-side' },
            h('span', { className: 'watch-asof' }, asof),
          ),
        ),
        h('div', { className: 'watch-body' },
          h('aside', { className: 'wl-panel' },
            h('div', { className: 'wl-head' },
              h('h2', null, '自选股'),
              h('span', { className: 'wl-count' }, `共 ${db.watch.length} 只`),
            ),
            h('form', {
              className: 'wl-add',
              onSubmit: (e) => { e.preventDefault(); addCodes(input); },
              noValidate: true,
            },
              h(StockPicker, {
                inputId: 'wsearch', stocks: snap?.stocks, query: input, selected: pickedStock, held: watchSet,
                onQuery: onStockQuery, onPick: onStockPick,
                placeholder: '名称或代码，如 茅台 / 600519',
                tagLabel: '已自选',
              }),
              h('button', { className: 'wl-add-btn', type: 'submit' }, '添加'),
            ),
            err ? h('div', { className: 'wl-error' }, err) : null,
            h('p', { className: 'wl-hint' }, `输入股票名称或 6 位代码，在下拉里选一只；也可直接粘贴多个 6 位代码（逗号或空格分隔），最多 ${MAX_WATCH} 只。自选保存在 Host，换窗口也一致。按住卡片上下拖动可调整顺序，拖动时的蓝色插入线就是落点。`),
            h('div', { className: 'wl-imports' },
              h('label', { className: 'wl-link' }, '导入 .md',
                h('input', {
                  type: 'file', accept: '.md,.txt', hidden: true,
                  onChange: (e) => { importMd(e.target.files?.[0]); e.target.value = ''; },
                }),
              ),
            ),
            h('div', { className: 'wl-list' },
              db.watch.map((c) => h(WatchCard, {
                key: c, code: c, stock: byCode.get(c), active: c === sel,
                onSelect: setSel, onRemove: remove,
                dragProps: {
                  marker: dragState && dragState.over && dragState.over.code === c ? dragState.over.half : null,
                  onDragStart: (e) => startCardDrag(e, c),
                  onDragEnd: endCardDrag,
                },
              })),
            ),
            db.watch.length ? null : h('div', { className: 'wl-empty' },
              h('strong', null, '还没有自选股'),
              h('p', null, '输入股票名称或代码，开始跟踪走势与涨跌分析。'),
              h('small', null, '试试：茅台 · 600519 · 000001 · 300750'),
            ),
          ),
          sel
            ? h(WatchDetail, {
              key: sel, stock, code: sel, snap, db, updateDb, pushToast,
              onLocate, onKline, onOpenAlerts,
            })
            : h('section', { className: 'wd-detail' },
              h('div', { className: 'wd-empty' },
                h('strong', null, '还没有自选股'),
                h('p', null, '输入股票名称或代码，开始跟踪走势与涨跌分析。'),
                h('small', null, '试试：茅台 · 600519 · 000001 · 300750'),
              ),
            ),
        ),
      );
    }

    /* --------------------------------------------------------- 持仓 */

    function computeTotals(snap, db) {
      const byCode = new Map((snap?.stocks || []).map((s) => [s.code, s]));
      let mv = 0, cost = 0, day = 0;
      for (const hobj of db.holdings) {
        const s = byCode.get(hobj.code);
        if (!s || s.price == null) continue;
        mv += s.price * hobj.shares;
        cost += hobj.cost * hobj.shares;
        if (s.prevClose != null) day += (s.price - s.prevClose) * hobj.shares;
      }
      const realized = db.trades.reduce((sum, t) => sum + (Number(t.realized) || 0), 0);
      return { mv, cost, pl: mv - cost, plPct: cost > 0 ? ((mv - cost) / cost) * 100 : null, day, realized };
    }

    function holdRows(snap, db, sort) {
      const byCode = new Map((snap?.stocks || []).map((s) => [s.code, s]));
      const rows = db.holdings.map((hobj) => {
        const s = byCode.get(hobj.code) || { code: hobj.code, name: hobj.name || hobj.code };
        const price = s.price;
        const mv = price != null ? price * hobj.shares : null;
        const costAmt = hobj.cost * hobj.shares;
        const pl = mv != null ? mv - costAmt : null;
        const plPct = mv != null && costAmt > 0 ? (pl / costAmt) * 100 : null;
        const day = price != null && s.prevClose != null ? (price - s.prevClose) * hobj.shares : null;
        return {
          ...hobj, name: s.name || hobj.name || hobj.code, price, pct: s.pct,
          mv, costAmt, pl, plPct, day, sw1: s.sw1 || '', sw2: s.sw2 || '',
        };
      });
      const totalMv = rows.reduce((sum, r) => sum + (r.mv || 0), 0);
      for (const r of rows) r.pos = r.mv != null && totalMv > 0 ? (r.mv / totalMv) * 100 : null;

      const { k, d } = sort;
      rows.sort((a, b) => {
        if (k === 'code' || k === 'name' || k === 'sw2') {
          return String(a[k] ?? '').localeCompare(String(b[k] ?? ''), 'zh') * d;
        }
        const x = a[k] == null ? -1e18 : a[k];
        const y = b[k] == null ? -1e18 : b[k];
        return (x - y) * d;
      });
      return rows;
    }

    /* 从当前持仓反向冲销该股全部流水，得到流水开始前的基准持仓 */
    function deriveTradeBase(holdings, trades, code) {
      const cur = holdings.find((hobj) => hobj.code === code);
      let shares = cur ? cur.shares : 0;
      let cost = cur ? cur.cost : 0;
      const list = trades.filter((t) => t.code === code).slice().sort((a, b) => a.t - b.t);
      for (let i = list.length - 1; i >= 0; i--) {
        const t = list[i];
        if (t.side === 'buy') {
          const prevShares = shares - t.shares;
          if (prevShares <= 0) {
            shares = 0;
            cost = 0;
          } else {
            const prevCost = (shares * cost - t.shares * t.price) / prevShares;
            shares = prevShares;
            cost = Number.isFinite(prevCost) && prevCost > 0 ? prevCost : 0;
          }
        } else {
          shares += t.shares;
        }
      }
      return { shares: Math.max(0, shares), cost: shares > 0 ? Math.max(0, cost) : 0 };
    }

    /* 从基准持仓按时间顺序重放该股流水，重算持仓、成本和卖出已实现盈亏 */
    function replayTrades(holdings, trades, code, base, name) {
      let shares = base?.shares || 0;
      let cost = base?.cost || 0;
      const list = trades.filter((t) => t.code === code).slice().sort((a, b) => a.t - b.t);
      for (const t of list) {
        if (t.side === 'buy') {
          const ns = shares + t.shares;
          cost = ns > 0 ? (shares * cost + t.shares * t.price) / ns : 0;
          shares = ns;
          t.realized = 0;
        } else {
          const sell = Math.min(t.shares, shares);
          t.realized = (t.price - cost) * sell;
          shares -= sell;
          if (shares <= 1e-9) { shares = 0; cost = 0; }
        }
      }
      let next = holdings.slice();
      const existing = next.find((hobj) => hobj.code === code);
      if (shares > 0) {
        if (existing) next = next.map((hobj) => (hobj.code === code ? { ...hobj, shares, cost, name } : hobj));
        else next.push({ code, name, shares, cost });
      } else {
        next = next.filter((hobj) => hobj.code !== code);
      }
      return next;
    }

    /* 按名称或代码找股票：纯数字按代码前缀，其余按名称子串（不分大小写、忽略空格）。
       排序：完全匹配 > 前缀 > 包含，同级别按流通市值从大到小。 */
    function searchStocks(stocks, query, limit = 8) {
      const q = String(query || '').replace(/\s+/g, '').toLowerCase();
      if (!q || !stocks || !stocks.length) return { list: [], total: 0 };
      const byDigits = /^\d+$/.test(q);
      const hits = [];
      for (const s of stocks) {
        let rank = -1;
        if (byDigits) {
          if (s.code === q) rank = 0;
          else if (s.code.startsWith(q)) rank = 1;
        } else {
          const name = String(s.name || '').replace(/\s+/g, '').toLowerCase();
          if (name === q) rank = 0;
          else if (name.startsWith(q)) rank = 1;
          else if (name.includes(q)) rank = 2;
        }
        if (rank >= 0) hits.push({ s, rank });
      }
      hits.sort((a, b) => a.rank - b.rank || (b.s.nmc || 0) - (a.s.nmc || 0) || a.s.code.localeCompare(b.s.code));
      return { list: hits.slice(0, limit).map((x) => x.s), total: hits.length };
    }

    /* 把命中的那段文字标黄，让人一眼看出为什么这只股票出现在列表里 */
    function markMatch(text, query) {
      const src = String(text || '');
      const needle = String(query || '').replace(/\s+/g, '').toLowerCase();
      if (!needle) return src;
      const i = src.toLowerCase().indexOf(needle);
      if (i < 0) return src;
      return [src.slice(0, i), h('mark', { key: 'm' }, src.slice(i, i + needle.length)), src.slice(i + needle.length)];
    }

    /* 股票输入框：可输入名称（部分即可）或代码，下拉里点选或 ↑↓ + 回车选择 */
    function StockPicker({ stocks, query, selected, held, onQuery, onPick, placeholder, autoFocus, inputId, tagLabel = '持仓' }) {
      const [open, setOpen] = useState(false);
      const [active, setActive] = useState(0);
      const [composing, setComposing] = useState(false); // 中文输入法拼音还没上屏时不搜索、不拦回车
      const idBase = useRef('sp' + Math.random().toString(36).slice(2, 7)).current;

      const { list, total } = useMemo(
        () => (selected ? { list: [], total: 0 } : searchStocks(stocks, query, 8)),
        [stocks, query, selected],
      );
      const show = open && !composing && !selected && query.trim() !== '';
      const act = Math.min(active, Math.max(0, list.length - 1));
      const byDigits = /^\d+$/.test(query.trim());

      const pick = (st) => {
        setOpen(false);
        onPick(st);
      };

      const onKeyDown = (e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!show) { setOpen(true); return; }
          if (!list.length) return;
          setActive((act + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length);
        } else if (e.key === 'Enter') {
          if (show && list[act]) { e.preventDefault(); pick(list[act]); }
        } else if (e.key === 'Escape') {
          if (show) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
        }
      };

      return h('div', { className: 'combo' },
        h('input', {
          id: inputId || idBase + '-in', className: 'input mono', value: query, placeholder, autoComplete: 'off', spellCheck: false,
          required: true, autoFocus,
          role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': show, 'aria-controls': idBase + '-list',
          'aria-activedescendant': show && list.length ? `${idBase}-${act}` : undefined,
          onChange: (e) => { setOpen(true); setActive(0); onQuery(e.target.value); },
          onFocus: (e) => e.target.select(),
          onBlur: () => setOpen(false),
          onKeyDown,
          onCompositionStart: () => setComposing(true),
          onCompositionEnd: () => setComposing(false),
        }),
        show ? h('ul', { id: idBase + '-list', className: 'combo-list', role: 'listbox' },
          list.map((st, i) => h('li', {
            key: st.code, id: `${idBase}-${i}`, role: 'option', 'aria-selected': i === act,
            className: 'combo-item' + (i === act ? ' on' : ''),
            // mousedown 而不是 click：这样输入框不会先失焦、列表不会在点击前消失
            onMouseDown: (e) => { e.preventDefault(); pick(st); },
            onMouseEnter: () => setActive(i),
          },
            h('span', { className: 'ci-name' }, byDigits ? st.name : markMatch(st.name, query)),
            h('span', { className: 'ci-code' }, byDigits ? markMatch(st.code, query) : st.code),
            held.has(st.code) ? h('span', { className: 'ci-tag' }, tagLabel) : null,
            h('span', { className: 'ci-ind' }, st.sw2 || ''),
            h('span', { className: 'ci-pct ' + signCls(st.pct) }, fmtPct(st.pct)),
          )),
          list.length ? null : h('li', { className: 'combo-empty', role: 'presentation' },
            stocks && stocks.length ? '没有匹配的 A 股，换个字或代码试试' : '行情快照还没加载完成'),
          total > list.length ? h('li', { className: 'combo-more', role: 'presentation' },
            `共 ${total} 只匹配，只显示前 ${list.length} 只，再多输入几个字可缩小范围`) : null,
        ) : null,
      );
    }

    function TradeModal({ seed, mode, snap, db, updateDb, pushToast, onClose }) {
      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);
      const seedStock = seed?.code ? byCode.get(seed.code) : null;
      // code 是已确定的 6 位代码（没选定时为空）；query 是输入框里的文字
      const [code, setCode] = useState(seed?.code || '');
      const [query, setQuery] = useState(seedStock ? `${seedStock.name} ${seedStock.code}` : (seed?.code || ''));
      const [side, setSide] = useState(seed?.side || 'buy');
      const [price, setPrice] = useState(seed?.price != null ? Number(seed.price).toFixed(3) : '');
      const [shares, setShares] = useState(seed?.shares != null ? String(Math.round(seed.shares)) : '');
      const [msg, setMsg] = useState('');
      const sharesRef = useRef(null);

      const s = byCode.get(code);
      const holding = db.holdings.find((hobj) => hobj.code === code);
      const held = useMemo(() => new Set(db.holdings.map((hobj) => hobj.code)), [db.holdings]);

      const hint = s
        ? `${s.name} · 现价 ${fmtPrice(s.price)}（${fmtPct(s.pct)}）` +
          (holding ? ` · 当前持仓 ${Math.round(holding.shares)} 股，成本 ${holding.cost.toFixed(3)}` : ' · 当前无持仓')
        : '输入股票名称（部分即可）或 6 位代码，在下拉里选一只；买入可建仓，卖出需要有持仓。';

      const fillPrice = (st) => {
        if (mode !== 'edit' && st?.price != null) setPrice(Number(st.price).toFixed(3));
      };
      const onQuery = (text) => {
        setQuery(text);
        setMsg('');
        const t = text.trim();
        if (/^\d{6}$/.test(t) && byCode.has(t)) {
          setCode(t);
          fillPrice(byCode.get(t));
        } else {
          setCode('');
        }
      };
      const onPick = (st) => {
        setCode(st.code);
        setQuery(`${st.name} ${st.code}`);
        setMsg('');
        fillPrice(st);
        setTimeout(() => sharesRef.current?.focus(), 0); // 选完直接去填股数
      };

      const submit = (e) => {
        e.preventDefault();
        if (!code) { setMsg('请先在下拉里选一只股票（输入名称或 6 位代码）'); return; }
        const c = code;
        const stock = byCode.get(c);
        if (!stock) { setMsg('代码不在快照覆盖范围'); return; }
        const priceText = String(price).trim();
        if (!/^\d+(?:\.\d{1,3})?$/.test(priceText)) {
          setMsg('价格要填数字，最多 3 位小数（如 36.208）');
          return;
        }
        const sharesText = String(shares).trim();
        if (!/^\d+$/.test(sharesText)) {
          setMsg('股数要填整数');
          return;
        }
        const p = Math.round(Number(priceText) * 1000) / 1000;
        const n = parseInt(sharesText, 10);
        if (!(p > 0) || !(n > 0)) { setMsg('价格和股数要大于 0'); return; }

        if (mode === 'edit') {
          const trade = db.trades.find((t) => t.id === seed.id);
          if (!trade) { setMsg('找不到这条流水'); return; }
          const oldCode = trade.code;
          const baseOld = deriveTradeBase(db.holdings, db.trades, oldCode);
          const baseNew = c !== oldCode ? deriveTradeBase(db.holdings, db.trades, c) : null;
          const trades = db.trades.map((t) => (t.id === trade.id
            ? { ...t, code: c, name: stock.name, side, price: p, shares: n }
            : t));
          let holdings = replayTrades(db.holdings, trades, oldCode, baseOld, byCode.get(oldCode)?.name || oldCode);
          if (c !== oldCode) holdings = replayTrades(holdings, trades, c, baseNew, stock.name);
          updateDb((d) => ({ ...d, holdings, trades }));
          pushToast('流水已更新', `${stock.name} ${side === 'buy' ? '买入' : '卖出'} ${n} 股 @ ${p.toFixed(3)}`);
          onClose();
          return;
        }

        let holdings = db.holdings.slice();
        let realized = 0;
        let actual = n;
        if (side === 'buy') {
          const hobj = holdings.find((x) => x.code === c);
          if (!hobj) holdings.push({ code: c, name: stock.name, shares: n, cost: p });
          else {
            const ns = hobj.shares + n;
            holdings = holdings.map((x) => (x.code === c
              ? { ...x, shares: ns, cost: (x.shares * x.cost + p * n) / ns, name: stock.name }
              : x));
          }
        } else {
          const hobj = holdings.find((x) => x.code === c);
          if (!hobj || hobj.shares <= 0) { setMsg(`${stock.name} 当前持仓为 0`); return; }
          const sell = Math.min(n, hobj.shares);
          actual = sell;
          realized = (p - hobj.cost) * sell;
          holdings = holdings
            .map((x) => (x.code === c ? { ...x, shares: x.shares - sell } : x))
            .filter((x) => x.shares > 1e-9);
          if (n > sell) pushToast('卖出股数超过持仓', `按 ${sell} 股结算`);
        }

        const trade = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          t: Date.now(), code: c, name: stock.name, side, price: p, shares: n, realized,
        };
        const trades = [trade, ...db.trades].slice(0, 500).sort((a, b) => a.t - b.t);
        updateDb((d) => ({ ...d, holdings, trades }));
        pushToast(side === 'buy' ? '已买入' : '已卖出',
          `${stock.name} ${actual} 股 @ ${p.toFixed(3)}` + (side === 'sell' ? `，已实现 ${fmtSigned(realized)}` : ''));
        onClose();
      };

      return h('div', { id: 'tmodal', className: 'modal', onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
        h('div', { className: 'tpanel' },
          h('div', { className: 'thead' },
            h('b', null, mode === 'edit' ? '编辑流水' : '记一笔'),
            h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
          ),
          h('form', { onSubmit: submit },
            h('div', { className: 'frow' },
              h('label', { className: 'flab', htmlFor: 'tsearch' }, '股票'),
              h(StockPicker, {
                inputId: 'tsearch', stocks: snap?.stocks, query, selected: s, held,
                onQuery, onPick,
                placeholder: '名称或代码，如 茅台 / 600519',
                autoFocus: !seed?.code,
              }),
            ),
            h('label', null, '方向',
              h('select', { className: 'input', value: side, onChange: (e) => setSide(e.target.value) },
                h('option', { value: 'buy' }, '买入'),
                h('option', { value: 'sell' }, '卖出'),
              ),
            ),
            h('label', null, '价格',
              h('input', {
                className: 'input mono', type: 'text', inputMode: 'decimal', value: price,
                placeholder: '如 36.208', required: true,
                onChange: (e) => { setPrice(e.target.value); setMsg(''); },
              }),
            ),
            h('label', null, '股数',
              h('input', {
                ref: sharesRef,
                className: 'input mono', type: 'text', inputMode: 'numeric', value: shares,
                placeholder: '如 100 / 200 / 400', required: true,
                onChange: (e) => { setShares(e.target.value); setMsg(''); },
                autoFocus: Boolean(seed?.code),
              }),
            ),
            h('div', { className: 'hint' }, msg || hint),
            h('div', { className: 'hint' }, 'A 股买入通常按 100 股整数倍申报；零股卖出可直接填。不计手续费。'),
            h('div', { className: 'tfoot' },
              h('button', { type: 'button', className: 'btn', onClick: onClose }, '取消'),
              h('button', { className: 'btn primary' }, '保存'),
            ),
          ),
        ),
      );
    }

    function HoldView({ snap, db, updateDb, pushToast, onKline }) {
      const [sort, setSort] = useState({ k: 'mv', d: -1 });
      const [trade, setTrade] = useState(null); // { mode, seed }
      const totals = useMemo(() => computeTotals(snap, db), [snap, db]);
      const rows = useMemo(() => holdRows(snap, db, sort), [snap, db, sort]);
      const trades = useMemo(() => db.trades.slice().sort((a, b) => b.t - a.t).slice(0, 200), [db.trades]);

      const setHold = (code, field, value) => {
        const v = Math.max(0, Number(value) || 0);
        updateDb((d) => ({
          ...d,
          holdings: d.holdings.map((hobj) => (hobj.code === code ? { ...hobj, [field]: v } : hobj)),
        }));
      };
      const removeHold = (code) => {
        updateDb((d) => ({ ...d, holdings: d.holdings.filter((hobj) => hobj.code !== code) }));
        pushToast('已移除持仓', code);
      };
      const sortBy = (k) => {
        if (k === 'act') return;
        setSort((old) => (old.k === k ? { k, d: -old.d } : { k, d: -1 }));
      };

      const heads = [
        ['code', '代码', 'l'], ['name', '名称', 'l'], ['price', '现价', ''], ['pct', '涨跌幅', ''],
        ['shares', '股数', ''], ['cost', '成本', ''], ['mv', '市值', ''], ['pl', '浮盈', ''],
        ['plPct', '浮盈%', ''], ['day', '当日盈亏', ''], ['pos', '仓位', ''], ['sw2', '行业', 'l'],
      ];

      return h('main', { id: 'holdView', className: 'hold-page' },
        h('div', { className: 'watch-head' },
          h('div', { className: 'watch-heading' },
            h('div', { className: 'watch-eyebrow' }, h('i', { className: 'dot' }), 'PORTFOLIO'),
            h('h2', { className: 'watch-title' }, '持仓'),
            h('p', { className: 'watch-subtitle' }, '股数、成本可直接改，改完即算；不计手续费'),
          ),
          h('div', { className: 'watch-head-side' },
            h('button', { className: 'btn primary', onClick: () => setTrade({ mode: 'new', seed: null }) }, '记一笔'),
          ),
        ),
        h('div', { className: 'hold-body' },
          h('section', { className: 'panel' },
            h('div', { className: 'summary' },
              [
                ['总市值', fmtMoney(totals.mv), '', ''],
                ['浮动盈亏', fmtSigned(totals.pl), signCls(totals.pl), totals.plPct == null ? '' : fmtPct(totals.plPct)],
                ['今日盈亏', fmtSigned(totals.day), signCls(totals.day), ''],
                ['已实现盈亏', fmtSigned(totals.realized), signCls(totals.realized), ''],
                ['持仓只数', String(db.holdings.length), '', ''],
              ].map(([k, v, cls, sub]) => h('div', { className: 'stat', key: k },
                h('div', { className: 'k' }, k),
                h('div', { className: 'v ' + cls }, v),
                sub ? h('div', { className: 's' }, sub) : null,
              )),
              h('div', { className: 'stat wide' },
                h('div', { className: 'k' }, '组合浮动盈亏（按日）'),
                h(EquitySpark, { pts: db.equity }),
              ),
            ),
            h('div', { className: 'tbl-wrap' },
              h('table', { className: 'tbl' },
                h('thead', null,
                  h('tr', null,
                    heads.map(([key, label, cls]) => h('th', {
                      key, className: `${cls} ${sort.k === key ? 'sorted' : ''}`,
                      onClick: () => sortBy(key),
                    }, label, sort.k === key ? h('span', { className: 'ar' }, sort.d > 0 ? '▲' : '▼') : null)),
                    h('th', { className: 'act' }),
                  ),
                ),
                h('tbody', null,
                  rows.map((r) => h('tr', { key: r.code, 'data-code': r.code },
                    h('td', { className: 'l mono' }, r.code),
                    h('td', { className: 'l nmcell' }, r.name),
                    h('td', { className: signCls(r.pct) }, fmtPrice(r.price)),
                    h('td', { className: signCls(r.pct) }, fmtPct(r.pct)),
                    h('td', null, h('input', {
                      className: 'ed', type: 'text', inputMode: 'numeric', defaultValue: String(r.shares),
                      key: `sh-${r.code}-${r.shares}`,
                      onBlur: (e) => {
                        const raw = e.target.value.trim();
                        if (!/^\d+$/.test(raw)) { e.target.value = String(r.shares); return; }
                        const v = parseInt(raw, 10);
                        if (v !== r.shares) setHold(r.code, 'shares', v);
                      },
                      onKeyDown: (e) => { if (e.key === 'Enter') e.currentTarget.blur(); },
                    })),
                    h('td', null, h('input', {
                      className: 'ed', type: 'text', inputMode: 'decimal', defaultValue: r.cost.toFixed(3),
                      key: `co-${r.code}-${r.cost}`,
                      onBlur: (e) => {
                        const raw = e.target.value.trim();
                        if (!/^\d+(?:\.\d{1,3})?$/.test(raw)) { e.target.value = r.cost.toFixed(3); return; }
                        const v = Math.round(Number(raw) * 1000) / 1000;
                        if (Math.abs(v - r.cost) > 1e-9) setHold(r.code, 'cost', v);
                      },
                      onKeyDown: (e) => { if (e.key === 'Enter') e.currentTarget.blur(); },
                    })),
                    h('td', null, fmtMoney(r.mv)),
                    h('td', { className: signCls(r.pl) }, fmtSigned(r.pl)),
                    h('td', { className: signCls(r.plPct) }, r.plPct == null ? '—' : fmtPct(r.plPct)),
                    h('td', { className: signCls(r.day) }, fmtSigned(r.day)),
                    h('td', null, r.pos == null ? '—' : r.pos.toFixed(1) + '%'),
                    h('td', { className: 'l dim nmcell', title: r.sw1 }, r.sw2 || '—'),
                    h('td', { className: 'act' },
                      h('button', { className: 'iconbtn', title: 'K 线', onClick: () => onKline(r.code) }, 'K'),
                      h('button', { className: 'iconbtn warn', title: '移除持仓', onClick: () => removeHold(r.code) }, '✕'),
                    ),
                  )),
                ),
              ),
            ),
            rows.length ? null : h('div', { className: 'empty' },
              '还没有持仓。', h('br'), '点「记一笔」按买入流水建仓，或先在自选里点 ＋ 加进来。'),
            h('div', { className: 'subhead' },
              h('h3', null, '交易流水'),
              h('span', { className: 'hint' }, '买入按加权均价合并成本；卖出按当前成本结出已实现盈亏'),
            ),
            h('div', { className: 'tbl-wrap' },
              h('table', { className: 'tbl' },
                h('thead', null,
                  h('tr', null,
                    h('th', { className: 'l' }, '时间'), h('th', { className: 'l' }, '方向'),
                    h('th', { className: 'l' }, '代码'), h('th', { className: 'l' }, '名称'),
                    h('th', null, '价格'), h('th', null, '股数'), h('th', null, '金额'),
                    h('th', null, '已实现'), h('th', { className: 'act' }),
                  ),
                ),
                h('tbody', null,
                  trades.map((t) => h('tr', { key: t.id, 'data-code': t.code },
                    h('td', { className: 'l dim' }, fmtTs(t.t)),
                    h('td', { className: 'l' }, h('span', { className: 'chip ' + t.side }, t.side === 'buy' ? '买入' : '卖出')),
                    h('td', { className: 'l mono' }, t.code),
                    h('td', { className: 'l nmcell' }, t.name || t.code),
                    h('td', null, fmtPrice(t.price)),
                    h('td', null, Math.round(t.shares)),
                    h('td', null, fmtMoney(t.price * t.shares)),
                    h('td', { className: signCls(t.realized) }, t.side === 'sell' ? fmtSigned(t.realized) : '—'),
                    h('td', { className: 'act' },
                      h('button', {
                        className: 'iconbtn', title: '编辑流水',
                        onClick: () => setTrade({ mode: 'edit', seed: t }),
                      }, '✎'),
                    ),
                  )),
                ),
              ),
            ),
            trades.length ? null : h('div', { className: 'empty sm' }, '还没有流水'),
          ),
        ),
        trade ? h(TradeModal, {
          key: trade.mode + ':' + (trade.seed?.id || 'new'),
          mode: trade.mode, seed: trade.seed, snap, db, updateDb, pushToast,
          onClose: () => setTrade(null),
        }) : null,
      );
    }

    /* --------------------------------------------------------- 预警 / K 线 / 提示 */

    function AlertsDrawer({ open, onClose, snap, db, updateDb, pushToast, presetCode }) {
      const [code, setCode] = useState('');
      const [kind, setKind] = useState('price');
      const [op, setOp] = useState('>=');
      const [value, setValue] = useState('');
      const [msg, setMsg] = useState('');
      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);

      useEffect(() => {
        if (open && presetCode) setCode(presetCode);
      }, [open, presetCode]);

      useEffect(() => {
        if (!open) return undefined;
        const onDocDown = (e) => {
          if (e.target?.closest?.('#alertDrawer')) return;
          onClose();
        };
        document.addEventListener('mousedown', onDocDown);
        return () => document.removeEventListener('mousedown', onDocDown);
      }, [open, onClose]);

      const add = (e) => {
        e.preventDefault();
        const c = String(code).trim().padStart(6, '0');
        const s = byCode.get(c);
        if (!s) { setMsg('代码不在快照覆盖范围'); return; }
        const raw = String(value).trim();
        if (!/^-?\d+(?:\.\d{1,3})?$/.test(raw)) { setMsg('阈值要填数字，最多 3 位小数'); return; }
        const v = Math.round(Number(raw) * 1000) / 1000;
        if (!Number.isFinite(v)) { setMsg('阈值要填数字'); return; }
        if (kind === 'price' && v <= 0) { setMsg('价格阈值要大于 0'); return; }
        if (kind === 'pct' && v === 0) { setMsg('涨跌幅阈值不能为 0'); return; }
        const alert = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          code: c, name: s.name, kind, op, value: v, on: true, last: 0,
        };
        updateDb((d) => ({ ...d, alerts: [alert, ...d.alerts].slice(0, 100) }));
        setMsg('');
        setValue('');
        pushToast('已添加预警', `${s.name} ${condText(alert)}`);
      };

      const toggle = (id) => {
        updateDb((d) => ({ ...d, alerts: d.alerts.map((a) => (a.id === id ? { ...a, on: !a.on } : a)) }));
      };
      const del = (id) => {
        updateDb((d) => ({ ...d, alerts: d.alerts.filter((a) => a.id !== id) }));
      };

      return h('aside', { id: 'alertDrawer', className: 'drawer' + (open ? ' open' : '') },
        h('div', { className: 'drawer-head' },
          h('h3', null, '价格 / 涨跌幅预警'),
          h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
        ),
        h('div', { className: 'drawer-body' },
          h('form', { className: 'alert-form', onSubmit: add },
            h('input', {
              className: 'input mono', value: code, placeholder: '代码', autoComplete: 'off', required: true,
              onChange: (e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setMsg(''); },
            }),
            h('select', { id: 'alertKind', value: kind, onChange: (e) => setKind(e.target.value) },
              h('option', { value: 'price' }, '价格'),
              h('option', { value: 'pct' }, '涨跌幅 %'),
            ),
            h('select', { id: 'alertOp', value: op, onChange: (e) => setOp(e.target.value) },
              h('option', { value: '>=' }, '≥'),
              h('option', { value: '<=' }, '≤'),
            ),
            h('input', {
              className: 'input mono', type: 'text', inputMode: 'decimal', value,
              placeholder: '阈值（最多 3 位小数）', required: true,
              onChange: (e) => { setValue(e.target.value); setMsg(''); },
            }),
            h('button', { className: 'btn primary full' }, '添加预警'),
          ),
          msg ? h('div', { className: 'wl-error' }, msg) : null,
          h('div', { className: 'hint', style: { fontSize: '10.5px', color: 'var(--dim2)', margin: '2px 0 10px' } },
            '页面打开时每 15 秒检查一次；同一条件 30 分钟内只提醒一次。'),
          db.alerts.length
            ? db.alerts.map((a) => h('div', { className: 'alert-row' + (a.on ? '' : ' off'), key: a.id },
              h('div', { className: 'ar-main' },
                h('b', null, byCode.get(a.code)?.name || a.name || a.code),
                h('span', { className: 'mono' }, a.code),
                h('span', { className: 'ar-cond' }, condText(a)),
              ),
              h('div', { className: 'ar-act' },
                h('label', { className: 'switch' },
                  h('input', { type: 'checkbox', checked: a.on, onChange: () => toggle(a.id) }),
                  h('span'),
                ),
                h('button', { className: 'iconbtn warn', title: '删除', onClick: () => del(a.id) }, '✕'),
              ),
            ))
            : h('div', { className: 'empty sm' }, '还没有预警。上面填代码和阈值即可添加。'),
          h('div', { className: 'subhead' },
            h('h3', null, '触发记录'),
            h('span', { className: 'hint' }, '最多保留 100 条'),
          ),
          db.alertLog.length
            ? db.alertLog.slice(0, 30).map((x, i) => h('div', { className: 'log-row', key: x.id || i },
              h('span', { className: 'mono' }, fmtTs(x.t)),
              h('b', null, x.name),
              h('span', { className: 'cond' }, x.cond),
              h('span', { className: 'mono' }, fmtPrice(x.price)),
              h('span', { className: signCls(x.pct) }, fmtPct(x.pct)),
            ))
            : h('div', { className: 'empty sm' }, '暂无触发记录'),
        ),
      );
    }

    const K_PERIODS = [['day', '日'], ['week', '周'], ['month', '月']];

    function KlineModal({ code, onClose, snap, db }) {
      const stock = snap?.stocks.find((s) => s.code === code);
      const [period, setPeriod] = useState('day');
      const [count, setCount] = useState(120);
      const [end, setEnd] = useState(0);
      const [hover, setHover] = useState(null);
      const geomRef = useRef(null);
      const dragRef = useRef(null);
      const boxRef = useRef(null);
      const canvasRef = useRef(null);
      const [size, setSize] = useState({ w: 0, h: 0 });
      const k = useKline(stock?.symbol, period, period === 'day' ? 320 : period === 'week' ? 200 : 120);
      const bars = k.bars;
      const holding = db.holdings.find((hobj) => hobj.code === code);
      const cost = holding ? holding.cost : null;

      useLayoutEffect(() => {
        const box = boxRef.current;
        if (!box) return undefined;
        const ro = new ResizeObserver(() => setSize({ w: box.clientWidth, h: box.clientHeight }));
        ro.observe(box);
        setSize({ w: box.clientWidth, h: box.clientHeight });
        return () => ro.disconnect();
      }, []);

      useEffect(() => {
        if (bars.length) {
          setEnd(bars.length);
          setCount(period === 'day' ? 120 : period === 'week' ? 100 : 80);
        }
      }, [bars, period]);

      useLayoutEffect(() => {
        const cv = canvasRef.current;
        const box = boxRef.current;
        if (!cv || !box) return;
        const sized = sizeCanvas(cv, box);
        if (!sized) return;
        const { ctx, W, H } = sized;
        const all = bars;
        if (!all.length) {
          ctx.fillStyle = '#5b6574';
          ctx.font = '12px -apple-system,sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText(k.loading ? '加载中…' : '暂无数据', 14, 26);
          geomRef.current = null;
          return;
        }
        const cnt = Math.min(count, all.length);
        const e = clamp(end || all.length, cnt, all.length);
        const start = Math.max(0, e - cnt);
        const vis = all.slice(start, e);
        const padL = 10, padR = 66, padT = 30, padB = 22;
        const cw = Math.max(10, W - padL - padR);
        const ch = Math.max(10, H - padT - padB);
        const priceH = ch * 0.72;
        const volGap = ch * 0.07;
        const volH = ch * 0.21;
        const volTop = padT + priceH + volGap;

        let lo = Infinity, hi = -Infinity;
        for (const b of vis) {
          if (b.l < lo) lo = b.l;
          if (b.h > hi) hi = b.h;
          for (const p of [5, 10, 20, 60]) {
            const v = b['ma' + p];
            if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; }
          }
        }
        if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) {
          hi = (hi || 1) * 1.01 + 0.01;
          lo = (lo || 0) * 0.99 - 0.01;
        }
        const pad = (hi - lo) * 0.06 || 0.01;
        lo -= pad;
        hi += pad;
        const y = (v) => padT + ((hi - v) / (hi - lo)) * priceH;
        const cx = (i) => padL + (i + 0.5) * (cw / vis.length);
        const bw = cw / vis.length;
        geomRef.current = { padL, cw, bw, start, len: vis.length };

        ctx.font = '10px "SF Mono",Menlo,monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        for (let g = 0; g <= 4; g++) {
          const v = hi - ((hi - lo) * g) / 4;
          const yy = y(v);
          ctx.strokeStyle = '#1b212b';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.fillStyle = '#5b6574';
          ctx.fillText(v.toFixed(3), padL + cw + 6, yy);
        }
        ctx.strokeStyle = '#1b212b';
        ctx.beginPath(); ctx.moveTo(padL, volTop + volH); ctx.lineTo(padL + cw, volTop + volH); ctx.stroke();

        const vmax = Math.max(1, ...vis.map((b) => b.v));
        const bodyW = Math.max(1, bw * 0.62);
        vis.forEach((b, i) => {
          const up = b.c >= b.o;
          const color = up ? '#ff4d5e' : '#35d08a';
          const x = cx(i);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y(b.h)); ctx.lineTo(x, y(b.l)); ctx.stroke();
          ctx.fillStyle = color;
          const yo = y(b.o), yc = y(b.c);
          const top = Math.min(yo, yc);
          const hh = Math.max(1, Math.abs(yc - yo));
          ctx.fillRect(x - bodyW / 2, top, bodyW, hh);
          const vh = Math.max(0, (b.v / vmax) * volH);
          ctx.globalAlpha = 0.5;
          ctx.fillRect(x - bodyW / 2, volTop + volH - vh, bodyW, vh);
          ctx.globalAlpha = 1;
        });

        const maColors = { 5: '#ffd400', 10: '#7aa2ff', 20: '#ff8ad8', 60: '#8de0c0' };
        for (const p of [5, 10, 20, 60]) {
          ctx.strokeStyle = maColors[p];
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          let started = false;
          vis.forEach((b, i) => {
            const v = b['ma' + p];
            if (v == null) { started = false; return; }
            if (!started) { ctx.moveTo(cx(i), y(v)); started = true; }
            else ctx.lineTo(cx(i), y(v));
          });
          ctx.stroke();
        }

        ctx.font = '10px "SF Mono",Menlo,monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        let lx = padL;
        for (const p of [5, 10, 20, 60]) {
          ctx.fillStyle = maColors[p];
          ctx.fillText('MA' + p, lx, 13);
          lx += 40;
        }

        ctx.fillStyle = '#5b6574';
        ctx.textAlign = 'center';
        const ticks = Math.min(5, vis.length);
        for (let t = 0; t < ticks; t++) {
          const i = Math.round((t * (vis.length - 1)) / Math.max(1, ticks - 1));
          const label = String(vis[i].d).slice(period === 'month' ? 2 : 5);
          ctx.fillText(label, clamp(cx(i), padL + 18, padL + cw - 18), H - 8);
        }

        if (cost != null && cost >= lo && cost <= hi) {
          const yy = y(cost);
          ctx.strokeStyle = '#ffd400';
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#ffd400';
          ctx.textAlign = 'left';
          ctx.fillText('成本 ' + cost.toFixed(3), padL + 4, yy - 8);
        }

        if (hover != null && vis[clamp(hover, 0, vis.length - 1)]) {
          const i = clamp(hover, 0, vis.length - 1);
          const b = vis[i];
          const x = cx(i);
          const yy = y(b.c);
          ctx.strokeStyle = '#7a8496';
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, volTop + volH); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.setLineDash([]);
          const tagY = clamp(yy - 9, padT, padT + priceH - 18);
          ctx.fillStyle = '#2a3140';
          ctx.fillRect(padL + cw + 2, tagY, 62, 18);
          ctx.fillStyle = '#e6eaf0';
          ctx.textAlign = 'left';
          ctx.fillText(b.c.toFixed(3), padL + cw + 6, tagY + 9);
        }
      }, [size, bars, count, end, hover, cost, period, k.loading]);

      useEffect(() => {
        const cv = canvasRef.current;
        if (!cv) return undefined;
        const onWheel = (e) => {
          e.preventDefault();
          const total = bars.length;
          if (!total) return;
          setCount((c) => {
            const next = chunkCount(c, e.deltaY < 0 ? 0.85 : 1.18, total);
            return next;
          });
        };
        cv.addEventListener('wheel', onWheel, { passive: false });
        return () => cv.removeEventListener('wheel', onWheel);
      }, [bars.length]);

      const onDown = (e) => {
        dragRef.current = { x: e.clientX, end: end || bars.length };
      };
      const onMove = (e) => {
        const geom = geomRef.current;
        if (!geom) return;
        if (dragRef.current) {
          const dx = e.clientX - dragRef.current.x;
          const shift = Math.round(-dx / Math.max(1, geom.bw));
          const total = bars.length;
          const cnt = Math.min(count, total || 1);
          if (total) setEnd(clamp(dragRef.current.end + shift, cnt, total));
          return;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        const rel = Math.floor(((e.clientX - rect.left - geom.padL) / geom.cw) * geom.len);
        if (rel >= 0 && rel < geom.len) setHover(rel);
        else setHover(null);
      };
      const onUp = () => { dragRef.current = null; };

      const s = stock;
      const last = bars[bars.length - 1];
      const meta = last
        ? `${fmtPrice(last.c)} · ${bars.length} 根 · ${bars[0].d} 起`
        : k.loading ? '加载中…' : '暂无数据';

      return h('div', {
        id: 'kmodal', className: 'modal',
        onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); },
      },
        h('div', { className: 'kpanel' },
          h('div', { className: 'khead' },
            h('div', { className: 'ktitle' },
              h('span', null, s?.name || code),
              h('span', { className: 'mono' }, code),
            ),
            h('div', { className: 'kmeta' }, meta),
            h('div', { className: 'grow' }),
            h('div', { className: 'seg' },
              K_PERIODS.map(([k2, l]) => h('button', {
                key: k2, className: period === k2 ? 'on' : '',
                onClick: () => setPeriod(k2),
              }, l)),
            ),
            h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
          ),
          h('div', { className: 'kbody', ref: boxRef },
            h('canvas', {
              id: 'kcv', ref: canvasRef,
              onMouseDown: onDown,
              onMouseMove: onMove,
              onMouseUp: onUp,
              onMouseLeave: () => { setHover(null); dragRef.current = null; },
              onDoubleClick: () => { setEnd(bars.length); setCount(period === 'day' ? 120 : period === 'week' ? 100 : 80); },
            }),
          ),
          h('div', { className: 'kfoot' }, '滚轮缩放 · 按住拖动平移 · 双击复位 · 腾讯前复权'),
        ),
      );
    }

    function chunkCount(c, factor, total) {
      const next = Math.round(c * factor);
      return clamp(next, 20, Math.min(400, Math.max(20, total)));
    }

    function Toasts({ toasts }) {
      return h('div', { id: 'toasts' },
        toasts.map((t) => h('div', { className: 'toast', key: t.id },
          h('b', null, t.title),
          t.body ? h('div', null, t.body) : null,
        )),
      );
    }

    function ErrBar({ error, onClose }) {
      if (!error) return null;
      return h('div', { id: 'errbar' },
        h('span', null, error),
        h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
      );
    }

    /* --------------------------------------------------------- 应用外壳 */

    function SidebarIcon(props) {
      const active = props && props.active;
      return h('svg', {
        viewBox: '0 0 24 24', width: 20, height: 20,
        style: { display: 'block', color: active ? 'var(--dsw-alias-brand-primary)' : 'currentColor' },
        'aria-hidden': true, focusable: false,
      },
        h('rect', { x: 3, y: 3, width: 9, height: 12, rx: 1, fill: 'currentColor', opacity: 0.9 }),
        h('rect', { x: 14, y: 3, width: 7, height: 7, rx: 1, fill: 'currentColor', opacity: 0.55 }),
        h('rect', { x: 3, y: 17, width: 6, height: 4, rx: 1, fill: 'currentColor', opacity: 0.55 }),
        h('rect', { x: 14, y: 12, width: 7, height: 9, rx: 1, fill: 'currentColor', opacity: 0.9 }),
        h('path', { d: 'M5 12l3-2.6 2.4 2 4-3.4', fill: 'none', stroke: '#ffd400', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    function useSystemTheme() {
      const read = () => {
        try {
          return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        } catch {
          return 'dark';
        }
      };
      const [theme, setTheme] = useState(read);
      useEffect(() => {
        let mq;
        try { mq = window.matchMedia('(prefers-color-scheme: light)'); } catch { return undefined; }
        const onChange = () => setTheme(mq.matches ? 'light' : 'dark');
        onChange();
        if (mq.addEventListener) mq.addEventListener('change', onChange);
        else if (mq.addListener) mq.addListener(onChange);
        return () => {
          if (mq.removeEventListener) mq.removeEventListener('change', onChange);
          else if (mq.removeListener) mq.removeListener(onChange);
        };
      }, []);
      return theme;
    }

    function App() {
      const { snap, db, ready, error, setError, snapshotAt, savedAt, countdown, loadSnapshot, updateDb, replaceDb } = useAppData();
      const { toasts, push } = useToasts();
      const [tab, setTab] = useState('map');
      const [inds, setInds] = useState(null);
      const [filterOpen, setFilterOpen] = useState(false);
      const [alertsOpen, setAlertsOpen] = useState(false);
      const [alertCode, setAlertCode] = useState('');
      const [klineCode, setKlineCode] = useState(null);
      const [locate, setLocate] = useState(null);
      const [dataMenu, setDataMenu] = useState(false);
      const [settingsOpen, setSettingsOpen] = useState(false);
      const indsInit = useRef(false);
      const systemTheme = useSystemTheme();

      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);
      const lang = normalizeLang(db.settings.lang);
      setLang(lang);
      const themePref = ['system', 'light', 'dark'].includes(db.settings.theme) ? db.settings.theme : 'system';
      const effectiveTheme = themePref === 'system' ? systemTheme : themePref;

      const period = db.settings.period || 'day';
      // 快照刚从随包种子回退时（generatedAt 很旧）先别按旧交易日建周/月基准，等实时快照到位
      const snapFresh = snap && Date.now() - (Date.parse(snap.meta?.generatedAt || '') || 0) < 3600e3;
      const periodTradeDate = snapFresh ? snap.meta.tradeDate : '';
      const periodQuery = usePeriodData(period, periodTradeDate);
      const periodReady = period === 'day'
        || Boolean(periodQuery.data?.ready && periodQuery.data.tradeDate === snap?.meta?.tradeDate);
      const mapSnap = useMemo(() => {
        if (period === 'day' || !periodReady || !snap) return snap;
        const bases = periodQuery.data?.[period]?.bases;
        return (bases && buildPeriodView(snap, bases)) || snap;
      }, [snap, period, periodReady, periodQuery.data]);
      const periodState = period === 'day' ? null : {
        ready: periodReady,
        loading: periodQuery.loading,
        error: periodQuery.error,
        done: periodQuery.done,
        total: periodQuery.total,
        retry: periodQuery.retry,
        since: periodQuery.data?.[period]?.since || '',
      };

      useEffect(() => {
        if (!snap || indsInit.current) return;
        indsInit.current = true;
        setInds(new Set(snap.industries.map((i) => i.name)));
      }, [snap]);

      useEffect(() => {
        const onDoc = (e) => {
          if (!e.target.closest?.('.ind-wrap')) setFilterOpen(false);
          if (!e.target.closest?.('.data-menu')) setDataMenu(false);
          if (!e.target.closest?.('.settings-wrap')) setSettingsOpen(false);
        };
        document.addEventListener('click', onDoc);
        return () => document.removeEventListener('click', onDoc);
      }, []);

      useEffect(() => {
        const onKey = (e) => {
          if (e.key !== 'Escape') return;
          setKlineCode(null);
          setAlertsOpen(false);
          setFilterOpen(false);
          setDataMenu(false);
          setSettingsOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
      }, []);

      /* 组合净值：每个交易日记录一次浮动盈亏率 */
      useEffect(() => {
        if (!snap || !db.holdings.length) return;
        const t = computeTotals(snap, db);
        const date = snap.meta.tradeDate;
        const pct = Number((t.plPct ?? 0).toFixed(2));
        const mv = Math.round(t.mv);
        const pl = Math.round(t.pl);
        const rec = db.equity.find((e) => e.d === date);
        if (rec && rec.plPct === pct && rec.mv === mv && rec.pl === pl) return;
        updateDb((d) => {
          const list = d.equity.filter((e) => e.d !== date);
          list.push({ d: date, mv, pl, plPct: pct });
          list.sort((a, b) => a.d.localeCompare(b.d));
          return { ...d, equity: list.slice(-180) };
        });
      }, [snap, db, updateDb]);

      /* 预警：快照刷新后检查 */
      useEffect(() => {
        if (!snap || !db.alerts.length) return;
        const now = Date.now();
        const fired = [];
        for (const a of db.alerts) {
          if (!a.on) continue;
          const s = byCode.get(a.code);
          if (!s) continue;
          const v = a.kind === 'pct' ? s.pct : s.price;
          if (v == null) continue;
          const hit = a.op === '>=' ? v >= a.value : v <= a.value;
          if (!hit) continue;
          if (a.last && now - a.last < 30 * 60e3) continue;
          fired.push({ id: a.id, at: now, code: a.code, name: s.name, cond: condText(a), price: s.price, pct: s.pct });
        }
        if (!fired.length) return;
        updateDb((d) => ({
          ...d,
          alerts: d.alerts.map((a) => {
            const f = fired.find((x) => x.id === a.id);
            return f ? { ...a, last: f.at } : a;
          }),
          alertLog: [
            ...fired.map((f) => ({ t: f.at, code: f.code, name: f.name, cond: f.cond, price: f.price, pct: f.pct })),
            ...d.alertLog,
          ].slice(0, 100),
        }));
        for (const f of fired) {
          push('预警触发 · ' + f.name, `${f.cond}，现价 ${fmtPrice(f.price)}（${fmtPct(f.pct)}）`);
        }
      }, [snap, db.alerts, byCode, updateDb, push]);

      const openAlerts = (code) => {
        setAlertCode(code || '');
        setAlertsOpen(true);
      };
      const locateTo = (code) => {
        setTab('map');
        setLocate({ code, n: Date.now() });
      };

      const exportData = () => {
        const body = {
          app: 'dsh-stock-flick',
          version: 1,
          exportedAt: new Date().toISOString(),
          watch: db.watch, holdings: db.holdings, trades: db.trades,
          alerts: db.alerts, alertLog: db.alertLog, equity: db.equity, settings: db.settings,
        };
        const blob = new Blob([JSON.stringify(body, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `stock-flick-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        setDataMenu(false);
        push('已导出', '自选、持仓、流水、预警会存成 JSON');
      };

      const importData = async (file) => {
        if (!file) return;
        try {
          const text = await readFileText(file);
          const raw = JSON.parse(text);
          const next = normalizeDb(raw);
          replaceDb(next);
          push('已导入数据', `自选 ${next.watch.length} · 持仓 ${next.holdings.length} · 流水 ${next.trades.length}`);
        } catch (e) {
          push('导入失败', e.message);
        }
        setDataMenu(false);
      };

      const alertOn = db.alerts.filter((a) => a.on).length;
      const meta = snap?.meta;
      const indTotal = snap?.industries.length || 0;
      const indOn = inds ? inds.size : indTotal;

      const themeOptions = [['light', '浅色'], ['dark', '深色'], ['system', '跟随系统']];
      const langOptions = [['zh-Hans', '简体中文'], ['zh-Hant', '繁体中文'], ['en', 'English']];

      return h('div', { className: 'sf-app', 'data-theme': effectiveTheme, lang: lang },
        h('header', { id: 'top' },
          h('div', { className: 'brand' }, 'stock flick', h('span', { className: 'tag' }, 'P2')),
          h('nav', { className: 'tabs' },
            h('button', { className: tab === 'map' ? 'on' : '', onClick: () => setTab('map') }, '云图'),
            h('button', { className: tab === 'watch' ? 'on' : '', onClick: () => setTab('watch') },
              '自选', h('span', { className: 'n' }, db.watch.length)),
            h('button', { className: tab === 'hold' ? 'on' : '', onClick: () => setTab('hold') },
              '持仓', h('span', { className: 'n' }, db.holdings.length)),
          ),
          tab === 'map' ? h('div', { id: 'mapTools' },
            h('div', { className: 'seg' },
              [['nmc', '流通市值'], ['mktcap', '总市值'], ['amount', '成交额']].map(([k, l]) => h('button', {
                key: k, className: db.settings.metric === k ? 'on' : '',
                onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, metric: k } })),
              }, l)),
            ),
            h('div', { className: 'seg' },
              [['day', '今日'], ['week', '本周'], ['month', '本月']].map(([k, l]) => h('button', {
                key: k,
                className: period === k ? 'on' : '',
                title: k === 'day' ? '今日涨跌幅' : k === 'week'
                  ? '本周涨跌幅：自上周最后一个交易日收盘起'
                  : '本月涨跌幅：自上个月最后一个交易日收盘起',
                onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, period: k } })),
              }, l)),
            ),
            h('div', { className: 'ind-wrap' },
              h('button', {
                className: 'btn',
                onClick: (e) => { e.stopPropagation(); setFilterOpen((v) => !v); },
              }, '行业 ', h('span', { className: 'n' }, `${indOn}/${indTotal}`), ' ▾'),
              filterOpen && snap ? h(IndustryPanel, {
                snap: mapSnap, inds: inds || new Set(), setInds, onClose: () => setFilterOpen(false),
              }) : null,
            ),
          ) : null,
          h('div', { className: 'right' },
            h('button', {
              className: 'btn bell' + (alertOn ? ' on' : ''),
              onClick: () => openAlerts(''),
            }, '预警 ', h('span', { className: 'n' }, alertOn)),
            h('button', { className: 'btn', title: '立即刷新快照', onClick: () => loadSnapshot(true) }, '刷新'),
            h('div', { className: 'settings-wrap', style: { position: 'relative' } },
              h('button', {
                className: 'btn', title: '设置',
                onClick: (e) => { e.stopPropagation(); setSettingsOpen((v) => !v); },
              }, '⚙ ', '设置'),
              settingsOpen ? h('div', {
                className: 'dropdown settings-menu',
                style: { right: 0, top: 34, width: 250, padding: 10 },
                onClick: (e) => e.stopPropagation(),
              },
                h('div', { className: 'settings-title' }, '外观'),
                h('div', { className: 'seg settings-options' },
                  themeOptions.map(([k, l]) => h('button', {
                    key: k, type: 'button', className: themePref === k ? 'on' : '',
                    onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, theme: k } })),
                  }, l)),
                ),
                h('div', { className: 'settings-title', style: { marginTop: 12 } }, '语言'),
                h('div', { className: 'seg settings-options' },
                  langOptions.map(([k, l]) => h('button', {
                    key: k, type: 'button', className: lang === k ? 'on' : '',
                    onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, lang: k } })),
                  }, l)),
                ),
              ) : null,
            ),
            h('div', { className: 'data-menu', style: { position: 'relative' } },
              h('button', {
                className: 'btn', title: '数据',
                onClick: (e) => { e.stopPropagation(); setDataMenu((v) => !v); },
              }, '⋯'),
              dataMenu ? h('div', { className: 'dropdown', style: { right: 0, top: 34, width: 190, padding: 6 } },
                h('div', { className: 'inditem', style: { cursor: 'pointer' }, onClick: exportData }, '导出 JSON'),
                h('label', { className: 'inditem', style: { cursor: 'pointer' } }, '导入 JSON',
                  h('input', {
                    type: 'file', accept: '.json', hidden: true,
                    onChange: (e) => { importData(e.target.files?.[0]); e.target.value = ''; },
                  }),
                ),
              ) : null,
            ),
            h('div', { id: 'status' },
              meta ? [
                h('b', { key: 't' }, meta.session || '—'),
                h('span', { key: 'g', className: 'mono', style: { marginLeft: 6 } },
                  meta.generatedAt ? meta.generatedAt.slice(11, 19) : '—'),
                h('span', { key: 'c', className: 'mono', style: { marginLeft: 6, color: 'var(--dim2)' } }, `${countdown}s`),
                savedAt ? h('span', { key: 's', title: '已保存', style: { marginLeft: 6, color: 'var(--down)' } }, '●') : null,
              ] : h('span', { key: 'w' }, ready ? '等待快照…' : '连接 Host…'),
            ),
          ),
        ),
        h('div', { className: 'sf-view' + (tab === 'map' ? '' : ' hide') },
          h(MapView, {
            snap: mapSnap, daySnap: snap, period, periodState,
            db, updateDb, inds, setInds,
            metric: db.settings.metric,
            pushToast: push,
            onKline: setKlineCode,
            onOpenAlerts: openAlerts,
            onLocate: locateTo,
            locate,
            active: tab === 'map',
            overlayOpen: Boolean(klineCode) || alertsOpen,
          }),
        ),
        tab === 'watch' ? h(WatchView, {
          snap, db, updateDb, pushToast: push,
          onLocate: locateTo,
          onKline: setKlineCode,
          onOpenAlerts: openAlerts,
          locateCode: locate?.code || null,
        }) : null,
        tab === 'hold' ? h(HoldView, {
          snap, db, updateDb, pushToast: push,
          onKline: setKlineCode,
        }) : null,
        h(AlertsDrawer, {
          open: alertsOpen, onClose: () => setAlertsOpen(false),
          snap, db, updateDb, pushToast: push, presetCode: alertCode,
        }),
        klineCode && snap ? h(KlineModal, {
          key: klineCode, code: klineCode, snap, db,
          onClose: () => setKlineCode(null),
        }) : null,
        h(Toasts, { toasts }),
        h(ErrBar, { error, onClose: () => setError('') }),
      );
    }

    const inject = ['slots'];

    function injectCss() {
      if (typeof document === 'undefined') return;
      const id = 'dsh-stock-flick/app.css';
      let tag = document.querySelector(`style[data-plugin-css="${id}"]`);
      if (!tag) {
        tag = document.createElement('style');
        tag.dataset.plugin = 'dsh-stock-flick';
        tag.dataset.pluginCss = id;
        document.head.appendChild(tag);
      }
      if (tag.textContent !== CSS) tag.textContent = CSS;
    }

    function apply(ctx) {
      injectCss();
      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: 'stock-flick',
        order: 30,
        label: () => 'stock flick',
      }, SidebarIcon));

      const Page = () => h(App);
      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: 'stock-flick',
      }, Page));
    }


    return { inject, apply };
  },
});
