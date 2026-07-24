"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, ChevronDown, Cloud, Medal, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface CertificateHeroScrollProps {
    onDownloadClick?: () => void;
    isLowPowerMode?: boolean;
}

const icons = [BookOpen, Award, Cloud, Medal, Trophy, BookOpen];

const CertificateHeroScroll: FC<CertificateHeroScrollProps> = ({ isLowPowerMode = false }) => {
    const featured = portfolioData.achievements.slice(0, 6);

    return (
        <section className="relative flex min-h-screen items-center overflow-hidden bg-background px-6 pb-20 pt-32">
            <div className="pointer-events-none absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
            <div className="relative mx-auto w-full max-w-[1500px]">
                <motion.div
                    initial={isLowPowerMode ? {} : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-14 max-w-4xl text-center"
                >
                    <p className="mb-5 text-xs font-black uppercase tracking-[0.25em] text-primary">Research · awards · certifications</p>
                    <h1 className="text-5xl font-black tracking-tight text-foreground md:text-8xl">Proof of <span className="text-shiny">progress.</span></h1>
                    <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">Published research, patent work, industry recognition and competitive learning—earned by building systems that can be evaluated, demonstrated and used.</p>
                </motion.div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {featured.map((achievement, index) => {
                        const Icon = icons[index % icons.length];
                        return (
                            <motion.article
                                key={achievement.id}
                                initial={isLowPowerMode ? {} : { opacity: 0, y: 30, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.55, delay: index * 0.08 }}
                                className="group rounded-[2rem] border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl md:p-8"
                            >
                                <div className="mb-10 flex items-start justify-between gap-4">
                                    <span className="rounded-full border border-border px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">{achievement.category}</span>
                                    <div className="rounded-2xl bg-primary/10 p-3 text-primary transition-transform group-hover:rotate-6 group-hover:scale-110"><Icon className="h-5 w-5" /></div>
                                </div>
                                <h2 className="text-xl font-black leading-tight text-foreground md:text-2xl">{achievement.title}</h2>
                                <p className="mt-3 text-sm font-semibold text-muted-foreground">{achievement.issuer}</p>
                                <p className="mt-8 text-xs font-black uppercase tracking-[0.18em] text-primary/70">{new Date(achievement.date).getFullYear()}</p>
                            </motion.article>
                        );
                    })}
                </div>

                <motion.div animate={isLowPowerMode ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="mt-12 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-muted-foreground">
                    Explore the full archive <ChevronDown className="h-4 w-4" />
                </motion.div>
            </div>
        </section>
    );
};

export default CertificateHeroScroll;
