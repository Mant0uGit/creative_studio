export type WorkStatus = '构思中' | '创作中' | '开发中' | '已发布';
export type DateInput = Date | string;

export const statusClass: Record<WorkStatus, string> = {
  构思中: 'status--idea',
  创作中: 'status--writing',
  开发中: 'status--dev',
  已发布: 'status--live',
};

/** 把 YAML 日期或 YYYY-MM-DD 字符串统一成 UTC 的日期。 */
export function toDate(value: DateInput): Date {
  if (value instanceof Date) {
    return value;
  }
  return new Date(`${value.slice(0, 10)}T00:00:00Z`);
}

/** 输出 YYYY-MM-DD，供 <time datetime> 使用。 */
export function toIsoDate(value: DateInput): string {
  if (typeof value === 'string') {
    return value.slice(0, 10);
  }
  return value.toISOString().slice(0, 10);
}

/** 2026-12-20 → 2026.12.20 */
export function formatDate(value: DateInput): string {
  return toIsoDate(value).replaceAll('-', '.');
}

/** 2026-12-20 → 2026 年 12 月 20 日 */
export function formatChineseDate(value: DateInput): string {
  const [year, month, day] = toIsoDate(value).split('-').map(Number);
  return `${year} 年 ${month} 月 ${day} 日`;
}

/** 2026-12-20 → 2026 / 12 / 20 */
export function formatSlashDate(value: DateInput): string {
  return toIsoDate(value).replaceAll('-', ' / ');
}

/** 按日期倒序。 */
export function byDateDesc<T extends { data: { date: DateInput } }>(a: T, b: T): number {
  return toDate(b.data.date).getTime() - toDate(a.data.date).getTime();
}
