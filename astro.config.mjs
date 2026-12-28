import { defineConfig } from 'astro/config';

/**
 * 全局部署配置（腾讯云 EdgeOne Pages / EdgeOne Makers）
 * ------------------------------------------------------------
 * 站点固定部署在域名根路径，不依赖 GitHub Pages 的 BASE_PATH 子路径。
 *
 * SITE_URL 只用于生成 canonical 与 Open Graph 的绝对地址；
 * 可在 EdgeOne 项目环境变量里设为正式域名，本地不设置时使用占位域名，
 * 不影响 npm run build、根路径访问或静态资源加载。
 */
const site = process.env.SITE_URL || 'https://your-domain.example';

export default defineConfig({
  site,
  base: '/',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
