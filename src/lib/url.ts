const ABSOLUTE_PATTERN = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

/**
 * 为站内路径补上站点根路径。
 * 当前站点固定部署在域名根路径（astro.config.mjs 中 base: '/'），
 * 因此返回的是以 / 开头的标准根路径；保留这层封装便于统一维护链接地址。
 */
export function withBase(path: string): string {
  if (!path || path.startsWith('#') || ABSOLUTE_PATTERN.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base === '/' ? '' : base.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}

/** 合并逻辑，供站内链接和资源地址共用。 */
export function asset(path: string): string {
  return withBase(path);
}

/** 判断导航项是否处于当前页面（含子页面）。 */
export function isActiveNav(pathname: string, href: string, key: string): boolean {
  const current = stripBase(pathname);
  if (key === 'home') {
    return current === '/';
  }
  const normalizedHref = href.replace(/\/+$/, '') || '/';
  const normalizedCurrent = current.replace(/\/+$/, '') || '/';
  return normalizedCurrent === normalizedHref || normalizedCurrent.startsWith(`${normalizedHref}/`);
}

export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base === '/' ? '' : base.replace(/\/+$/, '');
  if (normalizedBase && pathname.startsWith(normalizedBase)) {
    const rest = pathname.slice(normalizedBase.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}
