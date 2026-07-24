import { notFound } from 'next/navigation';
import { portfolioData } from '@/data/portfolio';
import { BlogPostContent } from './BlogPostContent';

export function generateStaticParams() {
    return portfolioData.blogs.map((post) => ({
        slug: post.slug,
    }));
}

export const dynamicParams = false;

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    if (!portfolioData.blogs.some((post) => post.slug === slug)) {
        notFound();
    }

    return <BlogPostContent slug={slug} />;
}
