import Link from 'next/link';

export default function BlogShell({ children }) {
  return (
    <div className="min-h-screen bg-black text-[#F5F5F7] font-sans">
      <header className="w-full p-6 md:p-8 flex justify-between items-center border-b border-[#333]">
        <Link href="/" className="font-display text-2xl font-bold tracking-tighter">
          AK<span className="text-[#DFFF00]">.</span>
        </Link>
        <nav className="font-mono text-xs tracking-widest uppercase flex gap-6 md:gap-8">
          <Link href="/blog" className="hover:text-[#00F0FF]">Blog</Link>
          <Link href="/#contact" className="hover:text-[#00F0FF]">Contact</Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
