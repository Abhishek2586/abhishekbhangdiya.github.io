"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { TechLogo } from "@/components/ui/TechLogo";

const stackMidpoint = Math.ceil(portfolioData.techStack.length / 2);
const primaryStackItems = portfolioData.techStack.slice(0, stackMidpoint);
const ecosystemItems = [
    ...portfolioData.techStack.slice(stackMidpoint),
    ...portfolioData.tools,
];

const ScrollerItem = ({ name, icon }: { name: string; icon: string }) => (
    <div className="group mx-2 flex items-center gap-3 rounded-2xl border border-black/10 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:bg-white dark:border-white/10 dark:bg-white/[0.045] dark:hover:border-white/20 dark:hover:bg-white/[0.08] md:mx-2.5 md:gap-4 md:px-5 md:py-3.5">
        <TechLogo name={name} src={icon} className="h-10 w-10 rounded-xl md:h-11 md:w-11" />
        <p className="whitespace-nowrap text-sm font-bold text-zinc-700 transition-colors duration-300 group-hover:text-black dark:text-zinc-300 dark:group-hover:text-white md:text-base">
            {name}
        </p>
    </div>
);

export const BrandScroller = () => {
    return (
        <div className="relative flex w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <motion.div
                animate={{
                    x: ["-50%", "0%"],
                }}
                transition={{
                    duration: 52,
                    ease: "linear",
                    repeat: Infinity,
                }}
                className="flex whitespace-nowrap py-1"
            >
                <div className="flex shrink-0">
                    {primaryStackItems.map((item, idx) => (
                        <ScrollerItem key={`tech-1-${idx}`} name={item.name} icon={item.icon} />
                    ))}
                </div>
                <div className="flex shrink-0">
                    {primaryStackItems.map((item, idx) => (
                        <ScrollerItem key={`tech-2-${idx}`} name={item.name} icon={item.icon} />
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export const BrandScrollerReverse = () => {
    return (
        <div className="relative flex w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <motion.div
                animate={{
                    x: ["0%", "-50%"],
                }}
                transition={{
                    duration: 58,
                    ease: "linear",
                    repeat: Infinity,
                }}
                className="flex whitespace-nowrap py-1"
            >
                <div className="flex shrink-0">
                    {ecosystemItems.map((item, idx) => (
                        <ScrollerItem key={`tool-1-${idx}`} name={item.name} icon={item.icon} />
                    ))}
                </div>
                <div className="flex shrink-0">
                    {ecosystemItems.map((item, idx) => (
                        <ScrollerItem key={`tool-2-${idx}`} name={item.name} icon={item.icon} />
                    ))}
                </div>
            </motion.div>
        </div>
    );
};
