# 发布清单 · dsh-stock-flick

发布路径：**npm 包 → GitHub 仓库 → awesome-dsh-plugin PR** → 进入 `dsh-plugin-catalog` → DSH 插件市场的 Discover。

## 0. 需要用户提供

- GitHub 账号 / 组织名（`OWNER`），以及有 `repo` 权限的凭据（`gh auth login` 或 `GH_TOKEN`）。
- npm 账号（包名 `dsh-stock-flick` 目前未被占用），以及 publish 权限（`npm login` 或 `NPM_TOKEN`）。
- **不要把 token 发在聊天里**：在本机终端执行 `! gh auth login` / `! npm login`，或在当前 shell 设置环境变量后让我执行。我不会读取或回显 token。

## 1. 发布前检查

> `dsh plugin` 会把参数转给 pnpm。若终端里没有 pnpm，先补一个（DSH 桌面版自带一份）：
>
> ```bash
> cat > /tmp/pnpm-bin/pnpm <<'EOF'
> #!/bin/sh
> exec node "/Applications/DeepSeek Harness.app/Contents/Resources/runtime/primary-runtime/dependencies/pnpm/bin/pnpm.cjs" "$@"
> EOF
> chmod +x /tmp/pnpm-bin/pnpm
> export PATH="/tmp/pnpm-bin:$PATH"
> ```

```bash
cd dsh-stock-flick
npm run build && npm run check
npm pack --dry-run          # 确认包含 index.js/client.js/lib/seed/icon/docs
node -e "console.log(require('./package.json').name, require('./package.json').version)"
```

- `package.json`：`name=dsh-stock-flick`、`version=0.1.0`、`description` 与实际功能一致、`dsh.bundle.patch` 指向 `cordis.patch.yml`、`dsh.client` 声明 `platform=web`、`immediately=true`、`inject=["@deepseek-ai/dsh-client-ui-sidebar"]`。
- `cordis.patch.yml`：`- insert: - id: stock-flick, name: 'dsh-stock-flick'`。
- 仓库根目录：`README.md`、`README.en.md`、`LICENSE`、`icon.svg`、`docs/screenshots/`、`docs/icon-180.png`。
- 包内没有 `state.json`、`node_modules/`、`temp/`、个人路径或 token。

## 2. GitHub 仓库

仓库名：`dsh-stock-flick`，owner 用用户账号。

```bash
cd dsh-stock-flick
git init -b main
git add -A
git commit -m "Initial release: stock flick A-share heatmap, watchlist and portfolio"
# 如果本地已有 git，改成在已有仓库里提交

gh repo create rigelmansid/dsh-stock-flick --public --source=. --remote=origin \
  --description "A-share industry heatmap, watchlist and portfolio for DeepSeek Harness"
git push -u origin main
gh repo edit rigelmansid/dsh-stock-flick --add-topic dsh-plugin --add-topic deepseek-harness --add-topic stock --add-topic a-share
```

并把 `package.json` 里的占位 `OWNER`、`homepage`、`bugs` 换成真实地址后再次提交。

> awesome-dsh-plugin 要求 **仓库至少存在 1 天**。当天可以完成 npm 发布和仓库创建；PR 建议在仓库创建满 24 小时后再提，或在 PR 里说明创建时间，等维护者确认。

## 3. npm 发布

```bash
npm whoami
npm publish --access public
npm view dsh-stock-flick version dist.tarball
```

> **首次发布的 staged 占位**：全新包第一次 publish 后，registry 会先出现 `0.0.0-stage` 占位（README 为 “Temporary Holding Version”，约 337 字节），真实的 `0.1.0` 要等 npm 处理/审核完才出现。这不是失败，**不要重复发布**。等 1–5 分钟后用
> `npm view dsh-stock-flick@0.1.0 version --prefer-online` 确认；`0.1.0` 出现前 `pnpm add` 会报 `ETARGET`。
>
> 账号开了 2FA 时，`npm publish` 需要 OTP；Claude Code 的 `!` 是非交互式执行，无法弹输入框。要在真实终端运行并输入验证码，或加 `--otp=<6位码>`。

发布后在全新的 lab profile 里做一次“从 npm 安装”验证，而不是本地 link：

```bash
dsh plugin --profile lab-npm add dsh-stock-flick
dsh --profile lab-npm --port 7801 --no-open
# 打开页面，确认左侧 stock flick、云图 31/131/5581、自选添加与持仓
```

## 4. 插件市场 PR

目标仓库：`awesome-dsh-plugin/awesome-dsh-plugin`。新增文件：

`data/plugins/rigelmansid__dsh-stock-flick.yml`

```yaml
url: https://github.com/rigelmansid/dsh-stock-flick
name: rigelmansid/dsh-stock-flick
category: ui
description:
  en: 'A-share industry heatmap, watchlist and portfolio for DeepSeek Harness: 31 Shenwan sectors, 131 industries and 5,581 stocks in two nested treemaps with float/total cap and turnover sizing; 1/3/5-day intraday charts and daily/weekly/monthly candles with crosshair; rule-based trend analysis; editable trade ledger with realized P&L and a daily P&L curve; price/percent alerts and JSON export. Its HTTP routes have no DSH access check, so a web page open in your browser could call them.'
  zh: 'DeepSeek Harness 的 A 股行业云图、自选盯盘与持仓管理：31 个申万一级、131 个二级、5581 只个股的两层云图，面积可按流通市值/总市值/成交额切换；1/3/5 日分时与日周月 K 线（十字光标）；规则化趋势研判；可编辑交易流水、已实现盈亏与组合收益曲线；价格/涨跌幅预警与 JSON 导出。插件的 HTTP 路由没有 DSH 访问校验，浏览器里打开的任意网页都可以调用它们。'
icon: https://raw.githubusercontent.com/rigelmansid/dsh-stock-flick/main/docs/icon-180.png
```

提 PR：

```bash
gh repo fork awesome-dsh-plugin/awesome-dsh-plugin --clone
cd awesome-dsh-plugin
git checkout -b add-dsh-stock-flick
# 写入上面的 YAML
git add data/plugins/rigelmansid__dsh-stock-flick.yml
git commit -m "Add dsh-stock-flick"
git push -u origin add-dsh-stock-flick
gh pr create --repo awesome-dsh-plugin/awesome-dsh-plugin \
  --title "Add dsh-stock-flick" \
  --body "Adds dsh-stock-flick: A-share industry heatmap, watchlist and portfolio. npm: https://www.npmjs.com/package/dsh-stock-flick"
```

合并后 catalog 会重新生成；DSH 里在 **Plugins → Discover → Index sources** 添加：

```
https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json
```

即可搜到。

## 5. 后续版本

- 功能改动：`npm version patch|minor` → `npm publish --access public` → `git push --follow-tags`。
- catalog 的版本来自 npm，不需要每个版本都改 PR；仓库地址/分类/描述变了才更新 YAML。
- 升级后在 lab profile 重新安装（`dsh plugin --profile lab remove dsh-stock-flick` + `add`）并复验。
