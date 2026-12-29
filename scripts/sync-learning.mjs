/**
 * 把个人知识库中允许公开的学习笔记同步到站点内容目录。
 *
 * 知识库默认位于主页仓库的同级目录 ../1229理解世界，也可以用环境变量
 * LEARNING_SOURCE 指定其他路径。只复制以下四个目录里的 Markdown：
 *   02_学科知识 / 03_专题研究 / 04_现实观察 / 05_判断与复盘
 * 并且只复制 Frontmatter 中 `publish: true` 的文章。
 *
 * 在 GitHub Actions 等没有本地知识库的环境中，脚本会保留仓库里已经提交的
 * src/content/learning 快照并正常退出，因此云端构建不依赖仓库外的文件。
 */
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.resolve(
  projectRoot,
  process.env.LEARNING_SOURCE || '../1229理解世界',
);
const targetRoot = path.join(projectRoot, 'src', 'content', 'learning');
const noteFolders = ['02_学科知识', '03_专题研究', '04_现实观察', '05_判断与复盘'];
const publishPattern = /^publish:\s*(?:true|"true"|'true')\s*(?:#.*)?$/m;

async function isDirectory(dir) {
  try {
    return (await stat(dir)).isDirectory();
  } catch {
    return false;
  }
}

async function collectMarkdown(dir) {
  if (!existsSync(dir)) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectMarkdown(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  return files;
}

function isPublished(markdown) {
  const frontmatter = markdown.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
  return Boolean(frontmatter && publishPattern.test(frontmatter[1]));
}

await mkdir(targetRoot, { recursive: true });

if (!(await isDirectory(sourceRoot))) {
  console.log(
    `[learning] 未找到本地知识库目录 ${sourceRoot}，保留仓库中已提交的公开笔记快照。`,
  );
  process.exit(0);
}

// 每次重新生成快照，避免已取消发布或删除的文章残留在站点里。
await rm(targetRoot, { recursive: true, force: true });
await mkdir(targetRoot, { recursive: true });

let copied = 0;
for (const folder of noteFolders) {
  await mkdir(path.join(targetRoot, folder), { recursive: true });
  for (const file of await collectMarkdown(path.join(sourceRoot, folder))) {
    const markdown = await readFile(file, 'utf8');
    if (!isPublished(markdown)) continue;

    const relativePath = path.relative(sourceRoot, file);
    const destination = path.join(targetRoot, relativePath);
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(file, destination);
    copied += 1;
  }
}

// 让空目录也能被 Git 保留，方便首次克隆后直接构建。
await writeFile(path.join(targetRoot, '.gitkeep'), '');
console.log(
  `[learning] 已同步 ${copied} 篇公开笔记：${sourceRoot} -> src/content/learning`,
);
