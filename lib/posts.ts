import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import { slugify } from '@/lib/slugify';

const dir = path.join(process.cwd(), 'content', 'posts');

export type PostMeta = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  date: string;
  updated: string;
  author: string;
  readingTime: string;
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
  image?: string;
  imageAlt?: string;
};

export type Post = PostMeta & {
  content: string;
};

function readingTimeFor(content: string): string {
  const words = content.replace(/[#>*`_\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function toMeta(data: Record<string, unknown>, content: string, file: string): PostMeta {
  const required = ['title','slug','category','excerpt','date','author','seoTitle','seoDescription'] as const;
  for (const key of required) {
    if (!data[key]) throw new Error(`Missing frontmatter "${key}" in ${file}`);
  }
  return {
    title: String(data.title),
    slug: String(data.slug),
    category: String(data.category),
    excerpt: String(data.excerpt),
    date: String(data.date),
    updated: String(data.updated || data.date),
    author: String(data.author),
    readingTime: readingTimeFor(content),
    featured: Boolean(data.featured),
    seoTitle: String(data.seoTitle),
    seoDescription: String(data.seoDescription),
    image: data.image ? String(data.image) : undefined,
    imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
  };
}

export function extractFaqs(markdown: string): { q: string; a: string }[] {
  const lines = markdown.split('\n');
  const faqs: { q: string; a: string }[] = [];
  let inFaq = false; let q = ''; let a: string[] = [];
  const flush = () => { if (q && a.join(' ').trim()) faqs.push({ q, a: a.join(' ').trim() }); q=''; a=[]; };
  for (const line of lines) {
    if (/^##\s+FAQ/i.test(line)) { inFaq = true; continue; }
    if (inFaq && /^##\s+/.test(line)) { flush(); inFaq = false; continue; }
    if (!inFaq) continue;
    if (/^###\s+/.test(line)) { flush(); q = line.replace(/^###\s+/, '').trim(); continue; }
    if (q && line.trim()) a.push(line.trim().replace(/^[-*]\s+/, ''));
  }
  flush();
  return faqs;
}

export function getAllPosts(): PostMeta[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
      return toMeta(data, content, file);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getFeaturedPosts() {
  return getAllPosts().filter((p) => p.featured);
}

export function getCategories() {
  return Array.from(
    new Set(getAllPosts().map((p) => p.category))
  ).sort();
}

export function getPostsByCategory(category: string) {
  return getAllPosts().filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function getPostBySlug(slug: string): Post {
  const { data, content } = matter(fs.readFileSync(path.join(dir, `${slug}.mdx`), 'utf8'));

  return { ...toMeta(data, content, `${slug}.mdx`), content };
}

export async function markdownToHtml(markdown: string) {
  return (
    await remark()
      .use(remarkGfm)
      .use(remarkHtml)
      .process(markdown)
  ).toString();
}

export function extractHeadings(markdown: string) {
  return markdown
    .split('\n')
    .filter(
      l => l.startsWith('## ') || l.startsWith('### ')
    )
    .map(l => {
      const text = l.replace(/^###+\s/, '');
      return {
        id: slugify(text),
        text,
      };
    });
}
export function getSearchIndex(): PostMeta[] {
  return getAllPosts();
}
