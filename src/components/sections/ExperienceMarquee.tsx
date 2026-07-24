"use client";

import { motion } from "framer-motion";

const firstRow = ["FlyRank AI", "Infosys Springboard", "VIT Pune", "AICTE", "IEEE CIS", "GedIT Coding Club"];
const secondRow = ["Healthcare AI", "Agentic AI", "RAG Systems", "Computer Vision", "Full-stack Products", "IoT & Embedded"];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
    const repeated = [...items, ...items];
    return (
        <div className="overflow-hidden py-2">
            <motion.div
                className="flex w-max gap-3"
                animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
                transition={{ duration: 28, ease: "linear", repeat: Infinity }}
            >
                {repeated.map((item, index) => (
                    <div key={`${item}-${index}`} className="flex h-24 min-w-56 items-center justify-center rounded-[1.5rem] border border-border/70 bg-card/70 px-8 text-center text-sm font-black uppercase tracking-[0.14em] text-foreground shadow-sm backdrop-blur-sm md:min-w-72">
                        {item}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

export default function ExperienceMarquee() {
    return (
        <section className="relative z-10 overflow-hidden bg-background py-8">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent md:w-48" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent md:w-48" />
            <Row items={firstRow} />
            <Row items={secondRow} reverse />
        </section>
    );
}
