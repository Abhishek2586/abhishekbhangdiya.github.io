"use client";

import React, { useRef } from "react";
import { motion, useTransform, useSpring, easeOut, easeInOut, circOut, useMotionValueEvent } from "framer-motion";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { portfolioData } from "@/data/portfolio";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { BrandScroller, BrandScrollerReverse } from "@/components/ui/brand-scroller";
import { cn } from "@/lib/utils";
import { ArrowUpRight, BrainCircuit, Code2, Database, Network } from "lucide-react";
import MagneticEffect from "@/components/ui/MagneticEffect";

const builderSystems = [
    { label: "Agentic AI", detail: "Multi-agent workflows", Icon: Network },
    { label: "RAG Systems", detail: "Grounded intelligence", Icon: Database },
    { label: "Computer Vision", detail: "Applied perception", Icon: BrainCircuit },
    { label: "Product Engineering", detail: "Research to interface", Icon: Code2 },
];

const BlurInUpText = ({ text, animate }: { text: string; animate: boolean }) => {
    const words = text.split(" ");
    return (
        <motion.span
            initial="hidden"
            animate={animate ? "visible" : "hidden"}
            transition={{ staggerChildren: 0.01 }}
            aria-label={text}
        >
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block whitespace-pre">
                    {word.split("").map((char, charIndex) => (
                        <motion.span
                            key={charIndex}
                            variants={{
                                hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                                visible: { 
                                    opacity: 1, 
                                    y: 0, 
                                    filter: "blur(0px)", 
                                    transition: { type: "spring", bounce: 0, duration: 0.5 } 
                                }
                            }}
                            className="inline-block"
                            style={{ willChange: "filter, opacity, transform" }}
                        >
                            {char}
                        </motion.span>
                    ))}
                    {wordIndex < words.length - 1 && <span className="inline-block">&nbsp;</span>}
                </span>
            ))}
        </motion.span>
    );
};

interface IdentitySequenceProps {
    scrollYProgress: any; // Parent scroll progress [0, 1]
    isVisible: boolean;
}

export const IdentitySequence = ({ scrollYProgress, isVisible }: IdentitySequenceProps) => {
    const t = useTranslations("about");
    const [isTextAnimated, setIsTextAnimated] = React.useState(false);

    // Map the parent's scroll progress (0.4 to 0.85) to local progress (0 to 1).
    // This leaves 0.85 to 1.0 (approx 90vh) as a "pause" where the user can just read the Tech Stack before it scrolls away.
    const localProgress = useTransform(scrollYProgress, [0.4, 0.85], [0, 1]);

    // 1. Card Transformation (Entrance & Scaling)
    const cardScale = useTransform(localProgress, [0, 0.4], [0.8, 1], { ease: easeInOut });
    const cardY = useTransform(localProgress, [0, 0.4], ["60vh", "0vh"], { ease: easeInOut });
    const cardBorderRadius = useTransform(localProgress, [0.1, 0.4], ["60px", "0px"], { ease: easeInOut });

    // 2. Internal Content Scroll
    const contentY = useTransform(localProgress, [0.35, 1], ["0%", "-70%"], { ease: easeInOut });

    // 3. Elements specific animations
    const phase0Opacity = useTransform(localProgress, [0, 0.15], [1, 0]);
    const cardContentOpacity = useTransform(localProgress, [0.1, 0.3], [0, 1]);
    const bannerScale = useTransform(localProgress, [0.3, 0.8], [1.06, 1], { ease: easeInOut });
    // Reveal the final profile and ecosystem while they are actually inside the
    // viewport. Waiting until the end of the pinned sequence made the content
    // fade in only after it had already moved above shorter/full-screen windows.
    const textOpacity = useTransform(localProgress, [0.38, 0.52], [0, 1]);

    useMotionValueEvent(localProgress, "change", (latest) => {
        if (latest > 0.42 && !isTextAnimated) {
            setIsTextAnimated(true);
        }
    });

    // 4. Background Color Transition (Smoothing the exit)
    const cardBg = useTransform(
        localProgress,
        [0.8, 1],
        ["#EBEBEB", "#FFFFFF"]
    );
    const cardBgDark = useTransform(
        localProgress,
        [0.8, 1],
        ["#18181b", "#000000"]
    );

    const { resolvedTheme } = useTheme();
    const cardBgValue = resolvedTheme === 'dark' ? cardBgDark : cardBg;

    const marqueeItems = [
        <span key="1" className="text-[10rem] md:text-[16rem] font-black uppercase tracking-tighter mx-12 text-black dark:text-white leading-none">
            {portfolioData.personal.title}
        </span>,
        <div key="icon" className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-[#D1FF4D] flex items-center justify-center mx-12">
            <svg viewBox="0 0 100 100" className="w-20 h-20 md:w-32 md:h-32 fill-black dark:fill-zinc-900">
                <path d="M50 0 C60 30 100 40 100 50 C100 60 60 70 50 100 C40 70 0 60 0 50 C0 40 40 30 50 0" />
            </svg>
        </div>
    ];

    return (
        <div className="relative w-screen h-full flex flex-col items-center justify-center overflow-hidden bg-background dark:bg-black">
            {/* Phase 0: The Lead-in UI (Visible before card scales) */}
            <motion.div
                style={{ opacity: phase0Opacity }}
                className="absolute inset-0 z-0 flex flex-col items-center justify-center pointer-events-none -translate-y-8 md:-translate-y-12"
            >
                {/* Center Unified Action - Magnetic Group */}
                <div className="mb-10 pointer-events-auto md:mb-16">
                    <MagneticEffect>
                        <div className="group flex items-center gap-2 cursor-pointer">
                            <div className="relative rounded-full bg-black px-7 py-4 shadow-lg transition-all duration-500 group-hover:bg-[#c1e44a] group-hover:shadow-[0_0_30px_rgba(193,228,74,0.3)] dark:bg-white dark:group-hover:bg-[#c1e44a] md:px-10 md:py-5">
                                <div className="relative z-10 h-7 overflow-hidden">
                                    <div className="flex flex-col transition-transform duration-500 ease-out group-hover:-translate-y-1/2">
                                        <span className="text-white dark:text-black group-hover:text-black font-bold text-xl leading-7 transition-colors duration-500">
                                            {t("leadIn.aboutMe")}
                                        </span>
                                        <span className="text-black font-bold text-xl leading-7 transition-colors duration-500">
                                            {t("leadIn.aboutMe")}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-black shadow-lg transition-all duration-500 group-hover:bg-[#c1e44a] dark:bg-white dark:group-hover:bg-[#c1e44a] md:h-16 md:w-16">
                                <div className="relative z-10 h-8 overflow-hidden">
                                    <div className="flex flex-col transition-transform duration-500 ease-out group-hover:-translate-y-1/2">
                                        <ArrowUpRight className="w-8 h-8 text-white dark:text-black group-hover:text-black transition-colors duration-500" />
                                        <ArrowUpRight className="w-8 h-8 text-black transition-colors duration-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </MagneticEffect>
                </div>

                {/* Unified Bottom Labels Layer */}
                <div className="flex w-full max-w-[1200px] items-center justify-between gap-4 px-5 md:px-12">
                    <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium tracking-tight text-zinc-500 dark:text-white/60 md:gap-3 md:text-sm">
                        <motion.span
                            animate={{ y: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-4 h-4 flex items-center justify-center"
                        >
                            ↓
                        </motion.span>
                        <span>{t("leadIn.scroll")}</span>
                    </div>

                    <div className="shrink-0 text-[11px] font-medium tracking-tight text-zinc-500 dark:text-white/60 md:text-sm">
                        {t("leadIn.shortStory")}
                    </div>
                </div>
            </motion.div>

            {/* The Main Card Container */}
            <motion.div
                style={{
                    scale: cardScale,
                    y: cardY,
                    borderRadius: cardBorderRadius,
                    backgroundColor: cardBgValue,
                    willChange: "transform, background-color",
                }}
                className="relative w-full h-full flex flex-col overflow-hidden origin-bottom z-10"
            >
                {/* Unified Scrolling Content Wrapper */}
                <motion.div
                    style={{ y: contentY }}
                    className="relative w-full flex flex-col items-center"
                >
                    {/* Phase 1: Marquee Header (Top of the long card) */}
                    <div className="w-full h-screen flex items-center justify-center flex-shrink-0">
                        <motion.div style={{ opacity: cardContentOpacity }} className="w-full">
                            <InfiniteMarquee
                                items={marqueeItems}
                                speed={18}
                                className="w-full"
                                itemClassName="py-12"
                            />
                        </motion.div>
                    </div>

                    {/* Phase 2: Responsive builder banner */}
                    <div className="relative flex h-[100vh] w-full flex-shrink-0 items-center justify-center px-4 md:px-10 lg:px-20">
                        <motion.div
                            style={{ scale: bannerScale }}
                            className="group/banner relative h-[82vh] min-h-[540px] w-full max-w-[1500px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#090b0e] text-white shadow-[0_40px_120px_rgba(0,0,0,0.38)] md:rounded-[3rem]"
                        >
                            <div
                                className="pointer-events-none absolute inset-0 opacity-35"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                                    backgroundSize: "56px 56px",
                                }}
                            />
                            <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#d1ff4d]/15 blur-[100px]" />
                            <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-500/15 blur-[120px]" />

                            <div className="relative flex h-full flex-col p-5 sm:p-8 md:p-8 lg:p-12 xl:p-16">
                                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                    <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.24em] text-white/55 sm:text-[10px]">
                                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#d1ff4d]" />
                                        Builder profile · Online
                                    </div>
                                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35 sm:text-[10px]">Pune · India</span>
                                </div>

                                <div className="grid flex-1 items-center gap-6 py-6 md:grid-cols-[1.08fr_0.92fr] md:gap-8 lg:gap-12">
                                    <div>
                                        <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#d1ff4d] sm:text-xs">AI / ML · Research / Product</p>
                                        <h2 className="max-w-4xl text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl lg:text-7xl xl:text-8xl">
                                            Intelligence,
                                            <br />
                                            engineered for
                                            <br />
                                            <span className="text-[#d1ff4d]">real use.</span>
                                        </h2>
                                        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base lg:text-lg">
                                            AI/ML Engineer & Product Builder connecting models, data, APIs and interfaces into systems people can trust and use.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                                        {builderSystems.map(({ label, detail, Icon }, index) => (
                                            <motion.div
                                                key={label}
                                                initial={{ opacity: 0, y: 16 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.08 }}
                                                className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 backdrop-blur-sm transition-colors duration-300 group-hover/banner:border-white/20 sm:p-5"
                                            >
                                                <div className="mb-5 flex h-8 w-8 items-center justify-center rounded-xl bg-[#d1ff4d] text-black sm:h-10 sm:w-10">
                                                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                                                </div>
                                                <p className="text-xs font-black sm:text-sm">{label}</p>
                                                <p className="mt-1 text-[9px] leading-relaxed text-white/40 sm:text-[11px]">{detail}</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div className="hidden items-center justify-between border-t border-white/10 pt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white/35 sm:flex">
                                    <span>Research → Engineering → Product</span>
                                    <span className="text-[#d1ff4d]">Build · Learn · Lead</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Phase 3: Final Layout Text */}
                    <motion.div
                        style={{ opacity: textOpacity }}
                        className="w-full max-w-[1700px] mx-auto px-5 md:px-16 lg:px-24 pt-20 pb-8 md:pt-32 md:pb-12 flex-shrink-0"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
                            {/* Header Left */}
                            <div className="md:col-span-7">
                                <h3
                                    className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-snug text-black dark:text-white"
                                    dangerouslySetInnerHTML={{ __html: t.raw("profile.title") }}
                                />
                            </div>

                            {/* Paragraph Right */}
                            <div className="md:col-span-5 pt-1">
                                <p className="text-[13px] md:text-[15px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-normal">
                                    <BlurInUpText 
                                        text={`${t("profile.narrative")} ${t("profile.narrative2")}`} 
                                        animate={isTextAnimated} 
                                    />
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Phase 4: Tech Stack & Tools Scrollers */}
                    <motion.div
                        style={{ opacity: textOpacity }}
                        className="w-full max-w-[1700px] mx-auto py-20 flex flex-col gap-8 flex-shrink-0"
                    >
                        <div className="px-5 md:px-16 lg:px-24 mb-6">
                            <h4 className="text-lg md:text-xl uppercase tracking-[0.15em] font-bold text-zinc-500 dark:text-zinc-400">
                                Tech Stack & Ecosystem
                            </h4>
                        </div>
                        <BrandScroller />
                        <BrandScrollerReverse />
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
};
