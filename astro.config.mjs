import { defineConfig } from 'astro/config';

/**
 * 部署配置
 * ------------------------------------------------------------
 * 默认发布到 GitHub Pages 项目站点：
 *   https://mant0ugit.github.io/creative_studio/
 * 因此 base 使用仓库名 /creative_studio/，站内链接和资源统一通过 src/lib/url.ts
 * 中的 withBase() 生成。
 *
 * 如需部署到根路径（例如腾讯云 EdgeOne Makers），在构建环境设置：
 *   BASE_PATH=/
 *   SITE_URL=https://你的域名
 * 本地需要指向其他仓库时，也可以用 BASE_PATH / SITE_URL 覆盖。
 */
const site = process.env.SITE_URL || 'https://mant0ugit.github.io';
const base = process.env.BASE_PATH || '/creative_studio/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
