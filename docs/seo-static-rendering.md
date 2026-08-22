# 技术 SEO：静态预渲染与永久链接

## 目标

让公开博客内容在不执行 JavaScript 时仍可被搜索引擎发现、读取和理解，同时保留现有 uni-app H5 交互体验。

验收标准：

- 首页的初始 HTML 含站点介绍、文章标题、摘要和可抓取的 `<a href>` 链接。
- 每篇文章都有唯一的 `/post/{id}/` 永久链接，初始 HTML 含标题、摘要、作者、日期、正文、canonical、Open Graph、Twitter Card 和 `BlogPosting` JSON-LD。
- sitemap、RSS、站内链接和 canonical 全部使用同一永久链接。
- 根路径提供 `/robots.txt`、`/sitemap.xml` 和 `/feed.xml`；旧 `/static/feed.xml` 与 `/static/sitemap.xml` 保留兼容。
- 无效 `/post/{id}/` 不被 SPA fallback 伪装成 200 页面。
- 单元测试、类型检查和完整发布构建全部通过，发布产物不含密钥。

## 技术栈与命令

- Vue 3.4.21、uni-app H5、Vite 5.2.8、TypeScript 5.4、Vitest 1.6。
- 单测：`pnpm -C frontend-uniapp test:unit`
- 类型检查：`pnpm -C frontend-uniapp typecheck`
- 完整发布：`powershell -NoProfile -ExecutionPolicy Bypass -File scripts/publish.ps1`

## 结构与实现顺序

- `frontend-uniapp/composables/meta-tags.ts`：永久链接和运行时 JSON-LD 的单一规则来源。
- `frontend-uniapp/scripts/gen-seo-pages.mjs`：构建后读取文章与 H5 shell，生成静态首页、文章页和根级发现文件。
- `scripts/publish.ps1`：搜索索引 → H5 构建 → SEO 预渲染 → `site/` 镜像。
- `configs/Caddyfile`：严格服务 `/post/*`，不存在的文章返回真实 404。
- `frontend-uniapp/tests/unit/`：纯函数与发布产物契约测试。

实现采用构建时静态渲染，不按 User-Agent 区分响应。爬虫与用户拿到相同正文；浏览器加载后由现有应用接管页面，因此不属于动态渲染或内容伪装。

## 代码风格

```ts
export function buildPostUrl(postId: string, baseUrl: string): string {
  return `${baseUrl}/post/${encodeURIComponent(postId)}/`
}
```

- 复用项目现有命名、两空格缩进和无分号风格。
- 生成器只使用 Node 标准库和项目现有依赖，不新增生产依赖。
- 所有进入 HTML、XML、JSON-LD 的文章字段必须按上下文转义。

## 测试策略

- 先用单元测试固定永久链接、JSON-LD 字段、HTML 转义和根级发现文件。
- 发布后检查首页和抽样文章的初始 HTML，并验证 canonical、正文、结构化数据、sitemap/robots/RSS URL 一致。
- 运行完整现有单测、类型检查和构建，防止破坏 uni-app 页面。

## 边界

- 始终：使用生产 HTTPS 域名；保持文章正文与用户看到的内容一致；保留旧 feed/sitemap 地址兼容。
- 需另行决定：更换域名、改写文章内容、提交 Search Console/Bing Webmaster Tools。
- 禁止：硬编码密钥、按爬虫 User-Agent 返回不同内容、把搜索/筛选参数页加入 sitemap、生成不存在文章的软 404。

## 依据

- Google 建议 JavaScript 站点使用服务端渲染、静态渲染或 hydration，并指出并非所有机器人都执行 JavaScript。
- Google 建议 canonical、sitemap 和站内链接一致指向首选 URL。
- Google 推荐用 JSON-LD 描述博客文章，并要求结构化数据与页面可见内容一致。
