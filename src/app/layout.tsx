import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display, Alex_Brush } from 'next/font/google';
import { getMessages, getLocale } from 'next-intl/server';
import { ThemeProvider, I18nProvider, SmoothScrollProvider } from '@/providers';

import '@/styles/globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair',
    display: 'swap',
});

const signature = Alex_Brush({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-signature',
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: 'Abhishek Bhangdiya | AI/ML Engineer',
        template: '%s | Abhishek Bhangdiya',
    },
    description: 'Portfolio of Abhishek Bhangdiya — an AI/ML engineer and VIT Pune researcher building agentic AI, healthcare intelligence, and full-stack products.',
    keywords: ['Abhishek Bhangdiya', 'AI engineer', 'machine learning', 'agentic AI', 'healthcare AI', 'VIT Pune', 'RAG', 'computer vision'],
    authors: [{ name: 'Abhishek Bhangdiya' }],
    creator: 'Abhishek Bhangdiya',
    metadataBase: new URL('https://abhishekbhangdiya.site'),
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://abhishekbhangdiya.site',
        title: 'Abhishek Bhangdiya | AI/ML Engineer',
        description: 'Agentic AI, healthcare intelligence, research, and full-stack product engineering.',
        siteName: 'Abhishek Bhangdiya Portfolio',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Abhishek Bhangdiya | AI/ML Engineer',
        description: 'Agentic AI, healthcare intelligence, research, and full-stack product engineering.',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    icons: {
        icon: '/favicon.svg',
    },
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
    ],
    width: 'device-width',
    initialScale: 1,
    minimumScale: 1,
};

import { ThemeAwareClickSpark } from '@/components/ui/ThemeAwareClickSpark';
import { ConditionalNavigation } from '@/components/layout/ConditionalNavigation';
import { ArcPreloaderWrapper } from '@/components/layout/ArcPreloaderWrapper';
import { ChatBot } from '@/components/layout/ChatBot';
import { ScrollPositionManager } from '@/components/layout/ScrollPositionManager';

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const locale = await getLocale();
    const messages = await getMessages();

    return (
        <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
            <body className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} ${signature.variable} font-sans relative`}>
                <ThemeProvider>
                    <I18nProvider locale={locale} messages={messages}>
                        <SmoothScrollProvider>
                            <ScrollPositionManager />
                            <ThemeAwareClickSpark>
                                <ArcPreloaderWrapper>
                                    <ConditionalNavigation>
                                        {children}
                                    </ConditionalNavigation>
                                </ArcPreloaderWrapper>
                                <ChatBot headless />
                            </ThemeAwareClickSpark>
                        </SmoothScrollProvider>
                    </I18nProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
