"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const featuredProjectSlugs = ["file-ai", "pulmoscan-ai", "nexora-health", "scriptcare", "costsentinel"];

export default function ResumePage() {
    const { personal, education, experiences, achievements, projects } = portfolioData;
    const featuredProjects = projects.filter((project) => featuredProjectSlugs.includes(project.slug));

    return (
        <main className="min-h-screen bg-neutral-100 px-4 pb-16 pt-28 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50 print:bg-white print:p-0 print:text-black">
            <div className="mx-auto mb-6 flex w-full max-w-5xl items-center justify-between print:hidden">
                <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground">
                    <ArrowLeft className="h-4 w-4" /> Back home
                </Link>
                <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background transition-transform hover:scale-105">
                    <Download className="h-4 w-4" /> Print / Save PDF
                </button>
            </div>

            <article className="mx-auto w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl dark:bg-neutral-900 print:max-w-none print:rounded-none print:shadow-none">
                <header className="border-b border-neutral-200 bg-neutral-950 p-8 text-white md:p-12 print:bg-white print:text-black">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-400 print:text-neutral-600">AI/ML Engineer · Researcher · Product Builder</p>
                            <h1 className="text-4xl font-black tracking-tight md:text-6xl">{personal.name}</h1>
                            <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-300 print:text-neutral-700">{personal.bio}</p>
                        </div>
                        <div className="grid shrink-0 gap-2 text-sm text-neutral-300 print:text-neutral-700">
                            <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" /> {personal.email}</a>
                            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {personal.location}</span>
                            <a href="https://github.com/Abhishek2586" className="flex items-center gap-2 hover:text-white"><Github className="h-4 w-4" /> github.com/Abhishek2586</a>
                            <a href="https://linkedin.com/in/abhishekbhangdiya" className="flex items-center gap-2 hover:text-white"><Linkedin className="h-4 w-4" /> linkedin.com/in/abhishekbhangdiya</a>
                        </div>
                    </div>
                </header>

                <div className="grid gap-10 p-8 md:grid-cols-[1.6fr_1fr] md:p-12 print:grid-cols-[1.6fr_1fr]">
                    <div className="space-y-10">
                        <section>
                            <SectionTitle>Experience & leadership</SectionTitle>
                            <div className="space-y-7">
                                {experiences.map((experience) => (
                                    <div key={experience.id} className="break-inside-avoid">
                                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                                            <div>
                                                <h3 className="font-black">{experience.position}</h3>
                                                <p className="text-sm font-bold text-blue-600 dark:text-blue-400 print:text-neutral-700">{experience.company}</p>
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                                                {new Date(experience.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} — {experience.isOngoing ? "Present" : new Date(experience.endDate!).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 print:text-neutral-700">{experience.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <SectionTitle>Selected projects</SectionTitle>
                            <div className="grid gap-5 sm:grid-cols-2">
                                {featuredProjects.map((project) => (
                                    <div key={project.id} className="break-inside-avoid rounded-2xl border border-neutral-200 p-5 dark:border-neutral-700 print:p-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <h3 className="font-black">{project.title}</h3>
                                            {project.repoUrl && <a href={project.repoUrl} aria-label={`${project.title} repository`}><ExternalLink className="h-4 w-4 text-neutral-400" /></a>}
                                        </div>
                                        <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 print:text-neutral-700">{project.description}</p>
                                        <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-neutral-700">{project.techStack.slice(0, 4).join(" · ")}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <aside className="space-y-9">
                        <section>
                            <SectionTitle>Education</SectionTitle>
                            {education.map((item) => (
                                <div key={item.id}>
                                    <h3 className="font-black">{item.institution}</h3>
                                    <p className="mt-1 text-sm font-semibold">{item.degree}</p>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-300 print:text-neutral-700">{item.major}</p>
                                    <p className="mt-2 text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400 print:text-neutral-700">CGPA {item.gpa} · 2024–2028</p>
                                </div>
                            ))}
                        </section>

                        <section>
                            <SectionTitle>Core skills</SectionTitle>
                            <div className="space-y-4 text-xs leading-relaxed">
                                {[
                                    ["Languages", "Python, SQL, JavaScript, TypeScript, Java, C, C++, HTML5, CSS3"],
                                    ["Backend & Data", "REST APIs, FastAPI, Flask, Node.js, Express.js, ETL pipelines, Pandas, NumPy, RAG, embeddings, LLM APIs"],
                                    ["Web & Full-Stack", "React 18, Next.js, Firebase, Tailwind CSS, Bootstrap, PWA, MySQL, MongoDB"],
                                    ["Cloud, ML & Tools", "Google Cloud, Vertex AI, Gemini API, Docker, Git, GitHub, PyTorch, TensorFlow, Hugging Face, LangChain, OpenCV, YOLOv8, NLP, Computer Vision"],
                                ].map(([group, skills]) => (
                                    <div key={group}>
                                        <h3 className="mb-1 font-black text-neutral-900 dark:text-neutral-100 print:text-black">{group}</h3>
                                        <p className="text-neutral-600 dark:text-neutral-300 print:text-neutral-700">{skills}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <SectionTitle>Research & recognition</SectionTitle>
                            <div className="space-y-4">
                                {achievements.slice(0, 8).map((achievement) => (
                                    <div key={achievement.id} className="break-inside-avoid">
                                        <h3 className="text-sm font-black leading-snug">{achievement.title}</h3>
                                        <p className="mt-1 text-xs text-neutral-500">{achievement.issuer} · {new Date(achievement.date).getFullYear()}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </aside>
                </div>
            </article>
        </main>
    );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return <h2 className="mb-5 border-b border-neutral-200 pb-2 text-xs font-black uppercase tracking-[0.2em] text-neutral-500 dark:border-neutral-700">{children}</h2>;
}
