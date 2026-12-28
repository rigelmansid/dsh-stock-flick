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

### 坑 3 给用户的命令块带行尾注释，粘到 zsh 终端后命令报错（2026-12-01，已解决 2026-12-01）

- 现象：用户把发布命令整块粘进终端，`npm publish --access public # 开了 2FA 会要验证码` 报 `EUSAGE`，`git push --follow-tags # 需要能连上 GitHub` 报 `src refspec ... does not match any`；两条命令都没有真正执行，远端和 npm 都没有变化。
- 原因：macOS 的 zsh 交互模式默认不把 `#` 当注释（没开 `interactive_comments`），注释里的字被当成参数传给了 npm 和 git。
- 修法：给用户复制的命令块不写行尾注释，说明写在命令块外面；发布分步给，上一步成功再给下一步。
- 启示：交给用户执行的命令必须能原样粘贴运行；`PUBLISH.md` 里命令块的注释行也不要照搬。

### 坑 4 npm publish 返回 202 后，新版本要几分钟才出现（2026-12-01，已解决 2026-12-01）

- 现象：用户说发好了，`npm view dsh-stock-flick@0.2.0` 却是 404，`latest` 还停在 0.1.0。
- 原因：registry 对 publish 返回 `202 Accepted`，异步处理。0.2.0 从发布请求（约 14:40:50）到 registry 记录的发布时间（14:43:47）隔了约 3 分钟。`PUBLISH.md` 只写了首次发布有这个延迟，更新版本也一样。
- 修法：先看 npm 日志确认请求被接受（`~/.npm/_logs` 里 argv 含 `publish` 的那份，看 `http fetch PUT` 的状态码），再每隔十几秒用 `npm view <包>@<版本> version --prefer-online` 轮询，不要重复发布。
- 启示：发布前用 `npm publish --dry-run` 记下 `shasum`，发布后对比 `dist.shasum`，再把线上的包下载下来和仓库逐文件比对。

### 坑 5 agent 的 shell 连不上 github.com，git 推送要让用户在自己的终端做（2026-12-01，未解决）

- 现象：agent 的 shell 里 `gh api`、`gh auth status` 正常，但 `git ls-remote` 和 `curl https://github.com/` 超时（IPv4、IPv6 都一样）；用户随后在自己的终端里执行 `git push --follow-tags`，一次成功。
- 原因：没有查明。`github.com` 的 443 端口建不起 TCP 连接；22 端口和 `ssh.github.com:443` 能连，但没有 GitHub 认可的 SSH 密钥（`Permission denied (publickey)`）；agent 的 shell 里没有代理环境变量，也没有 git 代理配置。
- 修法：绕过：让用户在自己的终端执行 `git push --follow-tags`（命令不带注释，见坑 3）；agent 用 `gh api`（如 `commits/main`、`git/ref/tags/<标签>`）只读核对远端。根治要给 agent 的 shell 配代理，或由用户自己决定是否添加 SSH 密钥。
- 启示：推送前先 `curl -m 10 -I https://github.com`，不通就别反复重试 `git`；`gh` 能用不代表 `git` 能推。

### 坑 6 复验时腾讯前复权 K 线接口返回 501（2026-12-15，未解决）

- 现象：云图详情与自选详情的 K 线显示「K 线加载失败（接口受限）」，`GET /plugins/stock-flick/api/kline` 返回 `{"ok":false,"error":"http 501"}`；分时、快照和自动刷新正常。
- 原因：`https://web.ifzq.gtimg.cn/appstock/app/fqkline/get` 直接 curl 也返回 501（腾讯 WAF 页面），不是 DSH 0.3.0-rc.2 兼容性导致；未复权的 `/appstock/app/kline/kline` 接口仍返回 200。
- 修法：未解决。可考虑在 `fqkline` 失败时回退到未复权接口并提示，或换数据源；需要用户决定是否值得改。
- 启示：复验行情数据前先直接 curl 上游接口，区分外部限制与插件回归；发布记录里如实写明 K 线未复验。

### 坑 7 账号开启 2FA 时，agent 的非交互 npm publish 会报 EOTP（2026-12-15，已解决 2026-12-15）

- 现象：`npm whoami` 通过后执行 `npm publish --access public` 返回 `EOTP`，发布没有发生。
- 原因：npm 账号对写入操作要求一次性验证码，agent 的 shell 无法交互输入。
- 修法：由用户在自己的终端执行 `npm publish --access public` 并输入验证码；本机 npm 日志显示 `PUT 202`，约 2–3 分钟后 registry 出现 0.2.1，shasum 与本地 `npm publish --dry-run` 一致。
- 启示：发布前先确认账号是否要求 2FA；需要验证码的步骤留给用户在真实终端做，不要在聊天里传验证码或 token。

### 坑 8 npm token 失效，`npm login --auth-type=web` 的 2FA 安全密钥没走完（2026-12-25，已解决 2026-12-25）

- 现象：`npm whoami` 返回 E401，`npm publish --access public` 返回 E404（「not found or you do not have permission」）；`~/.npmrc` 里的旧 `_authToken`（40 位）不再有效。`npm login --auth-type=web` 第一次在浏览器里登录成功，但 CLI 保存 `~/.npmrc` 时被 workspace-write 沙箱拒绝（EPERM），token 没落盘；再次登录进了 npm 的 Security Key 2FA 页面，一直停在 `Verifying…`，用户最后选择取消 npm 发布。
- 原因：旧 npm token 失效；npm 网页登录要把新 token 写进 `~/.npmrc`（在 workspace 外，需要 wider sandbox 或用户自己终端）；账号还需要安全密钥/OTP。
- 修法：未解决。需要用户本人在本机终端完成 `npm login`（或用带 OTP 的终端），再看 `npm whoami`；agent 之后才能 `npm publish --access public`。不要再在聊天里传验证码/token，也不要反复发起 web login。
- 备注：0.2.2 的本地 commit（61052c7）和 tag v0.2.2 已经推到 GitHub，但 npm 上仍是 0.2.1；在完成 npm 登录前不要宣称已发布，也不要重发 0.2.1。GitHub 推送本轮成功（坑 5 的阻塞这次没出现）。
- 后续（已解决 2026-12-25）：重新 `npm login --auth-type=web`，用 `--userconfig "$PWD/temp/npm-publish/npmrc"`（并把 `--cache` / `--logs-dir` 指到 temp）避开写 `~/.npmrc` 的 EPERM；登录页约 5 分钟不操作就过期（`/-/v1/done` 从 202 变 404，npm 退回 couch 问 Username）。登录成功后 `npm whoami` 是 rigelmansid。`npm publish --access public` 仍报 EOTP，由用户在自己的终端执行 `NPM_CONFIG_USERCONFIG="$PWD/temp/npm-publish/npmrc" npm publish --access public`、按页面提示完成 OTP/安全密钥；npm 日志 `~/.npm/_logs/2026-12-25T06_39_31_135Z-debug-0.log` 显示 401 → web auth → PUT 202，06:41:16Z registry 出现 0.2.2。`temp/npm-publish/npmrc` 是新 token，绝不能入库/外传；`~/.npmrc` 里还是失效的旧 token。

### 坑 9 市场重装后激活报旧路径 ENOENT（2026-12-25，已解决 2026-12-25）

- 现象：从 dsh-market 装 dsh-stock-flick@0.2.2，pnpm 成功，但激活报 `stock-flick (dsh-stock-flick): failed to import: Error: ENOENT: no such file or directory, open '$HOME/Desktop/VBCD/P027_dsh stock flick/index.js'`，然后 manifest 被回滚。改用 plugin_manager 装 0.2.2 也一样。
- 原因：目录早前叫 `P027_dsh stock flick`（带空格），desktop profile 的 `link:` 安装让当时起就一直没重启的 DSH Node 进程把 `dsh-stock-flick` 的 ESM 解析结果缓存成了旧路径。目录改名、换 npm 安装之后 Node 仍返回旧 URL，于是 ENOENT。新起 Node 进程从同一 profile 解析正常（`import.meta.resolve` 得到 profile 下的 node_modules/dsh-stock-flick/index.js）。
- 修法：先 plugin_manager `install_bundle dsh-stock-flick@0.2.2` 把包装上；再把旧路径做成指向当前目录的兼容符号链接 `ln -s "$HOME/Desktop/VBCD/P027_dsh-stock-flick" "$HOME/Desktop/VBCD/P027_dsh stock flick"`；然后 `plugin_manager set_plugin include:stock-flick enabled=true` 让 Loader 重试导入 → fiberPhase active，侧栏出现 stock flick，点开云图正常（5581 只 A 股，31 一级 / 131 二级）。
- 启示：link 插件的目录改名后，正在跑的 DSH 进程里 Node 的 ESM 解析缓存不会失效（结果按 specifier+parentURL 缓存）。要么重启 DSH，要么用旧路径 symlink 兜底。下次重启后旧路径 symlink 可以删掉。
