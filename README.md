# 智造 GEO 实验室 · 制造业 GEO 教程站

一个面向工业制造、装备、零部件、原材料企业的 GEO（生成式引擎优化）教程网站。站点本身即是教程成果——每一页都在演示它自己所讲的 GEO 规范。

**线上地址**：https://chenjiyong-2026.github.io/manufacturing-geo-guide/

## 内容结构

- **首页**：定义句开头，核心词「制造业 GEO」前置，三支柱（被找到/被信任/被推荐），FAQ + Schema
- **GEO 教程**（6 篇）：GEO 是什么 / GEO 与 SEO 区别 / 关键词布局规范 / 结构化数据 / llms.txt / AI 可见度诊断
- **行业方案**：装备制造、零部件、原材料、工业自动化四类场景
- **客户案例**：真实交付数据与资质背书
- **关于 / 联系**：站点定位与联系方式

## SEO / GEO 规范落地

- **TDK**：Title 核心词前置，Description 60-160 字，H1 与 Title 一致；每页唯一
- **结构化数据**：全站 Organization + WebSite（@graph），页面级 Service / Article / FAQPage / BreadcrumbList / ItemList（JSON-LD）
- **llms.txt**：根目录提供，列出核心页面与内容原则
- **robots.txt**：允许主流 AI 爬虫（GPTBot / ClaudeBot / PerplexityBot / Bytespider），指向 sitemap
- **sitemap**：由 @astrojs/sitemap 自动生成
- **内容规范**：结论前置的定义句、问句式 H2/H3、对比表、编号列表、事实密度；无绝对化用语
- **关键词布局**：五层金字塔（核心词/行业词/场景词/型号词/问答词），详见 `guides/keyword-layout`

## 技术栈

Astro 4 + Odyssey 主题设计系统。静态生成，GitHub Actions 自动部署 Pages。

## 本地开发

```bash
npm install
npm run dev      # 本地预览
npm run build    # 构建到 dist/
```

## 定期发布

通过 WorkBuddy automation「制造业GEO内容自动发布」定期生成新教程，经 GitHub 自动提交到本仓库 `src/pages/guides/`，并同步更新教程总览与 llms.txt。发布遵循关键词布局规范与 GEO 内容规范，详见自动化 prompt。
