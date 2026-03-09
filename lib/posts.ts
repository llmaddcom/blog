import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { format } from "date-fns";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

const postsDir = path.join(process.cwd(), "posts");

type FrontMatter = {
  title?: string;
  description?: string;
  date?: string;
  tags?: string[];
  draft?: boolean;
  slug?: string;
};

type ParsedPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  formattedDate: string;
  tags: string[];
  readingTime: string;
  content: string;
};

export type PostMeta = Omit<ParsedPost, "content">;

export type Post = PostMeta & {
  content: string;
  contentHtml: string;
};

function sanitizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function markdownToPlain(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_~\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function estimateReadingTime(text: string) {
  const words = markdownToPlain(text).split(" ").filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

function extractExcerpt(markdown: string) {
  const plain = markdownToPlain(markdown);
  return plain.length > 140 ? `${plain.slice(0, 140)}...` : plain;
}

function safeDate(value?: string) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date();
  }
  return date;
}

function parseMarkdown(fileName: string): ParsedPost | null {
  const raw = readFileSync(path.join(postsDir, fileName), "utf8");
  const { data, content } = matter(raw);
  const frontMatter = data as FrontMatter;

  if (frontMatter.draft) {
    return null;
  }

  const defaultSlug = fileName.replace(/\.md$/, "");
  const slug = sanitizeSlug(frontMatter.slug ?? defaultSlug);
  const parsedDate = safeDate(frontMatter.date);
  const tags = (frontMatter.tags ?? []).map((tag) => tag.trim()).filter(Boolean);

  return {
    slug,
    title: (frontMatter.title ?? defaultSlug).trim(),
    description: (frontMatter.description ?? extractExcerpt(content)).trim(),
    date: parsedDate.toISOString(),
    formattedDate: format(parsedDate, "yyyy-MM-dd"),
    tags,
    readingTime: estimateReadingTime(content),
    content
  };
}

function getAllParsedPosts(): ParsedPost[] {
  const files = readdirSync(postsDir).filter((file) => file.endsWith(".md"));

  return files
    .map(parseMarkdown)
    .filter((post): post is ParsedPost => Boolean(post))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllPostsMeta(): PostMeta[] {
  return getAllParsedPosts().map(({ content: _content, ...meta }) => meta);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const post = getAllParsedPosts().find((item) => item.slug === slug);

  if (!post) {
    return null;
  }

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(post.content);

  return {
    ...post,
    contentHtml: String(processed)
  };
}

export function getAllTags() {
  const tagCount = new Map<string, number>();

  for (const post of getAllPostsMeta()) {
    for (const tag of post.tags) {
      tagCount.set(tag, (tagCount.get(tag) ?? 0) + 1);
    }
  }

  return [...tagCount.entries()]
    .map(([name, count]) => ({ name, count, slug: encodeURIComponent(name.toLowerCase()) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getPostsByTag(tag: string) {
  const normalized = decodeURIComponent(tag).toLowerCase();
  return getAllPostsMeta().filter((post) =>
    post.tags.some((postTag) => postTag.toLowerCase() === normalized)
  );
}

export function getSearchSource() {
  return getAllParsedPosts().map(({ content, ...post }) => ({
    ...post,
    searchableText: `${post.title} ${post.description} ${post.tags.join(" ")} ${markdownToPlain(content)}`
  }));
}
