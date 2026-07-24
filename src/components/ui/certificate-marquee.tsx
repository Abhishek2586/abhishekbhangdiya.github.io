"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, BookOpen, Cloud, Medal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const categoryIcons = {
  certification: Cloud,
  award: Award,
  publication: BookOpen,
  recognition: Medal,
  competition: Medal,
};

export function CertificateShowcase() {
  const featured = portfolioData.achievements.slice(0, 8);

  return (
    <section className="relative w-full overflow-hidden bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1700px] px-4 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div className="max-w-4xl space-y-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary/70">
              Research, awards & credentials
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              Evidence behind the <span className="text-shiny">work.</span>
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Published healthcare-AI research, patent work, industry simulations,
              cloud credentials and recognition earned by turning ideas into working systems.
            </p>
          </div>
          <Link
            href="/achievements"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-background transition-transform hover:scale-105"
          >
            View all achievements
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((achievement, index) => {
            const Icon = categoryIcons[achievement.category];
            return (
              <motion.article
                key={achievement.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex min-h-64 flex-col justify-between rounded-[2rem] border border-border/70 bg-card/60 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl"
              >
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
                      {achievement.category}
                    </span>
                    <div className="rounded-2xl bg-primary/10 p-3 text-primary transition-transform group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold leading-tight text-foreground">
                    {achievement.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium text-muted-foreground">
                    {achievement.issuer}
                  </p>
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-primary/70">
                  {new Date(achievement.date).getFullYear()}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute left-1/4 top-1/3 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
    </section>
  );
}
