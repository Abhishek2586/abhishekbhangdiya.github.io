'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, Clock, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function BlogPostContent({ slug }: { slug: string }) {
    const router = useRouter();
    const [copied, setCopied] = useState(false);
    const post = portfolioData.blogs.find((item) => item.slug === slug);

    if (!post) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background px-6 text-center">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">Article not found</p>
                <h1 className="text-4xl font-black text-foreground">This story is not in the archive.</h1>
                <Link href="/blog" className="rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background">Back to blog</Link>
            </main>
        );
    }

    const copyLink = async () => {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
    };

    return (
        <main className="min-h-screen bg-background pb-28 pt-28">
            <article className="mx-auto w-full max-w-5xl px-6">
                <button onClick={() => router.back()} className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground">
                    <ArrowLeft className="h-4 w-4" /> Back
                </button>

                <header className="mx-auto max-w-4xl text-center">
                    <div className="mb-6 flex flex-wrap items-center justify-center gap-3 text-xs font-black uppercase tracking-[0.15em] text-primary">
                        <span>{post.category}</span>
                        <span className="text-muted-foreground/40">•</span>
                        <span className="inline-flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                    </div>
                    <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-foreground md:text-7xl">{post.title}</h1>
                    <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">{post.excerpt}</p>
                    <div className="mt-8 flex items-center justify-center gap-3">
                        <div className="relative h-11 w-11 overflow-hidden rounded-full border border-border">
                            <Image src={post.author.avatar} alt={post.author.name} fill sizes="44px" className="object-cover" />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-black text-foreground">{post.author.name}</p>
                            <p className="text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                    </div>
                </header>

                <div className="relative my-14 aspect-[16/8] overflow-hidden rounded-[2rem] border border-border/70 bg-muted">
                    <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1fr_auto]">
                    <div className="prose prose-lg max-w-none dark:prose-invert">
                        {post.content.split('\n\n').map((paragraph, index) => (
                            <p key={index} className="mb-8 text-lg leading-[1.9] text-muted-foreground">{paragraph}</p>
                        ))}
                        <div className="mt-12 flex flex-wrap gap-2 border-t border-border/60 pt-8">
                            {post.tags.map((tag) => <span key={tag} className="rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-muted-foreground">#{tag}</span>)}
                        </div>
                    </div>

                    <aside className="flex gap-2 md:sticky md:top-28 md:h-fit md:flex-col">
                        <button onClick={copyLink} aria-label="Copy article link" className="rounded-full border border-border bg-card p-3 text-muted-foreground transition-colors hover:text-primary">
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </button>
                        <a href="https://linkedin.com/in/abhishekbhangdiya" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-border bg-card p-3 text-muted-foreground transition-colors hover:text-primary"><Linkedin className="h-4 w-4" /></a>
                        <a href="https://github.com/Abhishek2586" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-border bg-card p-3 text-muted-foreground transition-colors hover:text-primary"><Github className="h-4 w-4" /></a>
                        <a href="mailto:abhishekbhangdiya@gmail.com" aria-label="Email" className="rounded-full border border-border bg-card p-3 text-muted-foreground transition-colors hover:text-primary"><Mail className="h-4 w-4" /></a>
                    </aside>
                </div>
            </article>
        </main>
    );
}
