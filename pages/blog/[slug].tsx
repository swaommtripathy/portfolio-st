import { GetStaticPaths, GetStaticProps } from "next";
import { getPostSlugs, getPostBySlug, renderPost } from "../../lib/posts";
import { MDXRemote } from "next-mdx-remote";
import React from "react";

export default function Post({ source, frontMatter }: any) {
  return (
    <article>
      <h1 className="text-2xl font-bold">{frontMatter.title}</h1>
      <div className="mt-4 text-sm text-gray-600">{frontMatter.date}</div>
      <div className="prose mt-6">
        <MDXRemote {...source} />
      </div>
    </article>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getPostSlugs();
  const paths = slugs.map((s) => ({ params: { slug: s.replace(/\.mdx?$/, "") } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  const post = getPostBySlug(slug);
  const source = await renderPost(post.content);
  return { props: { source, frontMatter: post.frontMatter } };
};
