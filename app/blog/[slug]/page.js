import { notFound } from 'next/navigation';
import BlogShell from '@/components/BlogShell';
import { getPost, getPosts, SITE } from '@/lib/blog';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.metaTitle} | Abdul Kaium`,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.metaTitle, description: post.description, type: 'article', url: `/blog/${slug}` },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.published,
    author: { '@type': 'Person', name: 'Abdul Kaium', url: SITE },
    mainEntityOfPage: `${SITE}/blog/${slug}`,
  };
  return (
    <BlogShell>
      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-4">{post.title}</h1>
        <p className="font-mono text-xs text-[#a0a0a0] mb-8">By Abdul Kaium. Last updated <time dateTime={post.published}>27 December 2026</time>.</p>
        <article className="post" dangerouslySetInnerHTML={{ __html: post.html }} />
      </main>
    </BlogShell>
  );
}
