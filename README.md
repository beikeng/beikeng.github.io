# 贝肯｜1v1个性化目标导向科研陪跑 — 个人网站

纯静态单页网站，无需服务器、无外部追踪脚本。配色为清华紫（#660874）。
布局参照同行站点：固定深色顶栏、黑色首屏（hero）、数据条、适合人群网格、
案例故事、分区对比表、合同模块表、流程阶段等。

## 页面结构

| 路由 | 栏目 |
|---|---|
| `#/home` | 首页（Hero + 案例方向饼图 + Bento 数字总览 + 适合人群 + 案例故事 + 更多案例 + 底部 CTA） |
| `#/cases` | 学员案例（4 个故事 + 成果概览 + 案例库：编辑目录式列表，条目可展开，展示部分共 80+ 案例，数据更新至 2026.12，可按年份 / 类型 / 方向筛选） |
| `#/services` | 课程与价格（三档分区 + 对比表 + SCI 辅导合同模块表 + 7 步流程 + 时间节奏 + 边界 + FAQ） |
| `#/about` | 关于我 |
| `#/triage` | 科研分诊（诊断单式结果：选基础 + 目标 → 适合的文章类型；含常见情况对照表；结果可跳转到案例库对应方向） |

说明：
- 按之前确认，页面中**不包含联系方式与头像**，也没有引导加微信。
- 「SCI 辅导合同模块」表（模块一 ~ 模块五 / 服务内容 / 阶段标志文件）位于「课程与价格」页，数据来自提供的合同截图。
- 案例库 2025 年部分来自提供的「发表文献 (2).zip」，**已去掉可检索的精确论文题名**，只保留方向描述、数据来源与 IF / 级别（不再显示期刊名）；2026 年案例为持续更新内容（示例），可替换为真实案例。
- 为保护隐私，案例只保留类型、一句话背景、周期和结果，不写姓名、单位、患者细节。
- 首页 Hero 主按钮为「科研分诊（测测适合你的科研方向）」；次链接为「查看学员案例」。
- 首页数据总览为 Bento 卡片（80+ 案例 / 100% / IF 30+ / 3 档 / 7 步 / 1v1）；手机端自动两列配对。
- 手机端（≤900px）默认折叠「时间节奏」与 FAQ，桌面端默认展开。
- 手机端 Hero 保持宽松留白（未压缩）；底部 CTA 右侧「谢谢你读到这」感谢语右对齐。
- 分享预览 meta：og / twitter / itemprop / link image_src 均已配置；微信聊天卡片由微信自身抓取与缓存控制，可用带 `?v=` 的新链接触发重新抓取。
- 分享卡片：`share-card.png`（1200×630），已配置 og / twitter meta。`make-share-card.py` 可重新生成。
- 饼图数据为：生信 12 / 机器学习 8 / 影像组学 16 / Meta 12 / 研究生论文 10 / 临床研究 15 / 综述 5 / 课题申请 3（合计 81）。

## 上线前可选的微调项

- `favicon.svg`：当前为「贝」字图标，可换成你自己的 logo
- 已按 GitHub 用户名 `beikeng` 配好：`og:image` / `twitter:image` 指向 `https://beikeng.github.io/share-card.png`，`og:url` 与 `canonical` 为 `https://beikeng.github.io/`
- 如需恢复「预约分诊」页或加入联系方式，告诉我即可补上
- 页脚文字如需修改，直接搜「贝肯」替换

## 免费部署到 GitHub Pages

1. 注册/登录 [github.com](https://github.com)，点击右上角 **+** → **New repository**
2. 仓库名填 **`你的用户名.github.io`**（必须这个名字），Public，创建
3. 打开仓库上传页（如 `https://github.com/beikeng/beikeng.github.io/upload/main`）
4. 点页面里的 **choose your files**，全选 `beiken-site` 文件夹里根目录的所有文件
   （`index.html`、`styles.css`、`app.js`、`favicon.svg`、`share-card.png`、`README.md`），
   点 **Commit changes**
5. 打开仓库 **Settings → Pages**，确认 Source 为 `main` 分支根目录
6. 等 1–2 分钟，访问 `https://你的用户名.github.io/` 即可

> 说明：所有文件已改为平铺在根目录，不需要拖文件夹；用「choose your files」全选文件即可。

### 用 Git 命令行上传

```bash
cd beiken-site
git init
git add .
git commit -m "初版上线"
git branch -M main
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
git push -u origin main
```

## 本地预览

直接双击打开 `index.html` 即可（哈希路由，无需本地服务器）。
也可以：

```bash
cd beiken-site
python3 -m http.server 8000
# 浏览器访问 http://127.0.0.1:8000
```

## 后续修改

修改后重复「上传/推送」步骤即可，站点自动更新，全程免费。
