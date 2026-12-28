/**
 * 站点全局配置
 * ------------------------------------------------------------
 * 改这里即可统一替换：工作室名称、标语、描述、导航、联系方式。
 * 名称「砚边工作室」是暂定占位，不是一个已经注册的品牌。
 */
export const site = {
  name: '砚边工作室',
  shortName: '砚边',
  seal: '砚',
  englishName: 'YANBIAN STUDIO',
  tagline: '在纸上推演，在规则里写人。',
  description:
    '砚边工作室是一个独立创作空间，持续进行文学写作、历史策略游戏与互动叙事实验。这里收录正在成形中的作品与创作日志。',
  intro:
    '砚边工作室是一间一个人的创作工作室。这里连载尚未成形的故事，也记录一款历史策略游戏从规则到沙盘的漫长搭建。慢一点，做久一点。',
  established: '2026',
  nav: [
    { label: '首页', href: '/', key: 'home' },
    { label: '文字创作', href: '/writings/', key: 'writings' },
    { label: '游戏作品', href: '/games/', key: 'games' },
    { label: '创作日志', href: '/journal/', key: 'journal' },
    { label: '关于', href: '/about/', key: 'about' },
  ],
  navKeys: {
    home: ['/', '/writings/', '/games/', '/journal/', '/about/'],
  },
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
  footerNote: '写作与做游戏，都是在有限的规则里，推演人的选择。',
};

export type SiteConfig = typeof site;
