"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Sparkles, Star, Check, Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, ExternalLink, Code, Layout, Activity, Terminal, FileCode, GitBranch } from 'lucide-react';
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "@/lib/data";

// ─── Inline data ────────────────────────────────────────────────────────────

const featuredProjects = [
  {
    id: "1",
    title: "Luminary Design System",
    description:
      "A comprehensive component library powering five SaaS products. Built with React, TypeScript, and Storybook. Reduced design-to-code time by 60%.",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    image: "https://cdn.prod.website-files.com/5e60642a30fed6e8bad55789/5f374060a5fdcb0681140afc_LDC_meta-image-2.png",
    href: "/projects",
    featured: true,
    stat: "60% faster",
  },
  {
    id: "2",
    title: "Orbit Analytics Platform",
    description:
      "Real-time data visualization dashboard for a Series B startup. Handles 2M+ events per day with sub-second query response times.",
    tags: ["Next.js", "D3.js", "PostgreSQL", "Redis"],
    image: "https://media.licdn.com/dms/image/v2/C4D0BAQGpxO-qmVX71w/company-logo_200_200/company-logo_200_200/0/1631343009150?e=2147483647&v=beta&t=83RkzALMJjbqpSvBJ8YVr9M9rqEaXa2HUVTnwDjd9xI",
    href: "/projects",
    featured: true,
    stat: "2M+ events/day",
  },
  {
    id: "3",
    title: "Pulse Mobile App",
    description:
      "Cross-platform fitness tracking app with AI-powered coaching. Reached 50k downloads in the first three months post-launch.",
    tags: ["React Native", "Expo", "OpenAI", "Supabase"],
    image: "https://play-lh.googleusercontent.com/3gvSC902Etqh70J9zBlwpPYNu9C79LAu_Y1ebPuCQ2wVw-qdxg_uelAZo0GzMJAVgh2PIKnRo9Iymm8NOlXZmjE",
    href: "/projects",
    featured: false,
    stat: "50k downloads",
  },
];

const services = [
  {
    icon: <Layout size={20} />,
    title: "UI Engineering",
    description:
      "Pixel-perfect interfaces built with React and Next.js. Every interaction is considered, every animation purposeful.",
  },
  {
    icon: <Terminal size={20} />,
    title: "Full-Stack Development",
    description:
      "End-to-end product development from database schema to deployed API. Scalable, maintainable, and well-documented.",
  },
  {
    icon: <FileCode size={20} />,
    title: "Design Systems",
    description:
      "Reusable component libraries that bridge design and engineering. Consistent, accessible, and built to scale.",
  },
  {
    icon: <Activity size={20} />,
    title: "Performance Optimization",
    description:
      "Auditing and refactoring existing codebases for speed. Core Web Vitals improvements that move the needle on conversion.",
  },
  {
    icon: <GitBranch size={20} />,
    title: "Technical Consulting",
    description:
      "Architecture reviews, tech-stack decisions, and engineering process improvements for growing product teams.",
  },
  {
    icon: <Code size={20} />,
    title: "Open Source",
    description:
      "Active contributor to the open-source ecosystem. Maintainer of tools used by thousands of developers worldwide.",
  },
];

const testimonials = [
  {
    id: "t1",
    quote:
      "Alex delivered a design system that our entire engineering team adopted in weeks. The quality and attention to detail were exceptional.",
    author: "Sarah Chen",
    role: "CTO, Luminary",
    avatar: "https://cdn.tatlerasia.com/tatlerasia/i/2023/10/18163147-untitled-design-4_cover_1600x938.jpg",
  },
  {
    id: "t2",
    quote:
      "Working with Alex transformed how we think about frontend architecture. The codebase is cleaner, faster, and a joy to work in.",
    author: "Marcus Webb",
    role: "VP Engineering, Orbit",
    avatar: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2018/09/1024/512/031614-42-NFL-Bears-JMarcus-Webb-OB-555229a2ff24f410VgnVCM100000d7c1a8c0____.jpg?ve=1&tl=1",
  },
  {
    id: "t3",
    quote:
      "From concept to launch in eight weeks. Alex brought both technical depth and design sensibility that made the product shine.",
    author: "Priya Nair",
    role: "Founder, Pulse",
    avatar: "https://images.ctfassets.net/vztl6s0hp3ro/26BxtJGxXUMSWAQfPZfbVC/3838688bab3369fc3e6ee9bf9629a427/The-entry-level-listing-asking-for_-3-plus-years-of-experience.jpg",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "Figma",
  "Tailwind CSS",
  "Framer Motion",
  "AWS",
  "Docker",
  "Prisma",
];

const stats = [
  { value: "8+", label: "Years of experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "15+", label: "Happy clients" },
  { value: "99%", label: "Client satisfaction" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const t = useTranslations();

  const motionProps = (variants: object) =>
    shouldReduceMotion
      ? {}
      : { variants, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16"
      >
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-500/6 rounded-full blur-[80px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-medium tracking-wide" style={{ color: "#ef4444" }} >
                  <Sparkles size={12} />
                  {t("hero.badge")}
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.05]"
              >
                {t("hero.headline1")}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-300">
                  {t("hero.headline2")}
                </span>
                <br />
                {t("hero.headline3")}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-white/50 leading-relaxed max-w-md text-pretty"
              >
                {t("hero.description")}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:shadow-[0_0_36px_rgba(99,102,241,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {t("hero.cta_primary")}
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-white/20 bg-white/4 hover:bg-white/8 text-white/80 hover:text-white text-sm font-semibold rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {t("hero.cta_secondary")}
                </Link>
              </motion.div>

              {/* Skill pills */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-2">
                {skills.slice(0, 6).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium text-white/40 border border-white/8 rounded-full bg-white/3"
                  >
                    {skill}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: profile card */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow ring */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-transparent blur-2xl" />
                <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-3xl overflow-hidden border border-white/8 shadow-[0_8px_48px_rgba(0,0,0,0.6)]">
                  <img
                    src="https://images.stockcake.com/public/0/4/a/04a98361-2e69-4ad4-a25b-b20fa854878f_large/developer-deep-focus-stockcake.jpg"
                    alt={`${APP_NAME} — ${APP_TAGLINE}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
                  {/* Name badge */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-bold text-white text-lg leading-tight">
                      {APP_NAME}
                    </p>
                    <p className="text-indigo-400 text-sm font-medium">
                      {APP_TAGLINE}
                    </p>
                  </div>
                </div>

                {/* Floating stat card */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute -bottom-6 -left-8 bg-[#111]/90 backdrop-blur-xl border border-white/8 rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <Star size={14} className="text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-bold">40+ Projects</p>
                      <p className="text-white/40 text-xs">Shipped worldwide</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating availability badge */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0, duration: 0.5 }}
                  className="absolute -top-4 -right-4 bg-[#111]/90 backdrop-blur-xl border border-white/8 rounded-full px-4 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                    <span className="text-white/70 text-xs font-medium">
                      {t("hero.available")}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="bg-[#0a0a0a] px-6 py-6 text-center hover:bg-white/3 transition-colors duration-200"
              >
                <p className="text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-white/40 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Projects ─────────────────────────────────────────────── */}
      <section id="projects" className="relative py-24 md:py-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-indigo-600/6 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            {...motionProps(staggerContainer)}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
          >
            <motion.div variants={fadeInUp} className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                {t("projects.label")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
                {t("projects.heading")}
              </h2>
            </motion.div>
            <motion.div variants={fadeIn}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                {t("projects.view_all")}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Bento grid */}
          <motion.div
            {...motionProps(staggerContainer)}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Large featured card */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="md:row-span-2 group relative rounded-2xl overflow-hidden border border-white/8 bg-[#111] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.4)] hover:border-indigo-500/30 hover:shadow-[0_8px_40px_rgba(99,102,241,0.15)] transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={featuredProjects[0]?.image ?? ""}
                  alt={featuredProjects[0]?.title ?? ""}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/40 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold rounded-full backdrop-blur-sm">
                  {featuredProjects[0]?.stat ?? ""}
                </span>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-white">
                  {featuredProjects[0]?.title ?? ""}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {featuredProjects[0]?.description ?? ""}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(featuredProjects[0]?.tags ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium text-white/40 border border-white/8 rounded-lg bg-white/3"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={featuredProjects[0]?.href ?? "/projects"}
                  className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors duration-200"
                >
                  {t("projects.view_case_study")}
                  <ExternalLink size={13} />
                </Link>
              </div>
            </motion.div>

            {/* Smaller cards */}
            {featuredProjects.slice(1).map((project) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden border border-white/8 bg-[#111] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.4)] hover:border-indigo-500/30 hover:shadow-[0_8px_40px_rgba(99,102,241,0.15)] transition-all duration-300 flex flex-col md:flex-row"
              >
                <div className="relative w-full md:w-40 h-40 md:h-auto flex-shrink-0 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111]/60 md:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111]/60 to-transparent md:hidden" />
                </div>
                <div className="p-5 space-y-3 flex flex-col justify-center">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">
                      {project.title}
                    </h3>
                    <span className="text-xs text-indigo-400 font-semibold">
                      {project.stat}
                    </span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-medium text-white/40 border border-white/8 rounded-md bg-white/3"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section
        id="services"
        className="relative py-24 md:py-32 bg-[#0d0d0d] border-y border-white/5"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            {...motionProps(staggerContainer)}
            className="text-center mb-16 space-y-4"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-400"
            >
              {t("services.label")}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
            >
              {t("services.heading")}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed text-pretty"
            >
              {t("services.subheading")}
            </motion.p>
          </motion.div>

          <motion.div
            {...motionProps(staggerContainer)}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className={`group relative p-6 rounded-2xl border border-white/8 bg-[#111] hover:border-indigo-500/30 hover:bg-[#131320] transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] ${
                  i === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500/20 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section id="testimonials" className="relative py-24 md:py-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-indigo-600/6 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            {...motionProps(staggerContainer)}
            className="flex flex-col md:flex-row md:items-end gap-6 mb-16"
          >
            <motion.div variants={fadeInUp} className="space-y-3 flex-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                {t("testimonials.label")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
                {t("testimonials.heading")}
              </h2>
            </motion.div>
            <motion.p
              variants={fadeIn}
              className="text-white/50 text-base max-w-sm leading-relaxed text-pretty"
            >
              {t("testimonials.subheading")}
            </motion.p>
          </motion.div>

          <motion.div
            {...motionProps(staggerContainer)}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t_item, i) => (
              <motion.div
                key={t_item.id}
                variants={scaleIn}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`relative p-6 rounded-2xl border border-white/8 bg-[#111] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-indigo-500/20 transition-all duration-300 ${
                  i === 1 ? "md:-mt-4 md:mb-4" : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      size={12}
                      className="text-indigo-400 fill-indigo-400"
                    />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t_item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 bg-indigo-500/20 flex-shrink-0">
                    <img
                      src={t_item.avatar}
                      alt={t_item.author}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      {t_item.author}
                    </p>
                    <p className="text-white/40 text-xs">{t_item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── About / Skills strip ─────────────────────────────────────────── */}
      <section
        id="about"
        className="relative py-24 md:py-32 bg-[#0d0d0d] border-y border-white/5"
      >
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              {...motionProps(slideInLeft)}
              className="space-y-6"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                {t("about.label")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
                {t("about.heading")}
              </h2>
              <p className="text-white/50 leading-relaxed text-pretty">
                {t("about.body1")}
              </p>
              <p className="text-white/50 leading-relaxed text-pretty">
                {t("about.body2")}
              </p>
              <ul className="space-y-3">
                {[
                  t("about.check1"),
                  t("about.check2"),
                  t("about.check3"),
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} className="text-indigo-400" />
                    </span>
                    <span className="text-white/60 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
              >
                {t("about.cta")}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </motion.div>

            {/* Right: skills grid */}
            <motion.div
              {...motionProps(staggerContainer)}
              className="space-y-6"
            >
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold uppercase tracking-widest text-white/30"
              >
                {t("about.skills_label")}
              </motion.p>
              <motion.div
                variants={staggerContainer}
                className="flex flex-wrap gap-3"
              >
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={scaleIn}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 text-sm font-medium text-white/60 border border-white/8 rounded-xl bg-white/3 hover:border-indigo-500/30 hover:text-white/80 hover:bg-indigo-500/8 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>

              {/* Experience card */}
              <motion.div
                variants={fadeInUp}
                className="mt-6 p-6 rounded-2xl border border-white/8 bg-[#111] space-y-4"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30">
                  {t("about.experience_label")}
                </p>
                {[
                  {
                    role: "Senior Frontend Engineer",
                    company: "Vercel",
                    period: "2022 — Present",
                  },
                  {
                    role: "UI Engineer",
                    company: "Linear",
                    period: "2020 — 2022",
                  },
                  {
                    role: "Frontend Developer",
                    company: "Stripe",
                    period: "2017 — 2020",
                  },
                ].map((exp) => (
                  <div
                    key={exp.company}
                    className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                  >
                    <div>
                      <p className="text-white text-sm font-semibold">
                        {exp.role}
                      </p>
                      <p className="text-indigo-400 text-xs font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-white/30 text-xs">{exp.period}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="relative py-24 md:py-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            {...motionProps(staggerContainer)}
            className="relative rounded-3xl border border-white/8 bg-[#111] overflow-hidden p-10 md:p-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(0,0,0,0.5)]"
          >
            {/* Inner glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

            <motion.span
              variants={fadeInUp}
              className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-4"
            >
              {t("cta.label")}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-4"
            >
              {t("cta.heading")}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg max-w-lg mx-auto leading-relaxed text-pretty mb-10"
            >
              {t("cta.subheading")}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-[0_0_32px_rgba(99,102,241,0.4)] hover:shadow-[0_0_48px_rgba(99,102,241,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Mail size={16} />
                {t("cta.button_primary")}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/4 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 hover:bg-white/8 transition-all duration-200"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/4 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 hover:bg-white/8 transition-all duration-200"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/4 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 hover:bg-white/8 transition-all duration-200"
                >
                  <Twitter size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}