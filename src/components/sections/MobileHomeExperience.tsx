"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  FileText,
  Github,
  MapPin,
  Sparkles,
} from "lucide-react";

import { portfolioData } from "@/data/portfolio";

const featuredProjectIds = [
  "project-file-ai",
  "project-pulmoscan",
  "project-fasalniti",
];

const featuredExperienceIds = ["prof-7", "prof-3", "lead-2"];

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div {...reveal} className="mb-7">
      <p className="mb-3 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-primary">
        {eyebrow}
      </p>
      <h2 className="max-w-[20rem] text-[2.15rem] font-black leading-[0.98] tracking-[-0.045em] text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-[21rem] text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function MobileSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative border-t border-foreground/10 px-5 py-16 ${className}`}
    >
      {children}
    </section>
  );
}

function formatPeriod(startDate: string, endDate?: string, isOngoing?: boolean) {
  const year = new Date(startDate).getFullYear();
  const endYear = endDate ? new Date(endDate).getFullYear() : null;

  if (isOngoing) return `${year} — Present`;
  if (endYear && endYear !== year) return `${year} — ${endYear}`;
  return String(year);
}

export function MobileHomeExperience() {
  const { personal } = portfolioData;
  const featuredProjects = featuredProjectIds
    .map((id) => portfolioData.projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const featuredExperiences = featuredExperienceIds
    .map((id) => portfolioData.experiences.find((experience) => experience.id === id))
    .filter((experience): experience is NonNullable<typeof experience> => Boolean(experience));
  const featuredAchievements = portfolioData.achievements
    .filter(
      (achievement, index, entries) =>
        entries.findIndex((entry) => entry.id === achievement.id) === index,
    )
    .slice(0, 4);
  const skillNames = [
    ...portfolioData.hardSkills.slice(0, 8).map((skill) => skill.name),
    ...portfolioData.techStack.slice(0, 12).map((technology) => technology.name),
  ];

  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-10 pt-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(var(--primary-rgb),0.16),transparent_32%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(127,127,127,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,127,127,0.08)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
              Open to AI collaborations
            </span>
          </div>

          <p className="mb-4 flex items-center gap-2 text-xs font-bold text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            {personal.location}
          </p>

          <h1 className="max-w-[21rem] text-[clamp(3rem,14vw,4.3rem)] font-black leading-[0.88] tracking-[-0.065em]">
            AI/ML Engineer
            <span className="mt-2 block text-shiny">&amp; Product Builder.</span>
          </h1>

          <p className="mt-6 max-w-[21rem] text-[15px] leading-relaxed text-muted-foreground">
            {personal.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <Link
              href="/projects"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-4 text-xs font-black uppercase tracking-[0.12em] text-background active:scale-[0.98]"
            >
              View work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resume"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.04] px-4 text-xs font-black uppercase tracking-[0.12em] active:scale-[0.98]"
            >
              Resume
              <FileText className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.65 }}
          className="relative z-10 mt-14 grid grid-cols-3 divide-x divide-foreground/10 border-y border-foreground/10 py-5 text-center"
        >
          <div>
            <strong className="block text-2xl font-black">8.8</strong>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              CGPA
            </span>
          </div>
          <div>
            <strong className="block text-2xl font-black">19</strong>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              Public repos
            </span>
          </div>
          <div>
            <strong className="block text-2xl font-black">
              {portfolioData.projects.length}+
            </strong>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              Projects
            </span>
          </div>
        </motion.div>
      </section>

      <MobileSection>
        <SectionHeading
          eyebrow="Explore"
          title="Everything important, one tap away."
          description="A simpler mobile path through the work, experience and proof behind it."
        />
        <div className="grid grid-cols-2 gap-3">
          {[
            { href: "/experience", label: "Experience", icon: Briefcase },
            { href: "/skills", label: "Skills", icon: Code2 },
            { href: "/achievements", label: "Achievements", icon: Award },
            { href: "/blog", label: "Journal", icon: BookOpen },
          ].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-h-28 flex-col justify-between rounded-2xl border border-foreground/10 bg-foreground/[0.025] p-4 active:scale-[0.98]"
            >
              <Icon className="h-5 w-5 text-primary" />
              <div className="flex items-end justify-between gap-2">
                <span className="text-sm font-black">{label}</span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </div>
      </MobileSection>

      <MobileSection>
        <SectionHeading
          eyebrow="Selected work"
          title="Systems built for real use."
          description="AI research, data pipelines and product engineering brought together in working applications."
        />
        <div className="space-y-4">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.06 }}
              className="overflow-hidden rounded-[1.6rem] border border-foreground/10 bg-foreground/[0.025]"
            >
              {project.image ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 0px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </div>
              ) : (
                <div className="relative flex aspect-[16/7] items-center justify-center overflow-hidden bg-zinc-950">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(var(--primary-rgb),0.34),transparent_35%),linear-gradient(135deg,transparent,rgba(255,255,255,0.06))]" />
                  <Sparkles className="relative h-9 w-9 text-white/70" />
                </div>
              )}

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-foreground/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                    {project.category}
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary">
                    {project.status}
                  </span>
                </div>
                <h3 className="text-xl font-black leading-tight">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg bg-foreground/[0.06] px-2.5 py-1.5 text-[10px] font-bold text-muted-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-5 flex min-h-11 items-center justify-between border-t border-foreground/10 pt-4 text-xs font-black uppercase tracking-[0.14em]"
                >
                  View case study
                  <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        <Link
          href="/projects"
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/15 text-xs font-black uppercase tracking-[0.16em]"
        >
          All projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </MobileSection>

      <MobileSection>
        <SectionHeading
          eyebrow="Professional journey"
          title="Learning by shipping."
          description="Industry experience, research delivery and technical leadership."
        />
        <div className="space-y-3">
          {featuredExperiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.06 }}
              className="rounded-2xl border border-foreground/10 bg-foreground/[0.025] p-5"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary">
                  {formatPeriod(
                    experience.startDate,
                    experience.endDate,
                    experience.isOngoing,
                  )}
                </span>
                {experience.isOngoing && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-500">
                    Current
                  </span>
                )}
              </div>
              <h3 className="text-lg font-black leading-tight">{experience.position}</h3>
              <p className="mt-1 text-sm font-bold text-muted-foreground">
                {experience.company}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground/80">
                {experience.description}
              </p>
            </motion.div>
          ))}
        </div>
        <Link
          href="/experience"
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/15 text-xs font-black uppercase tracking-[0.16em]"
        >
          Full experience
          <ArrowRight className="h-4 w-4" />
        </Link>
      </MobileSection>

      <MobileSection>
        <SectionHeading
          eyebrow="Evidence"
          title="Proof behind the work."
          description="Research, awards and certifications earned through evaluated, demonstrable systems."
        />
        <div className="space-y-3">
          {featuredAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.05 }}
              className="flex gap-4 rounded-2xl border border-foreground/10 p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-foreground/[0.06]">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] font-black uppercase tracking-[0.18em] text-primary">
                  {achievement.category}
                </span>
                <h3 className="mt-1 text-sm font-black leading-snug">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {achievement.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <Link
          href="/achievements"
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/15 text-xs font-black uppercase tracking-[0.16em]"
        >
          View all achievements
          <ArrowRight className="h-4 w-4" />
        </Link>
      </MobileSection>

      <MobileSection>
        <SectionHeading
          eyebrow="Technical toolkit"
          title="Built across models, data and interfaces."
        />
        <div className="flex flex-wrap gap-2">
          {skillNames.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-foreground/10 bg-foreground/[0.035] px-3 py-2 text-[11px] font-bold text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
        <Link
          href="/skills"
          className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/15 text-xs font-black uppercase tracking-[0.16em]"
        >
          Explore skills
          <ArrowRight className="h-4 w-4" />
        </Link>
      </MobileSection>

      <MobileSection>
        <SectionHeading
          eyebrow="Journal"
          title="Notes from building."
          description="Short engineering reflections on AI products, research and reliable systems."
        />
        <div className="space-y-4">
          {portfolioData.blogs.slice(0, 2).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.025] active:scale-[0.99]"
            >
              <div className="relative aspect-[2/1] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 0px"
                  className="object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3 text-[9px] font-black uppercase tracking-[0.16em] text-primary">
                  <span>{post.category}</span>
                  <span className="text-muted-foreground">{post.readTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-black leading-tight">{post.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </MobileSection>

      <section className="relative overflow-hidden px-5 py-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.16),transparent_55%)]" />
        <div className="relative z-10">
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-primary">
            Start a conversation
          </p>
          <h2 className="mx-auto mt-4 max-w-xs text-[2.65rem] font-black leading-[0.92] tracking-[-0.055em]">
            Let&apos;s build something useful.
          </h2>
          <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Open to AI engineering, research and product collaborations.
          </p>
          <Link
            href="/contact"
            className="mx-auto mt-8 flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-foreground px-5 text-xs font-black uppercase tracking-[0.16em] text-background"
          >
            Contact me
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://github.com/Abhishek2586"
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-3 flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full border border-foreground/15 px-5 text-xs font-black uppercase tracking-[0.16em]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
