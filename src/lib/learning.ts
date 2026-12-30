import { getCollection } from 'astro:content';
import { withBase } from './url';

/** 公共快照始终单独读取；草稿只在开发环境读取自 .astro/learning-drafts。 */
export async function getLearningEntries() {
  const published = await getCollection('learning');
  const drafts = import.meta.env.PROD ? [] : await getCollection('learningDrafts');
  return [...published, ...drafts]
    .filter((entry) => !import.meta.env.PROD || entry.data.publish)
    .sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

export function learningLessons(entries: Awaited<ReturnType<typeof getLearningEntries>>) {
  return entries.filter((entry) => entry.data.kind === 'lesson');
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
