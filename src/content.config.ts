import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Astro 内容层（Content Layer）配置。
 * 文字作品与游戏项目直接读取 src/content 下的 Markdown；
 * AI 教材文章由 scripts/sync-learning.mjs 从个人知识库同步；
 * 开发草稿放在 Git 忽略的 .astro 子目录，生产内容只读取已发布快照。
 */

const statusSchema = z.enum(['构思中', '创作中', '开发中', '已发布']);

/** YAML 会把 2026-12-28 解析成 Date，这里统一转换为日期对象。 */
const dateSchema = z.coerce.date();

const assetPathSchema = z
  .string()
  .regex(
    /^\/(?:images|covers)\/.+\.(?:svg|png|jpe?g|webp|avif)$/i,
    '图片路径请以 /covers/ 或 /images/ 开头，扩展名可以是 svg、png、jpg、jpeg、webp、avif',
  );

const screenshotsSchema = z
  .array(
    z.object({
      src: assetPathSchema,
      alt: z.string(),
      caption: z.string().optional(),
      /** 是否为概念示意图。概念图标为 true 后，页面会显示「概念示意」标记。 */
      concept: z.boolean().default(false),
    }),
  )
  .default([]);

const linksSchema = z
  .array(
    z.object({
      label: z.string(),
      url: z.url(),
      type: z.enum(['试玩', '下载', '外部项目']).default('外部项目'),
    }),
  )
  .default([]);

const writings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writings' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: dateSchema,
    category: z.string(),
    cover: assetPathSchema,
    coverAlt: z.string().optional(),
    status: statusSchema,
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    /** 可选：在正文前显示的提示，例如说明作品尚在创作中。 */
    notice: z.string().optional(),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: dateSchema,
    category: z.string(),
    cover: assetPathSchema,
    coverAlt: z.string().optional(),
    status: statusSchema,
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    screenshots: screenshotsSchema,
    /** 只有真实存在的试玩、下载或项目链接才填写；留空则页面不会显示按钮。 */
    links: linksSchema,
    notice: z.string().optional(),
  }),
});

const learningSchema = z.object({
  title: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  summary: z.string(),
  updated: dateSchema,
  publish: z.boolean().default(false),
  kind: z.enum(['lesson', 'course']).default('lesson'),
  course: z.string().optional(),
  sequence: z.number().int().positive().optional(),
});

const learning = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/learning',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: learningSchema,
});
const learningDrafts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './.astro/learning-drafts',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: learningSchema,
});

export const collections = { writings, games, learning, learningDrafts };
