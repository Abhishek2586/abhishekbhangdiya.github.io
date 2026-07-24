"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, BrainCircuit, Briefcase, GraduationCap, Microscope } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const milestones = [
    { label: "VIT Pune", value: "B.Tech CSE · AI & ML", Icon: GraduationCap },
    { label: "Research", value: "Paper · Patent · Review", Icon: Microscope },
    { label: "Industry", value: "FlyRank · Infosys · AICTE", Icon: Briefcase },
    { label: "Focus", value: "Agentic & Healthcare AI", Icon: BrainCircuit },
];

export const SmoothScrollHero = () => {
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden bg-background px-6 pb-20 pt-32">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />
            <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                    <p className="mb-6 text-xs font-black uppercase tracking-[0.25em] text-primary">Experience · leadership · research</p>
                    <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.055em] text-foreground sm:text-8xl xl:text-[9rem]">BUILD.<br />LEARN.<br /><span className="text-shiny">LEAD.</span></h1>
                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">A journey through AI engineering internships, healthcare research, technical leadership and product delivery—grounded in {portfolioData.education[0].institution}.</p>
                    <div className="mt-10 grid gap-3 sm:grid-cols-2">
                        {milestones.map(({ label, value, Icon }, index) => (
                            <motion.div key={label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.08 }} className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card/60 p-4 backdrop-blur-sm">
                                <div className="rounded-xl bg-primary/10 p-2.5 text-primary"><Icon className="h-5 w-5" /></div>
                                <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">{label}</p><p className="mt-1 text-sm font-bold text-foreground">{value}</p></div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, delay: 0.15 }} className="relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-[3rem] border border-border/70 bg-muted shadow-2xl">
                    <Image src={portfolioData.personal.avatar} alt={portfolioData.personal.name} fill priority sizes="(max-width: 1024px) 90vw, 560px" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-10">
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Currently</p>
                        <h2 className="mt-2 text-3xl font-black">Front-end AI Engineering Intern</h2>
                        <p className="mt-2 text-white/70">FlyRank AI · July 2026 — Present</p>
                    </div>
                </motion.div>
            </div>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground"><ArrowDown className="h-4 w-4" /> Explore timeline</motion.div>
        </section>
    );
};
