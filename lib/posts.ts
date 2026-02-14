import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";

const postsPath = path.join(process.cwd(), "content", "posts");

export function getPostSlugs() {
  return fs.readdirSync(postsPath).filter((f) => f.endsWith(".mdx"));
}

export function getPostBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx?$/, "");
  const fullPath = path.join(postsPath, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return { slug: realSlug, frontMatter: data, content };
}

export function getAllPosts() {
  const slugs = getPostSlugs();
  const posts = slugs.map((slug) => getPostBySlug(slug));
  return posts.sort((a, b) => {
    const da = new Date(a.frontMatter.date || 0).getTime();
    const db = new Date(b.frontMatter.date || 0).getTime();
    return db - da;
  });
}

export async function renderPost(content: string) {
  const mdxSource = await serialize(content, { scope: {} });
  return mdxSource;
}
