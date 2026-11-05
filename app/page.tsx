"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import { portfolioData } from '@/app/data/portfolio';
import GrowthTree from '@/components/GrowthTree';
import ProjectGrid from '@/components/ProjectGrid';
import ContactForm from '@/components/ContactForm';
import Interests from '@/components/Interests';

export default function Home() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Product Manager",
    "Product Marketing Manager"
  ];
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 2000;

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[currentRoleIndex];

      if (isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [currentRoleIndex, displayedText, isDeleting, roles]);

  const { contact } = portfolioData;

  return (
    <main className="bg-bg min-h-screen">
      <Header />

      {/* HERO SECTION */}
      <section id="home" className="relative flex items-center justify-center min-h-screen overflow-hidden">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center px-6 md:px-12 py-24 lg:py-12">
          {/* Text Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 order-last lg:order-first"
          >
            <div className="space-y-3">
              <p className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-highlight">
                Portfolio
              </p>
              <h1 className="text-[3.25rem] md:text-[4.5rem] lg:text-[5.5rem] font-bold text-text leading-[0.95] tracking-tight">
                Sahil Adhav<span className="text-highlight">.</span>
              </h1>
              <div className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.75rem] text-text/80 font-medium pt-1">
                Aspiring <span className="font-bold text-text">{displayedText}</span>
                <span className="w-1 h-6 bg-highlight inline-block ml-1 animate-pulse align-middle" />
              </div>
            </div>

            <p className="text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] text-text/70 max-w-2xl leading-relaxed">
              Bridging product and operations to turn complex problems into shipped, measurable solutions.<br />
              Targeting <span className="font-bold text-text">Full-Time Roles | May 2027 Graduate</span>.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 w-full">
              <a
                href="#projects"
                className="px-8 py-3.5 bg-highlight text-on-highlight font-bold rounded-lg hover:bg-highlight-hover transition-all shadow-lg shadow-highlight/20 text-[14px]"
              >
                View My Work
              </a>
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-text/5 text-text font-bold rounded-lg border border-text/10 hover:bg-text/10 transition-all text-[14px]"
              >
                View Resume
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 border-2 border-accent text-accent font-bold rounded-lg hover:bg-accent/10 transition-all text-[14px]"
              >
                Let&apos;s Connect
              </a>
            </div>
          </motion.div>

          {/* Portrait Column — editorial, contained, generous whitespace */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Soft offset panel adds depth without a hard frame */}
              <div className="absolute -inset-3 md:-inset-4 rounded-[2.4rem] bg-sage/15 translate-x-3 translate-y-3 -z-10" />
              <div className="relative w-60 md:w-72 lg:w-80 aspect-[4/5] rounded-[2rem] overflow-hidden border border-text/10 shadow-xl group">
                <Image
                  src={portfolioData.profileImage}
                  alt="Sahil Adhav"
                  fill
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION — feature block */}
      <section id="about" className="section-container bg-feature text-feature-text min-h-screen">
        <div className="max-w-7xl mx-auto w-full px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-16"
          >
            <h2 className="text-display mb-6 after:block after:w-10 after:h-[3px] after:mt-3 after:rounded-full after:bg-highlight">MY JOURNEY</h2>
            <p className="text-lg md:text-xl font-light leading-relaxed max-w-3xl opacity-80">
              {portfolioData.about.bio}
            </p>
          </motion.div>

          <GrowthTree />
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <div id="projects" className="bg-bg">
        <div className="max-w-7xl mx-auto w-full px-6 pt-24 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-display text-text after:block after:w-10 after:h-[3px] after:mt-3 after:mb-3 after:rounded-full after:bg-highlight"
          >
            FEATURED PROJECTS
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-text/60 text-sm md:text-base mt-2"
          >
            Product Development, Operations Excellence and Data Analysis
          </motion.p>
        </div>

        <ProjectGrid />
      </div>

      {/* SKILLS SECTION */}
      <section id="skills" className="section-container bg-bg-alt min-h-screen">
        <div className="max-w-7xl mx-auto w-full px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-display text-text mb-4 after:block after:w-10 after:h-[3px] after:mt-3 after:rounded-full after:bg-highlight">TECHNICAL TOOLKIT</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioData.skills.map((section, idx) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-surface/50 border border-border/10 rounded-2xl hover:border-accent/30 transition-colors group"
              >
                <h3 className="text-xl font-bold text-text mb-6 uppercase tracking-widest">
                  {section.category}
                </h3>
                {(() => {
                  const hasIcon = (s: (typeof section.items)[number]) =>
                    typeof s !== 'string' && 'icon' in s && !!s.icon;
                  const iconItems = section.items.filter(hasIcon);
                  const textItems = section.items.filter((s) => !hasIcon(s));
                  // Mixed groups (e.g. Product & AI): logos sit together in one top row,
                  // concept skills flow in the grid beneath.
                  const isMixed = iconItems.length > 0 && textItems.length > 0;
                  const groups = isMixed
                    ? [
                        { key: 'logos', items: iconItems, className: 'flex flex-wrap gap-y-3 gap-x-6 mb-5 pb-5 border-b border-border/10' },
                        { key: 'text', items: textItems, className: 'grid grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6' },
                      ]
                    : [{ key: 'all', items: section.items, className: 'grid grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6' }];

                  return groups.map((group) => (
                <div key={group.key} className={group.className}>
                  {group.items.map((skill) => {
                    const skillName = typeof skill === 'string' ? skill : skill.name;
                    const skillIcon = typeof skill !== 'string' && 'icon' in skill ? skill.icon : null;
                    // Black single-colour logos (e.g. Cursor, Codex) get inverted on the dark theme
                    const isMono = typeof skill !== 'string' && 'mono' in skill && skill.mono;

                    return (
                      <div
                        key={skillName}
                        className="flex items-center gap-3 py-1 group/skill transition-all duration-300 hover:translate-x-1 cursor-default"
                      >
                        {skillIcon && (
                          <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                            <img
                              src={skillIcon.startsWith('/') ? skillIcon : `https://cdn.simpleicons.org/${skillIcon}`}
                              alt=""
                              className={`w-full h-full object-contain opacity-90 group-hover/skill:opacity-100 transition-opacity ${isMono ? 'dark:invert' : ''}`}
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.parentElement!.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        <span className="text-xs md:text-sm font-medium text-text/80 group-hover/skill:text-text leading-tight">
                          {skillName}
                        </span>
                      </div>
                    );
                  })}
                </div>
                  ));
                })()}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERESTS SECTION */}
      <section id="interests" className="section-container min-h-screen">
        <div className="max-w-7xl mx-auto w-full px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-display text-text mb-4 after:block after:w-10 after:h-[3px] after:mt-3 after:rounded-full after:bg-highlight">BEYOND THE WORKSPACE</h2>
          </motion.div>

          <Interests />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section-container bg-bg-alt min-h-screen">
        <div className="max-w-7xl mx-auto w-full px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-display text-text mb-8"
              >
                LET&apos;S CONNECT
              </motion.h2>
              <p className="text-lg text-text/70 mb-12 max-w-md">
                Interested in collaboration or have a question? Leave a message below or reach out via social channels.
              </p>

              <div className="space-y-6">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-4 text-text hover:translate-x-2 transition-transform group">
                  <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center shadow-lg group-hover:bg-accent group-hover:text-on-accent transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs uppercase font-black tracking-widest opacity-40">Email</p>
                    <p className="font-bold">{contact.email}</p>
                  </div>
                </a>

                <div className="flex gap-4 pt-6">
                  {contact.socialLinks.map((link) => (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-surface rounded-full flex items-center justify-center shadow-lg text-text hover:bg-accent hover:text-on-accent transition-all hover:-translate-y-1"
                      aria-label={link.platform}
                    >
                      {link.platform === 'LinkedIn' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>}
                      {link.platform === 'GitHub' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>}
                      {link.platform === 'X' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" /></svg>}
                      {link.platform === 'Resume' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-full"
            >
              <div className="bg-surface p-10 rounded-3xl shadow-2xl border border-border/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-16 -mt-16" />
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-feature text-feature-text/40 text-center border-t border-feature-text/10">
        <p className="text-xs uppercase tracking-widest font-bold">
          &copy; {new Date().getFullYear()} Sahil Adhav &bull; Built with Next.js &amp; Framer Motion
        </p>
      </footer>
    </main>
  );
}
