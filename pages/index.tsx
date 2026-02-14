import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Welcome</h2>
      <p className="mt-4 text-lg">This is a starter Next.js + TypeScript portfolio with a blog.</p>
      <div className="mt-6">
        <Link href="/blog" className="text-blue-600">Read the blog</Link>
      </div>
    </div>
  );
}
