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
      "Working with Alex was a game-changer. The Orbit dashboard transformed how our team interprets data — beautiful and blazing fast.",
    author: "Marcus Webb",
    role: "Head of Product, Orbit",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "t3",
    quote:
      "Pulse wouldn't have launched on time without Alex. The code quality and communication throughout the project were top-notch.",
    author: "Priya Nair",
    role: "Founder, Pulse",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
  },
];

const stats = [
  { value: "25+", label: "Projects Completed" },
  { value: "5+", label: "Years Experience" },
  { value: "100+", label: "Happy Clients" },
  { value: "99%", label: "Client Satisfaction" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const shouldReduceMotion = useReducedMotion();

  const motionProps = (variants: object) =>
    shouldReduceMotion ? {} : { variants };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px]" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8">
            <Sparkles size={14} />
            <span>Available for new projects</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          >
            <span className="text-white">Hi, I&apos;m </span>
            <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              {APP_NAME}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto mb-10"
          >
            {APP_DESCRIPTION}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all duration-200 shadow-[0_0_24px_rgba(99,102,241,0.3)] hover:shadow-[0_0_32px_rgba(99,102,241,0.5)]"
            >
              View my work
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/10 hover:border-white/20 text-white/70 hover:text-white font-medium rounded-xl transition-all duration-200 hover:bg-white/5"
            >
              <Mail size={16} />
              Get in touch
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-6 mt-14 pt-10 border-t border-white/5"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-space-grotesk text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </section>

      {/* ── Featured Projects ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {/* Section header */}
            <motion.div variants={fadeInUp} className="mb-16">
              <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">
                Featured Work
              </p>
              <div className="flex items-end justify-between">
                <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white">
                  Selected Projects
                </h2>
                <Link
                  href="/projects"
                  className="hidden md:inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors duration-200"
                >
                  View all <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>

            {/* Projects grid */}
            <div className="space-y-6">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  className="group relative grid md:grid-cols-[1fr_auto] gap-6 p-6 md:p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300"
                >
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                          {project.stat}
                        </span>
                        {project.featured && (
                          <span className="text-xs font-medium text-white/30">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold text-white mb-3 group-hover:text-indigo-300 transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-white/50 leading-relaxed max-w-xl">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project image */}
                  <div className="md:w-48 lg:w-64 h-36 md:h-auto rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>

                  <Link
                    href={project.href}
                    className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    aria-label={`View ${project.title}`}
                  />
                </motion.div>
              ))}
            </div>

            {/* Mobile view all */}
            <motion.div variants={fadeInUp} className="mt-8 md:hidden text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
              >
                View all projects <ArrowRight size={14} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeInUp} className="mb-16 text-center">
              <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">
                What I Do
              </p>
              <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white">
                Services
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-indigo-500/20 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500/20 transition-colors duration-200">
                    {service.icon}
                  </div>
                  <h3 className="font-space-grotesk font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeInUp} className="mb-16 text-center">
              <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">
                Social Proof
              </p>
              <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white">
                What Clients Say
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  variants={scaleIn}
                  className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] flex flex-col"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="fill-indigo-400 text-indigo-400" />
                    ))}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-9 h-9 rounded-full object-cover bg-white/10"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <div>
                      <div className="text-sm font-medium text-white">
                        {testimonial.author}
                      </div>
                      <div className="text-xs text-white/40">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div
              variants={scaleIn}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8"
            >
              <Sparkles size={14} />
              Let&apos;s work together
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-space-grotesk text-4xl md:text-6xl font-bold text-white mb-6"
            >
              Ready to build something{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                great?
              </span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-white/50 mb-10 leading-relaxed"
            >
              I&apos;m currently available for freelance projects and full-time opportunities.
              Let&apos;s create something you&apos;re proud of.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all duration-200 shadow-[0_0_24px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)]"
              >
                Start a conversation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 hover:border-white/20 text-white/70 hover:text-white font-medium rounded-xl transition-all duration-200 hover:bg-white/5"
              >
                See my work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
