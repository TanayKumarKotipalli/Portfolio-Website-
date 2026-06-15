"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers3,
  Lightbulb,
  Network,
  Mail,
  MapPin,
  Menu,
  Phone,
  Target,
  Telescope,
  type LucideIcon,
} from "lucide-react";
const navItems = [
  ["Mission", "mission"],
  ["Projects", "projects"],
  ["How I Think", "think"],
  ["Evolution", "evolution"],
  ["Vision", "vision"],
  ["Skills", "skills"],
  ["Contact", "contact"],
];

const personal = {
  shortName: "Tanay Kumar",
  fullName: "Kotipalli Lakshmi Tanay Tridhamn Kumar",
  email: "k.tanaykumar06@gmail.com",
  phone: "9391279207",
  location: "Yanam, India",
  github: "https://github.com/TanayKumarKotipalli",
  linkedin:
    "https://www.linkedin.com/in/kotipalli-lakshmi-tanay-tridhamn-kumar-47958632b/",
  leetcode: "https://leetcode.com/u/k_TanayKumar/",
  hackerrank: "https://www.hackerrank.com/profile/24b11cs231",
};

const spmsScreenshots = [
  { file: "Student Dashboard.png", label: "Student Dashboard" },
  { file: "Recommended Jobs.png", label: "Job Recommendations" },
  { file: "Application status.png", label: "Application Tracking" },
  { file: "Recruiter Dashboard.png", label: "Recruiter Portal" },
  { file: "Admin Dashboard.png", label: "Admin Portal" },
];
const equaScreenshots = [
  { file: "equa-dashboard.png", label: "Home — Net Disbursement & AI Insights" },
  { file: "equa-room-console.png", label: "Room Console — Group Ledger" },
  { file: "equa-add-bill.png", label: "Add Bill — Expense Entry" },
  { file: "equa-settlement-desk.png", label: "Personal Settlement Desk" },
  { file: "equa-transparent-ledger.png", label: "Transparent Ledger — Settlement Detail" },
];

const projectSections = [
  {
    title: "SPMS",
    status: "Fully Functional",
    eyebrow: "Proof of work",
    summary:
      "A fully functional Student Placement Management System that connects students, recruiters, and administrators through one end-to-end placement workflow — built to be demonstrable, not theoretical.",
    accent: "from-violet-400/16 via-slate-400/8 to-transparent",
    blocks: [
      [
        "Problem",
        "Placement workflows can become fragmented across student data, recruiter needs, eligibility rules, and applications.",
      ],
      [
        "Solution",
        "SPMS centralizes the workflow so students, recruiters, and admins can operate from dedicated portals with shared placement logic.",
      ],
      [
        "Key Features",
        "Student Dashboard, job recommendations, application tracking, resume upload, ATS scoring, interview preparation, recruiter portal with job posting, and admin portal.",
      ],
      [
        "Tech Stack",
        "React (Vite), MongoDB, Node.js, and Express.js — a full-stack platform designed for real multi-user placement operations.",
      ],
      [
        "Impact",
        "Reduces coordination friction across the placement lifecycle and gives institutions a cleaner, role-aware way to manage hiring activity.",
      ],
      [
        "Key Learnings",
        "Turning a complex multi-stakeholder workflow into a working product sharpened my product thinking, role-based system design, and ability to ship something people can actually use.",
      ],
    ],
  },
  {
    title: "Equa",
    status: "AI-Powered Finance Platform",
    eyebrow: "Flagship product Concept",
    summary: "AI-powered shared finance platform for group expenses, debt tracking, settlements, and future AI-assisted workflows.",
    accent: "from-sky-400/18 via-slate-400/8 to-transparent",
    blocks: [
      ["Problem", "Shared expenses get messy when groups split bills across people, timelines, and payment habits."],
      ["Solution", "Equa gives groups a calmer way to track expenses, understand balances, and move toward cleaner settlements."],
      ["Product Foundation", "Expense management, debt tracking, settlement workflows, and shared financial management foundations."],
      ["Design Decisions", "Designing workflows that stay simple while leaving space for AI, UPI, OCR, and smarter settlement logic."],
      ["Product Vision", "OCR bill scanning, AI insights, UPI integration, natural language expense entry, and budget forecasting."],
      ["Key Learnings", "Building Equa is teaching product prioritization, user-friction mapping, and how to turn a common problem into a long-term product vision."],
    ],
  },
];

const skills: Array<[string, string[], LucideIcon]> = [
  ["Programming", ["Python", "Java", "C++"], Code2],
  ["Web Development", ["HTML", "CSS", "React", "Node.js", "Express.js"], Layers3],
  ["Databases", ["MongoDB", "MySQL"], BriefcaseBusiness],
  ["Tools", ["Git", "GitHub"], GitBranch],
  ["AI & Product Development", ["Prompt Engineering", "AI Integration", "AI-assisted Product Development", "Product Ideation"], BrainCircuit],
];

const evolution = [
  {
    phase: "Foundation",
    year: "2022",
    context: "Sri Chaitanya Techno School",
    signal: "92%",
    story: "Built discipline, consistency, and the academic foundations that shaped how I approach long-term effort.",
  },
  {
    phase: "Academic Excellence",
    year: "2024",
    context: "Regency Junior College",
    signal: "96.1%",
    story: "Secured scholarship support through performance and learned the value of focused effort tied to larger goals.",
  },
  {
    phase: "Engineering Journey",
    year: "2024",
    context: "Aditya University",
    signal: "B.Tech CSE",
    story: "Started exploring software development, databases, and problem solving through an engineering lens.",
  },
  {
    phase: "Building Systems",
    year: "2025",
    context: "Beyond classroom work",
    signal: "Systems mindset",
    story: "Shifted from learning concepts to creating software systems and thinking beyond assignments.",
  },
  {
    phase: "Product Building",
    year: "2026",
    context: "Smart Placement Management System",
    signal: "Functional MVP",
    story: "Started understanding users, workflows, product design, and system thinking through a larger software platform.",
  },
  {
    phase: "AI-Assisted Building",
    year: "2026",
    context: "Equa",
    signal: "Product Thinking",
    story: "Moved from software projects toward product development, exploring how AI and software can solve practical problems.",
  },
  {
    phase: "Future Vision",
    year: "Long term",
    context: "Meaningful products at scale",
    signal: "Impact",
    story: "Build technology people genuinely use and become an engineer capable of creating impactful software products.",
  },
];

const certifications = [
  {
    name: "ReactJS",
    url: "/Certificates/ReactJS infosys.pdf",
  },
  {
    name: "NodeJS",
    url: "/Certificates/node.js springboard certificate.pdf",
  },
  {
    name: "Database Foundations",
    url: "/Certificates/Oracle Academy DBMS.pdf",
  },
  {
    name: "Problem Solving (Intermediate)",
    url: "/Certificates/Problem Solving(Intermediate) hackerrank.pdf",
  },
  {
    name: "Smart India Hackathon Participation",
    url: "/Certificates/smart_india_hackathon participation certificate.pdf",
  },
];

const vision = [
  {
    horizon: "Today",
    icon: Target,
    title: "Building the foundation",
    body: "Completing my B.Tech in CSE while actively building products beyond the classroom. Currently developing Equa and deepening my understanding of full-stack systems, AI-assisted workflows, and what it actually takes to ship something real.",
  },
  {
    horizon: "Next 5 Years",
    icon: Lightbulb,
    title: "Becoming a product engineer",
    body: "Work in product-focused engineering environments where I can contribute to software that solves real problems at scale. Develop expertise across the full product lifecycle — from identifying a problem to shipping the solution — and grow into someone who can lead technical product decisions.",
  },
  {
    horizon: "Long Term",
    icon: Telescope,
    title: "Building things that matter",
    body: "Create software products that improve how people manage their everyday lives — finance, coordination, decision-making. The goal is not scale for its own sake but usefulness at scale: technology that earns a place in people's workflows because it genuinely helps.",
  },
];

const repositories = ["Equa product workspace", "Smart Placement Management System", "Selected software projects"];

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative px-5 py-16 sm:px-8 lg:px-12 lg:py-24 ${className}`}>
      <motion.div
        className="mx-auto max-w-7xl"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        {(eyebrow || title) && (
          <div className="mb-9 max-w-3xl">
            {eyebrow && <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-sky-200/70">{eyebrow}</p>}
            {title && <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  );
}

function StatusBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
      <span className="h-1.5 w-1.5 rounded-full bg-sky-300/80" />
      {label}
    </span>
  );
}

function ScreenshotFrame({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101010]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <figcaption className="ml-2 truncate text-xs text-zinc-500">{label}</figcaption>
      </div>
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
        />
      </div>
    </figure>
  );
}

function SpmsScreenshotGallery() {
  const [featured, ...gallery] = spmsScreenshots;

  return (
    <div className="space-y-3" aria-label="SPMS product screenshots">
      <ScreenshotFrame
        src={`/SPMS/${encodeURIComponent(featured.file)}`}
        alt={`SPMS ${featured.label}`}
        label={featured.label}
      />
      <div className="grid grid-cols-2 gap-3">
        {gallery.map((shot) => (
          <ScreenshotFrame
            key={shot.file}
            src={`/SPMS/${encodeURIComponent(shot.file)}`}
            alt={`SPMS ${shot.label}`}
            label={shot.label}
          />
        ))}
      </div>
    </div>
  );
}
function EquaScreenshotGallery() {
  const [featured, ...gallery] = equaScreenshots;

  return (
    <div className="space-y-3" aria-label="Equa product screenshots">
      <ScreenshotFrame
        src={`/Equa/${featured.file}`}
        alt={`Equa ${featured.label}`}
        label={featured.label}
      />

      <div className="grid grid-cols-2 gap-3">
        {gallery.map((shot) => (
          <ScreenshotFrame
            key={shot.file}
            src={`/Equa/${shot.file}`}
            alt={`Equa ${shot.label}`}
            label={shot.label}
          />
        ))}
      </div>
    </div>
  );
}
function PlaceholderVisual({ label, large = false }: { label: string; large?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#101010] ${large ? "min-h-72" : "min-h-56"}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_10%,rgba(110,168,255,0.18),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%)]" />
      <div className="absolute left-6 right-6 top-6 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
      </div>
      <div className="absolute inset-x-6 bottom-6 space-y-3">
        <div className="h-3 w-2/3 rounded-full bg-white/16" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-16 rounded-xl border border-white/10 bg-white/[0.04]" />
          <div className="h-16 rounded-xl border border-white/10 bg-white/[0.04]" />
          <div className="h-16 rounded-xl border border-white/10 bg-white/[0.04]" />
        </div>
        <p className="pt-2 text-xs uppercase tracking-[0.22em] text-zinc-500">{label}</p>
      </div>
    </div>
  );
}

function LinkButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      href={href}
      className={
        variant === "primary"
          ? "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:ring-offset-black"
          : "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:ring-offset-black"
      }
    >
      {children}
    </a>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0B0B] text-zinc-200">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-96 bg-[radial-gradient(circle_at_50%_0%,rgba(110,168,255,0.16),transparent_45%)]" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#0B0B0B]/78 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12">
        <nav className="mx-auto flex max-w-7xl items-center justify-between" aria-label="Primary navigation">
          <a href="#home" className="text-sm font-semibold tracking-wide text-white">
            Tanay Kumar
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-sm text-zinc-400 transition hover:text-white">
                {label}
              </a>
            ))}
            <a href="/resume" className="rounded-full border border-white/12 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/8">
              View Resume
            </a>
          </div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <Menu size={18} />
          </button>
        </nav>
        {mobileMenuOpen && (
          <div className="mx-auto mt-4 max-w-7xl rounded-2xl border border-white/10 bg-[#111111] p-3 md:hidden">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="block rounded-xl px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="/resume"
              className="mt-2 block rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/[0.06]"
              onClick={() => setMobileMenuOpen(false)}
            >
              View Resume
            </a>
          </div>
        )}
      </header>

      <section id="home" className="relative z-10 px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
        <motion.div
          className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              {["Product Builder", "CS Student", "Product Builder Leveraging AI"].map((tag) => (
                <span key={tag} className="inline-flex items-center rounded-full border border-sky-200/12 bg-sky-200/[0.04] px-4 py-2 text-sm text-sky-100/80">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Turning real problems into products people actually use.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              I&apos;m {personal.shortName}, a Computer Science student who builds products, Shipping real software, Leveraging AI as multiplier, and solving problems that affect how people coordinate, decide, and manage everyday life.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="#projects">View Projects <ArrowUpRight size={16} /></LinkButton>
              <LinkButton href="/resume" variant="secondary">View Resume <ExternalLink size={16} /></LinkButton>
            </div>
            <div className="mt-9 flex flex-wrap gap-3 text-sm text-zinc-400">
              {["Product builder", "B.Tech CSE", "9.02 CGPA", "Yanam, India"].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2">{item}</span>
              ))}
            </div>
          </div>
          <motion.div
            className="relative mx-auto w-full max-w-md lg:max-w-none"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-sky-300/8 blur-3xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#111111] p-5 shadow-2xl shadow-black/40">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0d0d0d]">
                <Image
                  src="/tanay1.jpeg"
                  alt="Tanay Kumar — Product Builder"
                  width={480}
                  height={600}
                  className="h-full w-full object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4 px-1">
                <p className="text-xl font-semibold text-white">{personal.shortName}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-400">Product builder leveraging AI to ship useful software.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <Section id="mission" eyebrow="Flagship Product" title="Equa - Group Finance, Simplified" className="relative z-10 pt-8">
        <div className="grid gap-8 rounded-[1.75rem] border border-white/10 bg-[#111111] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
          <div>
            <StatusBadge label="AI-Powered Finance Platform" />
            <p className="mt-7 max-w-2xl text-2xl font-medium leading-tight text-white sm:text-3xl">
              Equa is an AI-powered shared finance platform designed to simplify group expense management, debt tracking, and settlements.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
              The product vision is to make shared money decisions clearer for groups through intelligent workflows today and future AI-assisted features tomorrow.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["OCR bill scanning", "AI insights", "UPI integration", "Natural language expense entry"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-zinc-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <EquaScreenshotGallery />
        </div>
      </Section>

      <Section id="projects" eyebrow="Product case studies" title="Projects built around problems">
        <div className="space-y-10">
          {projectSections.map((project, index) => (
            <motion.article
              key={project.title}
              className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111111]"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <div className={`bg-gradient-to-br ${project.accent} p-6 sm:p-8 lg:p-10`}>
                <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr]">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">{project.eyebrow}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <h3 className="text-4xl font-semibold tracking-tight text-white">{project.title}</h3>
                      <StatusBadge label={project.status} />
                    </div>
                    <p className="mt-5 text-lg leading-8 text-zinc-300">{project.summary}</p>
                    <div className="mt-8">
                      {project.title === "SPMS" ? (
                        <SpmsScreenshotGallery />
                      ) : project.title === "Equa" ? (
                        <EquaScreenshotGallery />
                      ) : (
                        <PlaceholderVisual label={`${project.title} screenshot placeholder`} />
                      )}
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {project.blocks.map(([heading, body]) => (
                      <div key={heading} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                        <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-100/75">{heading}</h4>
                        <p className="mt-3 text-sm leading-7 text-zinc-300">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="think" eyebrow="How I think" title="The mindset behind the work">
        <div className="rounded-[1.75rem] border border-white/10 bg-[#111111] p-7 sm:p-10 lg:p-14">
          <blockquote className="max-w-5xl text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            &ldquo;When I encounter a problem, my first thought is often: Why does this exist, and can it be improved?&rdquo;
          </blockquote>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {([
              ["Systems First", BrainCircuit, "I try to understand the system before touching the surface. Most friction exists because the underlying structure was never designed with the user in mind."],
              ["AI as a Multiplier", Lightbulb, "I treat AI as leverage — not a replacement for thinking, but a way to move faster, go deeper, and build things that would otherwise require a larger team."],
              ["Build for Usefulness", Target, "A feature only matters if it removes real friction. I measure the value of what I build by whether it actually makes something easier for the person using it."],
            ] as Array<[string, LucideIcon, string]>).map(([title, Icon, body]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <Icon className="mb-4 text-sky-200/80" size={22} />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="about" eyebrow="About" title="A builder learning through products">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-7 sm:p-8">
            <p className="text-lg leading-8 text-zinc-300">
              My full name is {personal.fullName}. I am a Computer Science Engineering student at Aditya University, focused on building practical software products with a growing interest in AI-assisted development.
            </p>
            <p className="mt-5 text-lg leading-8 text-zinc-400">
              I enjoy understanding real-world problems, shaping ideas into workflows, and learning the engineering needed to make those ideas useful. Outside technology, cricket and my fitness journey keep me grounded and consistent.
            </p>
          </div>
          <div className="grid gap-4">
            {([
              ["Location", personal.location, MapPin],
              ["Education", "B.Tech CSE, 2024-2028", GraduationCap],
              ["Academic", "9.02 CGPA, scholarship recipient", BadgeCheck],
            ] as Array<[string, string, LucideIcon]>).map(([label, value, Icon]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <Icon className="mb-4 text-sky-200/80" size={22} />
                <p className="text-sm text-zinc-500">{label}</p>
                <p className="mt-1 font-medium text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="evolution" eyebrow="Evolution" title="How the builder mindset took shape" className="lg:py-28">
        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111111] shadow-2xl shadow-black/30">
          <div className="grid gap-8 border-b border-white/10 bg-[radial-gradient(circle_at_18%_0%,rgba(110,168,255,0.14),transparent_34%)] p-6 sm:p-8 lg:grid-cols-[0.82fr_1.18fr] lg:p-10">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-sky-200/70">Past to future</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Not a list of dates. A pattern of progression.
              </h3>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-zinc-300">
              The path from strong academic foundations to product building has been a steady move from discipline, to engineering fundamentals, to systems thinking, and now toward products that can create practical impact.
            </p>
          </div>

          <div className="relative p-5 sm:p-7 lg:p-9">
            <div className="pointer-events-none absolute left-9 right-9 top-[5.6rem] hidden h-px bg-gradient-to-r from-sky-200/0 via-sky-200/28 to-sky-200/0 lg:block" />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-7">
              {evolution.map((item, index) => (
                <motion.article
                  key={item.phase}
                  className="group relative rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04]"
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-400">
                      {item.year}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-200/16 bg-sky-200/[0.06] text-xs font-semibold text-sky-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold leading-tight text-white">{item.phase}</h4>
                  <p className="mt-3 text-sm font-medium text-sky-100/75">{item.signal}</p>
                  <p className="mt-1 text-sm text-zinc-500">{item.context}</p>
                  <p className="mt-5 text-sm leading-7 text-zinc-300">{item.story}</p>
                </motion.article>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-sky-200/12 bg-sky-200/[0.045] p-5 sm:p-6">
              <p className="text-lg font-medium leading-8 text-white">
                Each stage has moved me closer to the same direction: from academic discipline to engineering depth, from systems to products, and from building for requirements to building for real people.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="vision" eyebrow="Vision" title="Where this is all heading">
        <div className="grid gap-5 md:grid-cols-3">
          {vision.map((item, index) => (
            <motion.div
              key={item.horizon}
              className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-6 sm:p-7"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full border border-sky-200/12 bg-sky-200/[0.06] px-3 py-1 text-xs font-medium text-sky-100/80">
                  {item.horizon}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <item.icon size={17} className="text-sky-200/80" />
                </div>
              </div>
              <h3 className="text-xl font-semibold leading-snug text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </Section>
        <Section
  id="skills"
  eyebrow="Skills"
  title="Technologies and capabilities"
>
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {skills.map(([category, items, Icon]) => (
      <div
        key={category}
        className="rounded-2xl border border-white/10 bg-[#111111] p-6"
      >
        <Icon className="text-sky-200/80" size={23} />

        <h3 className="mt-5 text-xl font-semibold text-white">
          {category}
        </h3>

        <div className="mt-5 flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</Section>
      <Section eyebrow="Certifications" title="Supporting credentials">
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
    {certifications.map((cert) => (
      <a
        key={cert.name}
        href={cert.url}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-sm font-medium text-zinc-300 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
      >
        {cert.name}
      </a>
    ))}
  </div>
</Section>

      <Section eyebrow="GitHub" title="Selected technical proof">
        <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="max-w-2xl leading-7 text-zinc-400">
                GitHub serves as supporting proof of work. The repositories for SPMS and Equa reflect both technical execution and product thinking — the architecture decisions, commit history, and code structure show how I approach building, not just what I built.
              </p>
              <a href={personal.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-100 hover:text-white">
                Visit GitHub profile <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {["Selected repos", "Public work", "Active learning"].map((stat) => (
                <div key={stat} className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-xs text-zinc-400">{stat}</div>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {repositories.map((repo) => (
              <div key={repo} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">{repo}</div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's Build Something Meaningful">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-7">
            <p className="text-lg leading-8 text-zinc-300">
              Reach out for internships, campus placement conversations, collaborations, or product ideas worth exploring.
            </p>
            <p className="mt-5 text-sm text-zinc-500">Full name</p>
            <p className="mt-1 text-white">{personal.fullName}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {([
              ["Email", personal.email, `mailto:${personal.email}`, Mail],
              ["LinkedIn", "Connect professionally", personal.linkedin, Network],
              ["GitHub", "View selected work", personal.github, GitBranch],
              ["Phone", personal.phone, `tel:${personal.phone}`, Phone],
              ["Location", personal.location, "#contact", MapPin],
              ["LeetCode", "View coding profile", personal.leetcode, Code2],
              ["HackerRank", "View coding profile", personal.hackerrank, Code2]
            ] as Array<[string, string, string, LucideIcon]>).map(([label, value, href, Icon]) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]">
                <Icon className="text-sky-200/80" size={21} />
                <p className="mt-4 text-sm text-zinc-500">{label}</p>
                <p className="mt-1 break-words font-medium text-white">{value}</p>
              </a>
            ))}
          </div>
        </div>
      </Section>

      <footer className="border-t border-white/8 px-5 py-8 text-sm text-zinc-500 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>{personal.shortName} - product Builder Leveraging AI.</p>
          <p>Shipping real products. Solving real problems. Building for people.</p>
        </div>
      </footer>
    </main>
  );
}
