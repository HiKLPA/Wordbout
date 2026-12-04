# Wordbout

面向四六级及考研备考人群的英语学习应用。查词翻译、多种题型练习、大模型协助与评分、能力分析与统计放在同一条链路上，用户不必在词典、背词、写作批改、数据统计等软件间往复操作、转移数据。

Expo SDK 54 · React Native 0.81 · React 19 · TypeScript 5.9 · expo-router 6

## 功能

- 5个一级页面：主页、探索、课本、练习、更多。
- 9种题型：听力（听写、听力理解）；写作（作句、作文）；口语（词与短语、句与段、短文）；阅读理解；翻译，覆盖听、写、说、读、译五个板块。
- 5档题库：预计接入日常、CET4、CET6、IELTS、TOEFL 题库。
- 中英互译：内置 ECDICT 与 CC-CEDICT 离线词典，整句译文走大模型，另有 Wiktionary 在线英英。
- 大模型评分：给出总分、分项得分、问题定位与可执行建议四块内容，20 秒提示、30 秒兜底。
- 能力趋势：今日、近 7 天、近 30 天、近 3 月四档，按日、周、月聚合，含当前水平分档。
- 收藏与题集、写作本、断点续做、三语界面（英文、简体中文、繁体中文）。
- 使用数据统计：会话、页面停留（平均 / 占比 / 有效停留率）、点击排行与事件流水等，默认只存本机，可一键复制 JSON。
- 每日练习提醒：本机通知，当天已达标就不发；权限被拒只在设置页给说明，不反复弹窗。
- 练习日历：本周 / 本月 / 今年三档打卡标记，可对漏掉的日期补签（每周 1 次免费额度）。

## 界面

截图取自 `expo export --platform web` 的产物，390×844 视口、DPR 2、界面语言简体中文，并预置了一份模拟的学习记录，所以进度环、趋势图、收藏夹都是用过一阵的样子。重出：`npm run e2e:build && npm run shots`。

### 主页

<table>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/02-home.png" width="240" alt="主页" /></td>
    <td valign="top">
      <ul>
        <li>翻译输入框：点击进入中英翻译页，可选择在线词典。</li>
        <li>拍照翻译：调用相机或相册，先识别再翻译。</li>
        <li>语音翻译：点一次开始录音、再点一次结束，识别原文后给整句译文与关键词词条。</li>
        <li>两个功能都受隐私开关约束，未同意政策时进去只看到授权入口。</li>
      </ul>
    </td>
  </tr>
</table>

### 探索

顶栏左侧是 AI 探索，右侧是随机探索。空态给出三条示例提问，按最近学习情况动态调整。

<table>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/03-explore-ai.png" width="240" alt="AI 探索" /></td>
    <td valign="top">
      <ul>
        <li>AI 探索：像聊天一样连续追问。问单词给完整词条，音标、释义、词源故事、同根词、近义词、词性变形、搭配、例句都在一屏；问区别、要词表、要背词计划给分段回答。</li>
        <li>回答里自动辨析出的重点词加粗并转强调色，中英混排不留多余空格。</li>
        <li>回复面板底部跟着给建议追问，点一下接上上文。</li>
        <li>答案优先走大模型，接口不通时退回离线词典，并如实标注来源；同一问题的答案带缓存，重复问不再计费。</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/04-explore-random.png" width="240" alt="随机探索" /></td>
    <td valign="top">
      <ul>
        <li>随机探索：从题库中的高频单词中随机抽取，铺成比屏幕宽的词区或按 A-Z 排成一列，可选抽取数量、换一批，点击后展示详解面板，可收藏进收藏夹。</li>
        <li>切换排法只换呈现，不重抽词；点开任一词都能续到详解、收藏与朗读。</li>
      </ul>
    </td>
  </tr>
</table>

### 课本

<table>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/05-textbook.png" width="240" alt="课本" /></td>
    <td valign="top">
      <p>3 个分区按收藏语义排：星标为用户收藏夹，热门按学习人次排序，推荐是运营编辑挑选。课本卡片的封面、封面下进度条、点进去那一页的强调色同源，热门黄、推荐蓝、其余红。</p>
      <ul>
        <li>顶部继续学习条：最近在读的课本与进度，点击直接回到上次的单词。</li>
        <li>星标区：只放收藏夹卡片，右上角更多进收藏夹列表，可新建、删除、编辑样式。</li>
        <li>热门区：排序按学习人次，没人学过时退化成字典序，每日按配置时点刷新。</li>
        <li>推荐区：固定推荐词库。</li>
      </ul>
    </td>
  </tr>
</table>

### 练习

3 个进度环分别是今日时长、今日任务与近 30 天平均得分率，右滑将显示专注计时卡；下方为 4 类分区，每一类都有自己的一屏。

<table>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/06-practice.png" width="240" alt="练习" /></td>
    <td valign="top">
      <ul>
        <li>练习：往下按听说读写译 5 个板块列 9 种题型，点击后跳转二级页面，选择题库 / 文体 / 题目数，再逐题作答。</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/07-practice-quiz.png" width="240" alt="测验" /></td>
    <td valign="top">
      <ul>
        <li>测验：积累与综合两档。积累先选题数，再按中文释义默写英文；综合选题库后随机抽题覆盖 5 个板块。</li>
        <li>测验作答只留记录，不计入打卡与统计。</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/08-practice-sets.png" width="240" alt="题集" /></td>
    <td valign="top">
      <ul>
        <li>题集：练习时收藏的题目，按板块与测验分成两组，列表按收藏日期分区。</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/09-practice-trend.png" width="240" alt="能力趋势" /></td>
    <td valign="top">
      <ul>
        <li>能力趋势：今日、近 7 天、近 30 天、近 3 月四档，得分率、任务数、时长三张曲线，含当前水平分档。</li>
      </ul>
    </td>
  </tr>
</table>

### 更多

<table>
  <tr>
    <td width="272" valign="top"><img src="docs/screenshots/17-more.png" width="240" alt="更多" /></td>
    <td valign="top">
      <p>个人信息及设置页。</p>
      <ul>
        <li>头像：点头像弹出保存、更改、恢复默认，改动先存草稿，点保存才落库。</li>
        <li>昵称：2 到 16 字符校验，保存后立即同步。</li>
        <li>设置：字号、外观、三语界面、练习目标、每日提醒、隐私与数据。</li>
        <li>账号：退出登录、注销账号、扫码登录。</li>
        <li>关于与隐私：版本号与更新记录、隐私政策与用户协议。</li>
      </ul>
    </td>
  </tr>
</table>

### 各类二级页面

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/10-library.png" width="190" alt="词库详情" /><br />词库详情</td>
    <td align="center" width="33%"><img src="docs/screenshots/11-practice-answer.png" width="190" alt="练习作答" /><br />练习作答</td>
    <td align="center" width="33%"><img src="docs/screenshots/12-translate.png" width="190" alt="中英翻译" /><br />中英翻译</td>
  </tr>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/13-favorites.png" width="190" alt="单词收藏夹" /><br />单词收藏夹</td>
    <td align="center" width="33%"><img src="docs/screenshots/14-folders.png" width="190" alt="收藏夹列表" /><br />收藏夹列表</td>
    <td align="center" width="33%"><img src="docs/screenshots/18-settings.png" width="190" alt="设置" /><br />设置</td>
  </tr>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/19-qr-login.png" width="190" alt="扫码登录" /><br />扫码登录</td>
    <td align="center" width="33%"><img src="docs/screenshots/20-about.png" width="190" alt="关于" /><br />关于与更新记录</td>
    <td align="center" width="33%"></td>
  </tr>
</table>

- 词库详情：顶部进度条显示已学数量，正文是单词详解，音标、义项、派生词、常用短语、例句分组展开；右上角星标收藏，底部上一词与下一词，右端圆钮展开完整词表。
- 练习作答：选题库、选题材、作答三段。提交后对错只落在选项上，底栏固定三枚按钮：查看解析、加入题集、下一题；主观题给分数、分项、问题定位与可执行建议。
- 中英翻译：源语言自动识别，词典可在离线简明英汉、CC-CEDICT、Wiktionary 间切换；输入英文时给前缀联想，结果面板右上角可收藏。
- 单词收藏夹：4 种分类，A-Z、按词性、按收藏时间、单词详解。
- 收藏夹列表：时序、颜色、A-Z 3 种排序，新建时可挑封面色，左滑删除，内置默认夹不可删。
- 设置：显示大小、明暗与高对比、减少动效、三语切换、每日练习目标、提醒时间与权限说明。
- 扫码登录：二维码由令牌生成，下方给出手机端确认步骤，可双击刷新。
- 关于：版本号与逐版更新记录，正文可滚动，不联网。

## 运行

```bash
npm install
cp .env.example .env     # 填入大模型密钥（可选，缺省走离线词条）
npm start                # Expo Go 扫码；或 npm run web
```

## 目录

| 路径 | 职责 |
| --- | --- |
| `src/app` | 路由与页面，文件即路由（24 个页面路由） |
| `src/components` | 展示组件与图表 |
| `src/domain` | 纯逻辑：统计口径、评分、日期、收藏 |
| `src/data` | 词库题库、四部词典、大模型与翻译调用 |
| `src/config` | 配置中心：题库、门槛、超时、模型名 |
| `src/theme` | 设计令牌、字阶、中英混排字体分流 |
| `src/i18n` | 三语词表与漏译审计 |
| `src/lib` | 本地持久化、埋点采集与队列、本机通知排程 |
| `src/store` | 全局状态与领域动作 |
| `tests/unit` | 领域逻辑单元测试（Vitest） |
| `tests/e2e` | 浏览器端到端、性能测量与测试服务器（Playwright） |
| `docs` | 需求规格说明书、测试过程记录 |
| `docs/screenshots` | 本文档引用的界面截图，`npm run shots` 重出 |

## 工程规范

```bash
npm run typecheck    # 类型检查
npm run lint         # 代码规范
npm run i18n:check   # 词条构建与漏译审计，未收录应为 0
npm run dict:build   # 重建词典数据（源数据约 30 MB，--no-download 走缓存）
npm run fonts:subset # 字体子集化，同时产出原生用的 ttf 与 web 用的 woff2
npm run shots        # 重出本文档用的界面截图（先 npm run e2e:build）
```

本地化以中文原文为键，英文词表在 `src/i18n/en`，繁体由 OpenCC 生成不手改。词库、题库、门槛、超时与模型名集中在 `src/config/appConfig.ts`，改参数不需要发版。

## 测试

```bash
npm run test:unit                          # 领域逻辑单测，120 条，约 3s
npm run e2e:build                          # 导出 web 产物到临时目录
E2E_CHANNEL=msedge npm run test:e2e        # 浏览器端到端，38 条，约 50s
E2E_CHANNEL=msedge node tests/e2e/perf.mjs # 性能快照（首屏、传输量、切页、提交）
```

单元测试用 Vitest 直接验证 `src/domain` 的纯函数；端到端用 Playwright 跑在 `expo export --platform web` 的产物上，选择器只用可访问名，文案匹配同时接受中英文。机器上没装 Playwright 自带 chromium 时用 `E2E_CHANNEL=msedge` 复用系统 Edge。完整测试过程、缺陷清单与优化对比见 `docs/testing.md`。

## 文档

- `docs/SRS.md` 需求规格说明书全文，九章，每条功能含验收标准。
- `docs/testing.md` 测试过程、缺陷清单与性能优化记录。

## 已知限制

- 数据仅保存在设备本地，暂无服务端同步，跨设备不通用。
- 大模型密钥通过构建期环境变量注入，正式发布应下沉到服务端做转发、限流与审计。
- 原生端（iOS / Android）尚无自动化测试，端到端只覆盖 web 产物；持续集成未接入。
- 评分仍是本地启发式引擎，接口形态与大模型一致但分数只能看趋势，不作权威判分。
- 埋点默认只写本机（`appConfig.analytics.endpoint` 为空即不上报），没有服务端看板。
- 提醒是本机通知，排程在客户端重算：一次只排未来 7 天，回到前台或状态变化时重排；网页版不支持本地通知。
- 补签只补签到记录，不补练习时长与任务数，学习统计仍以作答明细为准。
- 适配 iOS 13 及以上、Android 8.0 及以上。
