/**
 * 站点全局配置
 * ------------------------------------------------------------
 * 修改这里可以统一调整：站点名称、印章、导航、描述与联系方式。
 */
export const site = {
  name: 'Mant0u的作品集',
  seal: '馒',
  englishName: 'MANT0U PORTFOLIO',
  /** 可选的站点副标题；留空时页头、页脚与浏览器标题都不显示。 */
  tagline: '',
  description: 'Mant0u的个人作品集，收录文字创作、游戏作品与个人学习阅读内容。',
  intro: '这里收录我的文字创作、游戏作品与个人学习笔记。',
  established: '2026',
  nav: [
    { label: '首页', href: '/', key: 'home' },
    { label: '文字创作', href: '/writings/', key: 'writings' },
    { label: '游戏作品', href: '/games/', key: 'games' },
    { label: '理解世界', href: '/learning/', key: 'learning' },
    { label: '关于', href: '/about/', key: 'about' },
  ],
  /**
   * 联系方式保持可配置，不伪造邮箱或社交账号。
   * 填入邮箱后，关于页会自动生成 mailto 链接。
   */
  contact: {
    email: '',
    note: '联系渠道还在整理中，稍后会在这里补充。',
  },
  /** 可以在这里补充真实的外站链接，例如 GitHub、投稿平台等。留空则不显示。 */
  social: [] as { label: string; href: string }[],
};

export type SiteConfig = typeof site;
