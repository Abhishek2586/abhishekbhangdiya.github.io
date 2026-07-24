"use client";

import { motion } from "framer-motion";
import { BrainCircuit, GraduationCap, Microscope, Users } from "lucide-react";

const cards = [
    {
        eyebrow: "Higher education · 2024–2028",
        title: "VIT Pune",
        description: "B.Tech in Computer Science and Engineering (AI & ML), combining a CGPA of 8.8/10 with research, technical communities and hands-on product building.",
        stats: ["CGPA 8.8", "CSE · AI & ML", "Pune"],
        Icon: GraduationCap,
    },
    {
        eyebrow: "Research translated into products",
        title: "Applied AI",
        description: "Published work in lung-screening AI, patent work in connected health, and prescription-understanding research evaluated across 37,822 images.",
        stats: ["1 Paper Published", "1 Patent Published", "1 Paper Under Review"],
        Icon: Microscope,
    },
];

export default function ExperienceStickyScroll({ isLowPowerMode = false }: { isLowPowerMode?: boolean }) {
    return (
        <div className="mx-auto w-full max-w-6xl p-4 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
                {cards.map((card, index) => (
                    <motion.article
                        key={card.title}
                        initial={isLowPowerMode ? {} : { opacity: 0, y: 24 }}
                        whileInView={isLowPowerMode ? {} : { opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: index * 0.12 }}
                        className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-neutral-100 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl dark:border-white/10 dark:bg-[#0a0a0a] md:p-10"
                    >
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                        <p className="relative text-xs font-black uppercase tracking-[0.18em] text-primary">{card.eyebrow}</p>
                        <h3 className="relative mt-5 text-4xl font-black text-neutral-900 dark:text-white">{card.title}</h3>
                        <p className="relative mt-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{card.description}</p>
                        <div className="relative mt-7 flex flex-wrap gap-2">
                            {card.stats.map((stat) => (
                                <span key={stat} className="rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200">{stat}</span>
                            ))}
                        </div>
                        <div className="relative mt-auto flex items-end justify-between pt-12">
                            <card.Icon className="h-20 w-20 text-primary/80 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" strokeWidth={1.2} />
                            {index === 0 ? <BrainCircuit className="h-8 w-8 text-primary/50" /> : <Users className="h-8 w-8 text-primary/50" />}
                        </div>
                    </motion.article>
                ))}
                <motion.div
                    initial={isLowPowerMode ? {} : { opacity: 0, y: 20 }}
                    whileInView={isLowPowerMode ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-neutral-100 p-8 dark:border-white/10 dark:bg-[#0a0a0a] md:col-span-2 md:p-12"
                >
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">Learning through execution</p>
                    <h3 className="mt-4 max-w-4xl text-3xl font-black text-neutral-900 dark:text-white md:text-5xl">Internships, leadership and hackathons turn theory into judgement.</h3>
                    <p className="mt-5 max-w-3xl leading-relaxed text-neutral-600 dark:text-neutral-400">From FlyRank AI and Infosys Springboard to IEEE CIS operations and national innovation events, every experience strengthens both engineering depth and delivery discipline.</p>
                </motion.div>
            </div>
        </div>
    );
}
