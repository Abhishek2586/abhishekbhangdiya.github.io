"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Users, Brain, Users2, MessageSquare, Puzzle,
  RefreshCw, BookOpen, Network, LineChart, Search
} from "lucide-react";

// Lucide icons disesuaikan dengan skill baru (AI & Software Engineer)
const skillIcons: Record<string, any> = {
  'Problem Solving': Puzzle,
  'Systemic Thinking': Network,
  'Critical Thinking': Brain,
  'Continuous Learning': BookOpen,
  'Analytical Thinking': LineChart,
  'Adaptability': RefreshCw,
  'Leadership': Users,
  'Communication': MessageSquare,
  'Teamwork': Users2,
  'Research Skills': Search,
};

// Popsy SVG illustrations yang dipastikan berfungsi
const skillVisuals: Record<string, string> = {
  'Problem Solving': 'https://illustrations.popsy.co/white/genius.svg',
  'Systemic Thinking': 'https://illustrations.popsy.co/white/abstract-art-6.svg',
  'Critical Thinking': 'https://illustrations.popsy.co/white/idea-launch.svg',
  'Continuous Learning': 'https://illustrations.popsy.co/white/student-going-to-school.svg',
  'Analytical Thinking': 'https://illustrations.popsy.co/white/success.svg',
  'Adaptability': 'https://illustrations.popsy.co/white/creative-work.svg',
  'Leadership': 'https://illustrations.popsy.co/white/team-idea.svg',
  'Communication': 'https://illustrations.popsy.co/white/communication.svg',
  'Teamwork': 'https://illustrations.popsy.co/white/shaking-hands.svg',
  'Research Skills': 'https://illustrations.popsy.co/white/presentation.svg',
};

const allCards = portfolioData.softSkills.slice(0, 10).map((skill, index) => ({
  id: index + 1,
  title: skill.name,
  description: skill.description,
  url: skillVisuals[skill.name] || 'https://illustrations.popsy.co/white/abstract-art-6.svg',
  Icon: skillIcons[skill.name] || Users
}));

export const HorizontalScrollCarousel = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-68%"]);

  return (
    <>
      <section className="relative bg-background px-5 py-16 md:hidden">
        <div className="mb-8">
          <p className="mb-3 font-mono text-[10px] font-black uppercase tracking-[0.22em] text-primary">
            Human capabilities
          </p>
          <h2 className="text-[2.2rem] font-black leading-[0.98] tracking-[-0.045em] text-foreground">
            Strategic Directives
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            The collaborative and leadership skills behind reliable technical delivery.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {allCards.map((card) => {
            const Icon = card.Icon;
            return (
              <article
                key={card.id}
                className="flex min-h-48 flex-col rounded-2xl border border-border/70 bg-card/20 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground/[0.06]">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-mono text-[9px] font-bold text-muted-foreground">
                    {String(card.id).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-sm font-black leading-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        ref={targetRef}
        className="relative hidden h-[350vh] bg-background md:block"
      >
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden pb-8 md:pb-12">

        {/* Title Section (Didorong ke paling atas layar) */}
        <div className="w-full px-6 md:px-24 pt-6 md:pt-8 lg:pt-12 z-20 flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/40 leading-[0.9] pb-2">
              Strategic Directives
            </h2>
            <div className="w-20 h-1.5 bg-primary mt-4 mb-4 rounded-full opacity-80"></div>
            <p className="text-muted-foreground text-base md:text-lg lg:text-xl font-medium max-w-2xl leading-relaxed">
              Interpersonal capabilities engineered for high-impact leadership and systemic problem solving in complex environments.
            </p>
          </motion.div>
        </div>

        {/* Carousel Items (Rata atas dengan jarak pasti agar teks tidak nempel) */}
        <div className="flex-1 flex items-center w-full relative mt-4 lg:mt-6">
          <motion.div style={{ x }} className="flex gap-6 md:gap-8 px-6 md:px-24 absolute w-max">
            {allCards.map((card) => {
              return <Card card={card} key={card.id} />;
            })}
          </motion.div>
        </div>
        </div>
      </section>
    </>
  );
};

const Card = ({ card }: { card: typeof allCards[0] }) => {
  const { Icon } = card;
  return (
    <div
      key={card.id}
      className="group relative h-[320px] w-[240px] sm:h-[360px] sm:w-[280px] md:h-[400px] md:w-[320px] lg:h-[440px] lg:w-[380px] overflow-hidden bg-card/10 hover:bg-card/30 border border-border/80 shadow-sm flex-shrink-0 transition-colors duration-500 rounded-none max-h-[50vh] lg:max-h-[60vh]"
    >
      {/* Sci-fi Corner Brackets (On Hover) */}
      <div className="absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-t-[2px] border-l-[2px] border-blue-600 dark:border-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 transform -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
      <div className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-t-[2px] border-r-[2px] border-blue-600 dark:border-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 transform translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
      <div className="absolute bottom-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-b-[2px] border-l-[2px] border-blue-600 dark:border-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 transform -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
      <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-b-[2px] border-r-[2px] border-blue-600 dark:border-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 transform translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />

      <div className="absolute inset-0 z-0 flex items-center justify-center p-6 sm:p-8 transition-transform duration-700 group-hover:scale-[1.03] opacity-60 group-hover:opacity-100">
        <img
          src={card.url}
          alt={card.title}
          className="w-full h-full object-contain dark:invert-0 invert"
        />
      </div>

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/60 to-transparent transition-opacity duration-500 opacity-90 group-hover:opacity-100 pointer-events-none"></div>

      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8 lg:p-10 pointer-events-none">
        <div className="flex items-center gap-3 mb-3 lg:mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div className="p-2 border border-border bg-background/50 backdrop-blur-sm rounded-none">
            <Icon className="w-4 h-4 lg:w-5 lg:h-5 text-foreground" />
          </div>
          <span className="text-[10px] lg:text-xs font-mono text-muted-foreground uppercase tracking-widest">
            #{String(card.id).padStart(2, '0')}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase text-foreground mb-2 lg:mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 leading-tight">
          {card.title}
        </h3>

        <p className="text-muted-foreground text-xs sm:text-sm lg:text-base leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150 border-t border-border/50 pt-3 lg:pt-4">
          {card.description}
        </p>
      </div>
    </div>
  );
};

export default HorizontalScrollCarousel;
