import { getCollection } from 'astro:content';
import { withBase } from './url';

/**
 * 阅读区只展示学习笔记集合中的文章。
 * 同步脚本已经把未发布草稿排除在 src/content/learning 之外；
 * 生产构建仍再过滤一次 publish，作为额外保护。
 */
export async function getLearningEntries() {
  const entries = await getCollection('learning');
  return entries
    .filter((entry) => !import.meta.env.PROD || entry.data.publish)
    .sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

export function learningHref(id: string) {
  return withBase(`/learning/${id}/`);
}

export function learningGroups(entries: Awaited<ReturnType<typeof getLearningEntries>>) {
  const groups = new Map<string, typeof entries>();
  for (const entry of entries) {
    groups.set(entry.data.category, [...(groups.get(entry.data.category) ?? []), entry]);
  }
  return [...groups.entries()];
}
