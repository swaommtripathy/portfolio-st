import Link from "next/link";
import { getAllPosts } from "../../lib/posts";

export default function Blog({ posts }: { posts: any[] }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Blog</h2>
      <ul className="mt-4 space-y-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="text-blue-600">{p.frontMatter.title}</Link>
            <div className="text-sm text-gray-600">{p.frontMatter.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();
  return { props: { posts } };
}
