"use client";

import { motion, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Download,
  GitBranch,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";

const personal = {
  shortName: "Tanay Kumar",
  fullName: "Kotipalli Lakshmi Tanay Tridhamn Kumar",
  email: "k.tanaykumar06@gmail.com",
  phone: "9391279207",
  location: "Yanam, India",
  github: "https://github.com/TanayKumarKotipalli",
  linkedin:
    "https://www.linkedin.com/in/kotipalli-lakshmi-tanay-tridhamn-kumar-47958632b/",
};

const skills: Array<[string, string[], LucideIcon]> = [
  ["Programming", ["Python", "Java", "C++"], Code2],
  [
    "Web Development",
    ["HTML", "CSS", "React", "Node.js", "Express.js"],
    Layers3,
  ],
  ["Databases", ["MongoDB", "MySQL"], BriefcaseBusiness],
  ["Tools", ["Git", "GitHub"], GitBranch],
  [
    "AI & Product Development",
    [
      "Prompt Engineering",
      "AI Integration",
      "AI-assisted Product Development",
      "Product Ideation",
    ],
    BrainCircuit,
  ],
];

const education = [
  {
    institution: "Aditya University",
    degree: "B.Tech — Computer Science Engineering",
    period: "2024 – 2028",
    highlights: ["9.02 CGPA", "Merit Scholarship Recipient"],
    icon: GraduationCap,
  },
  {
    institution: "Regency Junior College",
    degree: "Intermediate (MPC)",
    period: "2022 – 2024",
    highlights: ["96.1%", "JEE Mains — 82 Percentile"],
    icon: BadgeCheck,
  },
  {
    institution: "Sri Chaitanya Techno School",
    degree: "Secondary School Certificate (SSC)",
    period: "Until 2022",
    highlights: ["92%"],
    icon: BadgeCheck,
  },
];

const projects = [
  {
    title: "Equa",
    status: "In Development",
    role: "Product Builder & Lead Developer",
    description:
      "AI-powered shared finance platform for group expense management, debt tracking, and settlements. Designing AI-assisted workflows with a roadmap covering OCR bill scanning, UPI integration, and natural language expense entry.",
    stack: ["React", "Node.js", "MongoDB", "Express.js"],
    link: "/#projects",
  },
  {
    title: "Smart Placement Management System (SPMS)",
    status: "Functional MVP",
    role: "Full-stack Developer",
    description:
      "Multi-portal placement management system for institutions. Includes student, recruiter, and admin portals with application tracking, eligibility management, and role-based access control across the full placement lifecycle.",
    stack: ["React", "Node.js", "MongoDB", "Express.js"],
    link: "/#projects",
  },
];

const certifications = [
  { name: "ReactJS", issuer: "HackerRank" },
  { name: "NodeJS", issuer: "HackerRank" },
  { name: "Database Foundations", issuer: "Oracle" },
  { name: "Problem Solving (Intermediate)", issuer: "HackerRank" },
  { name: "Smart India Hackathon", issuer: "SIH — Participation" },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function ResumeSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-10"
    >
      <div className="mb-5 flex items-center gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-sky-200/70">
          {eyebrow}
        </p>
        <div className="h-px flex-1 bg-white/8" />
      </div>
      <h2 className="mb-6 text-2xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      {children}
    </motion.div>
  );
}

export default function ResumePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0B0B] text-zinc-200">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-96 bg-[radial-gradient(circle_at_50%_0%,rgba(110,168,255,0.12),transparent_45%)]" />

      {/* Sticky header */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#0B0B0B]/80 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to portfolio
          </a>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-zinc-500 sm:block">
              Tanay Kumar — Résumé
            </span>
            <button
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-black transition hover:-translate-y-0.5 hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:ring-offset-black"
            >
              <Download size={13} />
              Download PDF
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">

        {/* ── Name + identity block ─────────────────────────────────────── */}
        <motion.div
          className="mb-12 border-b border-white/8 pb-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-sky-200/70">
            Résumé
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {personal.fullName}
          </h1>
          <p className="mt-3 text-xl text-zinc-400">
            AI-Focused Product Builder · Software Developer
          </p>

          {/* Contact pills */}
          <div className="mt-6 flex flex-wrap gap-3">
            {(
              [
                [personal.email, `mailto:${personal.email}`, Mail],
                [personal.phone, `tel:${personal.phone}`, Phone],
                [personal.location, "#top", MapPin],
                ["GitHub", personal.github, GitBranch],
                ["LinkedIn", personal.linkedin, ArrowUpRight],
              ] as Array<[string, string, LucideIcon]>
            ).map(([label, href, Icon]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-zinc-300 transition hover:border-white/20 hover:text-white"
              >
                <Icon size={13} className="text-sky-200/70" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* ── Professional Summary ──────────────────────────────────────── */}
        <ResumeSection eyebrow="Profile" title="Professional Summary">
          <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-7">
            <p className="text-lg leading-8 text-zinc-300">
              Computer Science Engineering student at Aditya University
              maintaining a 9.02 CGPA and recipient of an academic merit
              scholarship. I focus on building practical software products —
              not assignments — with a growing emphasis on AI-assisted
              development and real-world product thinking.
            </p>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              Currently building Equa, an AI-powered shared finance platform,
              alongside prior work on SPMS, a multi-portal placement management
              system. My approach: identify friction in a workflow, understand
              why it exists, and build software that removes it.
            </p>
          </div>
        </ResumeSection>

        {/* ── Education ────────────────────────────────────────────────── */}
        <ResumeSection eyebrow="Academic" title="Education">
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="flex items-start gap-5 rounded-2xl border border-white/10 bg-[#111111] p-5 sm:p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <edu.icon size={18} className="text-sky-200/80" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-white">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-400">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-400">
                      {edu.period}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-sky-200/12 bg-sky-200/[0.06] px-3 py-1 text-xs font-medium text-sky-100/80"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ResumeSection>

        {/* ── Skills ───────────────────────────────────────────────────── */}
        <ResumeSection eyebrow="Capabilities" title="Skills">
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map(([category, items, Icon]) => (
              <div
                key={category}
                className="rounded-2xl border border-white/10 bg-[#111111] p-5"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Icon size={18} className="text-sky-200/80" />
                  <h3 className="text-sm font-semibold text-white">
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ResumeSection>

        {/* ── Projects ─────────────────────────────────────────────────── */}
        <ResumeSection eyebrow="Work" title="Projects">
          <div className="space-y-5">
            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-300/80" />
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-500">{project.role}</p>
                  </div>
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-1 text-xs font-medium text-sky-100/80 transition hover:text-white"
                  >
                    View case study <ArrowUpRight size={12} />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ResumeSection>

        {/* ── Certifications ───────────────────────────────────────────── */}
        <ResumeSection eyebrow="Credentials" title="Certifications">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="rounded-2xl border border-white/10 bg-[#111111] p-5"
              >
                <BadgeCheck size={18} className="mb-3 text-sky-200/80" />
                <p className="text-sm font-medium text-white">{cert.name}</p>
                <p className="mt-1 text-xs text-zinc-500">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </ResumeSection>

        {/* ── Contact CTA ──────────────────────────────────────────────── */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-4 rounded-[1.5rem] border border-white/10 bg-[#111111] p-7 sm:p-8"
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-sky-200/70">
            Get in touch
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-white">
            Open to internships and collaborations
          </h2>
          <p className="mt-3 max-w-xl text-zinc-400">
            Reach out for internship opportunities, campus placement
            conversations, or product ideas worth exploring together.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-sky-100"
            >
              <Mail size={14} />
              {personal.email}
            </a>
            <a
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/[0.08]"
            >
              <ArrowLeft size={14} />
              Back to portfolio
            </a>
          </div>
        </motion.div>
      </div>

      {/* Print styles — hides chrome, renders clean for PDF export */}
      <style>{`
        @media print {
          header { display: none !important; }
          .pointer-events-none { display: none !important; }
          body { background: #ffffff !important; color: #111111 !important; }
          * {
            border-color: #e5e7eb !important;
            background: #ffffff !important;
            color: #111111 !important;
            box-shadow: none !important;
          }
          a { text-decoration: none !important; color: #111111 !important; }
        }
      `}</style>

      <footer className="border-t border-white/8 px-5 py-8 text-sm text-zinc-500 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>{personal.shortName} — product-oriented software builder.</p>
          <a href="/" className="transition hover:text-zinc-300">
            Back to portfolio
          </a>
        </div>
      </footer>
    </main>
  );
}
