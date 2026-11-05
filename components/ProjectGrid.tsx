"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/app/data/portfolio';

function ProjectSlideshow({ images, title }: { images: string[], title: string }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <div className="group">
            {/* Matted frame — the screenshot sits on a surface with generous
                padding so the letterboxing reads as intentional matting, not
                a bolted-on box. */}
            <div className="relative aspect-square rounded-2xl bg-surface border border-border/10 shadow-xl shadow-text/5 p-3 md:p-5 overflow-hidden">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.99 }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={images[currentIndex]}
                                alt={`${title}, view ${currentIndex + 1}`}
                                fill
                                className="object-contain"
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Progress ticks */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {images.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Show image ${idx + 1}`}
                            className={`h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-highlight' : 'w-2 bg-text/20 hover:bg-text/40'}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

// Helper to convert paragraph text to bullets based on common delimiters
const bulletize = (text: string) => {
    return text.split(/[.;] /).filter(s => s.trim().length > 0).map(s => s.trim().replace(/\.$/, ''));
};

// Copy authored as an explicit list is used verbatim; prose still gets split.
const toBullets = (value: string | string[]) =>
    Array.isArray(value) ? value : bulletize(value);

export default function ProjectGrid() {
    const { projects } = portfolioData;
    const [activeIdx, setActiveIdx] = useState(0);

    const project = projects[activeIdx];
    const challengeBullets = toBullets(project.challenge);
    const solutionBullets = toBullets(project.solution);
    const impactBullets = toBullets(project.impact);

    return (
        <div className="max-w-7xl mx-auto w-full px-6 pb-24">

            {/* ---------------------------------------------------------- */}
            {/*  Master: all projects at a glance. Thumbnail + title only —  */}
            {/*  enough to choose from, not enough to compete with the      */}
            {/*  detail pane below.                                          */}
            {/* ---------------------------------------------------------- */}
            <div role="tablist" aria-label="Projects" className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-20">
                {projects.map((p, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                        <motion.button
                            key={p.id}
                            role="tab"
                            aria-selected={isActive}
                            aria-controls="project-detail"
                            onClick={() => setActiveIdx(idx)}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.08 }}
                            className={`group text-left rounded-2xl p-3 border transition-all duration-300 ${isActive
                                ? 'bg-surface border-accent/40 shadow-lg shadow-text/5'
                                : 'border-border/10 hover:border-border/30 hover:bg-surface/40'
                                }`}
                        >
                            <div className="relative aspect-video rounded-lg overflow-hidden bg-bg-alt mb-3">
                                <Image
                                    src={p.images[0]}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1024px) 45vw, 22vw"
                                    className="object-cover object-top"
                                />
                                {/* Dim the ones you're not looking at */}
                                <div
                                    className={`absolute inset-0 transition-colors duration-300 ${isActive ? 'bg-transparent' : 'bg-bg/50 group-hover:bg-bg/20'}`}
                                />
                            </div>

                            <p className="text-[9px] font-black uppercase tracking-widest text-text/40 mb-1">
                                {p.category}
                            </p>
                            <h3 className={`text-[13px] font-black uppercase tracking-tight leading-snug transition-colors ${isActive ? 'text-text' : 'text-text/60 group-hover:text-text/80'}`}>
                                {p.title}
                            </h3>

                            {/* Active marker */}
                            <div className={`mt-3 h-0.5 rounded-full transition-all duration-300 ${isActive ? 'w-10 bg-highlight' : 'w-0 bg-transparent'}`} />
                        </motion.button>
                    );
                })}
            </div>

            {/* ---------------------------------------------------------- */}
            {/*  Detail: the full case study for the selected project.      */}
            {/* ---------------------------------------------------------- */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={project.id}
                    id="project-detail"
                    role="tabpanel"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                >
                    {/* Title and links share the top line, so the demo is
                        reachable without reading the whole case study first. */}
                    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pb-8 mb-10 border-b border-border/10">
                        <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-text/60 bg-text/5 px-3 py-1 rounded-full border border-border/10">
                                {project.category}
                            </span>
                            <h3 className="text-3xl md:text-4xl font-black text-text uppercase tracking-tight mt-4">
                                {project.title}
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-3 shrink-0">
                            {project.demoUrl && (
                                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="bg-accent text-on-accent px-6 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-accent-hover transition-all shadow-lg shadow-accent/20">
                                    Live Demo
                                </a>
                            )}
                            {project.githubUrl && (
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="border-2 border-accent text-accent px-6 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-accent hover:text-on-accent transition-all">
                                    GitHub
                                </a>
                            )}
                            {project.projectUrl && project.projectUrl !== "#" && (
                                <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="border-2 border-accent text-accent px-6 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-accent hover:text-on-accent transition-all">
                                    Case Study
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                        {/* Visual Side */}
                        <div className="lg:col-span-6">
                            <ProjectSlideshow images={project.images} title={project.title} />
                        </div>

                        {/* Content Side */}
                        <div className="lg:col-span-6 space-y-8">
                            <div>
                                <h4 className="text-[10px] font-black text-text uppercase tracking-widest mb-3 opacity-40">The Challenge</h4>
                                <ul className="space-y-2">
                                    {challengeBullets.map((bullet, i) => (
                                        <li key={i} className="flex gap-3 text-[14px] text-text/70 leading-relaxed italic">
                                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-text/20 shrink-0" />
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-black text-text uppercase tracking-widest mb-3 opacity-40">The Solution</h4>
                                <ul className="space-y-2">
                                    {solutionBullets.map((bullet, i) => (
                                        <li key={i} className="flex gap-3 text-[14px] text-text/90 font-medium leading-relaxed">
                                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-black text-text uppercase tracking-widest mb-3 opacity-40">The Impact</h4>
                                <ul className="space-y-2">
                                    {impactBullets.map((bullet, i) => (
                                        <li key={i} className="flex gap-3 text-[14px] text-text/80 font-bold leading-relaxed">
                                            <div className="mt-1 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                                <svg className="w-3 h-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                            </div>
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2">
                                {project.techStack.map(tech => (
                                    <span key={tech} className="text-[9px] font-black uppercase tracking-wider bg-text/5 text-text/60 px-2 py-1 rounded">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
