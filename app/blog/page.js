import Link from 'next/link';
import BlogShell from '@/components/BlogShell';
import { getPosts } from '@/lib/blog';

export const metadata = {
  title: 'Blog: 0-to-1 GTM for B2B SaaS | Abdul Kaium',
  description: 'Plain guides for B2B SaaS founders on finding a buyer, testing demand and winning first customers.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndex() {
  const [pillar, ...rest] = getPosts();
  const card = (p, label) => (
    <Link key={p.slug} href={`/blog/${p.slug}`} className="block border-2 border-[#333] hover:border-[#00F0FF] p-8 bg-[#0A0A0A] transition-colors">
      <span className="font-mono text-xs tracking-widest text-[#00F0FF] uppercase mb-4 block">{label}</span>
      <h2 className="text-2xl font-display font-bold mb-4">{p.title}</h2>
      <p className="text-[#a0a0a0] text-sm leading-relaxed">{p.description}</p>
    </Link>
  );
  return (
    <BlogShell>
      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">0-to-1 GTM<span className="text-[#DFFF00]">.</span></h1>
        <p className="text-[#a0a0a0] mb-12 max-w-2xl">For B2B SaaS founders in the US and Europe. Start with the guide, then pick your next question.</p>
        <div className="mb-8">{card(pillar, 'Start here')}</div>
        <div className="grid gap-8 md:grid-cols-2">{rest.map((p, i) => card(p, `Step ${i + 1}`))}</div>
      </main>
    </BlogShell>
  );
}
