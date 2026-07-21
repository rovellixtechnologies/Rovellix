import { createFileRoute } from "@tanstack/react-router";
import { HeroCanvas } from "@/components/HeroCanvas";
import logoAsset from "@/assets/rovellix-logo.asset.json";
import founderImg from "@/assets/founder.jpg";
import cofounderImg from "@/assets/cofounder.jpg";
import {
  ArrowRight,
  Code2,
  Cpu,
  Cloud,
  Layers,
  GraduationCap,
  Briefcase,
  Sparkles,
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Twitter,
  Github,
  CheckCircle2,
  Rocket,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rovellix Technologies — Engineering the Future of Digital" },
      {
        name: "description",
        content:
          "Rovellix Technologies builds premium software, AI solutions, cloud platforms and elite tech education programs. Enterprise-grade engineering, minimal design, global standards.",
      },
      { property: "og:title", content: "Rovellix Technologies — Engineering the Future of Digital" },
      {
        property: "og:description",
        content:
          "A luxury technology ecosystem: Solutions, Academy, Internship Program and Careers. Built for enterprises, startups and the next generation of builders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const nav = [
  { label: "Solutions", href: "#solutions" },
  { label: "Academy", href: "#academy" },
  { label: "Internship", href: "#internship" },
  { label: "Careers", href: "#careers" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

const solutions = [
  { icon: Code2, title: "Custom Software", desc: "Bespoke platforms engineered for scale, security and speed." },
  { icon: Cpu, title: "AI Solutions", desc: "LLM apps, computer vision and intelligent automation." },
  { icon: Cloud, title: "Cloud & DevOps", desc: "AWS, GCP and Azure architectures with zero-downtime delivery." },
  { icon: Layers, title: "Web & Mobile", desc: "Premium web experiences and native-grade mobile apps." },
  { icon: Sparkles, title: "UI / UX Design", desc: "Design systems and product interfaces that convert." },
  { icon: Rocket, title: "ERP · CRM · College Systems", desc: "Enterprise platforms for operations at scale." },
];

const courses = [
  { title: "Programming Foundations", weeks: "8 weeks", tag: "Beginner" },
  { title: "Full Stack Engineering", weeks: "24 weeks", tag: "Intermediate" },
  { title: "AI & Machine Learning", weeks: "20 weeks", tag: "Advanced" },
  { title: "Data Analytics", weeks: "16 weeks", tag: "Intermediate" },
];

const tracks = ["Full Stack", "AI / ML", "Data Analytics", "UI / UX", "Cloud / DevOps"];

const stats = [
  { k: "120+", v: "Products Shipped" },
  { k: "40+", v: "Enterprise Clients" },
  { k: "3,500+", v: "Learners Trained" },
  { k: "98%", v: "Placement Rate" },
];

function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto mt-4 max-w-7xl px-4">
          <nav className="glass flex items-center justify-between rounded-2xl px-4 py-3 md:px-6">
            <a href="#top" className="flex items-center gap-2">
              <img src={logoAsset.url} alt="Rovellix" className="h-8 w-8 rounded-md bg-white p-1" />
              <span className="font-display text-lg font-semibold tracking-tight">
                Rovellix<span className="text-primary">.</span>
              </span>
            </a>
            <ul className="hidden items-center gap-7 md:flex">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-mist/80 transition-colors hover:text-soft"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="btn-electric hidden rounded-xl px-4 py-2 text-sm font-medium md:inline-flex"
            >
              Book a Call
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-[100svh] w-full">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 grid-bg opacity-60" />
        <HeroCanvas />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pt-28 text-center">
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-mist fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--electric)]" />
            Rovellix Digital Ecosystem
          </div>
          <h1 className="fade-up max-w-5xl text-balance text-5xl font-semibold leading-[1.05] md:text-7xl">
            <span className="text-gradient">Engineering</span> the future of
            <br className="hidden md:block" /> premium digital experiences.
          </h1>
          <p className="fade-up mt-6 max-w-2xl text-pretty text-base text-mist/80 md:text-lg">
            Rovellix Technologies builds enterprise software, AI systems and elite tech
            education — a single ecosystem for businesses, students and the builders of tomorrow.
          </p>
          <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#solutions" className="btn-electric inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium">
              Explore Solutions <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#academy" className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-soft">
              Join the Academy
            </a>
          </div>
          <div className="fade-up mt-20 grid w-full max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.v} className="glass rounded-2xl px-4 py-5 text-center">
                <div className="font-display text-2xl font-semibold text-soft md:text-3xl">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-mist/70">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">About Rovellix</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                A technology ecosystem, <span className="text-gradient">not a services company.</span>
              </h2>
              <p className="mt-6 max-w-xl text-mist/80">
                We combine software engineering, AI research, cloud infrastructure and
                education to help enterprises scale and the next generation of engineers
                launch their careers. Inspired by Apple, Stripe, Vercel and NVIDIA —
                obsessed with craft, restraint and outcomes.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Enterprise-grade engineering with premium delivery",
                  "AI-first product thinking and design systems",
                  "Academy + Internship pipeline for real-world talent",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-mist">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="glass tilt-card float-slow rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { k: "Solutions", d: "Software, AI, Cloud, ERP" },
                    { k: "Academy", d: "Programming, AI, Data" },
                    { k: "Internship", d: "5 industry tracks" },
                    { k: "Careers", d: "Prep · Placement · Growth" },
                  ].map((p) => (
                    <div key={p.k} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <div className="font-display text-lg text-soft">{p.k}</div>
                      <div className="mt-1 text-xs text-mist/70">{p.d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-primary/20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Rovellix Solutions"
            title="Software that moves at the pace of your ambition."
            subtitle="From concept to scale — we design, build and operate the platforms behind modern businesses."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <div key={s.title} className="glass tilt-card group rounded-2xl p-6">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl text-soft">{s.title}</h3>
                <p className="mt-2 text-sm text-mist/75">{s.desc}</p>
                <div className="mt-6 inline-flex items-center gap-1 text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section id="academy" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Rovellix Academy"
            title="Elite tech education, engineered for outcomes."
            subtitle="Cohort-based programs taught by working engineers. Build production projects, not toy demos."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <div key={c.title} className="glass tilt-card rounded-2xl p-6">
                <GraduationCap className="mb-5 h-8 w-8 text-primary" />
                <div className="text-xs uppercase tracking-widest text-mist/60">{c.tag}</div>
                <h3 className="mt-1 font-display text-lg text-soft">{c.title}</h3>
                <div className="mt-4 flex items-center justify-between text-xs text-mist/70">
                  <span>{c.weeks}</span>
                  <span className="text-primary">Enroll →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNSHIP */}
      <section id="internship" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="glass relative overflow-hidden rounded-3xl p-10 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Internship Program</p>
                <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                  Learn in the arena. <span className="text-gradient">Ship real products.</span>
                </h2>
                <p className="mt-5 max-w-lg text-mist/80">
                  A structured 12-week program across 5 tracks. Mentorship, live client work,
                  certification and a fast lane to Rovellix Careers.
                </p>
                <a href="#contact" className="btn-electric mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium">
                  Apply Now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="flex flex-wrap gap-2">
                {tracks.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section id="careers" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Rovellix Careers"
            title="Build your career with people obsessed with craft."
            subtitle="Placement readiness, interview prep, and open roles across engineering, AI and design."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { t: "Placement Readiness", d: "Resume, portfolio and mock-interview loops with hiring managers." },
              { t: "Open Roles", d: "Engineering, AI/ML, Product Design, DevOps and Analyst tracks." },
              { t: "Long-Term Growth", d: "Continuous learning stipend, mentorship and leadership tracks." },
            ].map((c) => (
              <div key={c.t} className="glass tilt-card rounded-2xl p-6">
                <Briefcase className="mb-5 h-7 w-7 text-primary" />
                <h3 className="font-display text-xl text-soft">{c.t}</h3>
                <p className="mt-2 text-sm text-mist/75">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP — above contact */}
      <section id="leadership" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Leadership"
            title="Founders behind the ecosystem."
            subtitle="Engineers and operators building Rovellix for the next decade of technology."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {[
              {
                img: founderImg,
                name: "Aarav Sharma",
                role: "Founder",
                bio: "Software architect and product builder with a decade shipping enterprise platforms across fintech, AI and education.",
              },
              {
                img: cofounderImg,
                name: "Rohan Verma",
                role: "Co-Founder & CEO",
                bio: "Operator, engineer and educator. Leads Rovellix strategy, Academy design and enterprise partnerships.",
              },
            ].map((p) => (
              <article
                key={p.name}
                className="glass tilt-card group relative overflow-hidden rounded-3xl p-6"
              >
                <div className="grid gap-6 sm:grid-cols-[220px_1fr] sm:items-center">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={p.img}
                      alt={`${p.name}, ${p.role} at Rovellix Technologies`}
                      width={768}
                      height={960}
                      loading="lazy"
                      className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-primary">{p.role}</div>
                    <h3 className="mt-2 font-display text-3xl text-soft">{p.name}</h3>
                    <p className="mt-3 text-sm text-mist/80">{p.bio}</p>
                    <div className="mt-5 flex gap-2">
                      <a
                        href="#"
                        aria-label={`${p.name} on LinkedIn`}
                        className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:text-primary"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href="#contact"
                        aria-label={`Email ${p.name}`}
                        className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:text-primary"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Contact</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                Let's build something <span className="text-gradient">extraordinary.</span>
              </h2>
              <p className="mt-5 max-w-md text-mist/80">
                Reach out for enterprise engagements, academy enrolments or press.
                We respond within one business day.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-center gap-3 text-mist">
                  <span className="glass inline-flex h-10 w-10 items-center justify-center rounded-xl text-primary">
                    <Mail className="h-4 w-4" />
                  </span>
                  hello@rovellix.com
                </li>
                <li className="flex items-center gap-3 text-mist">
                  <span className="glass inline-flex h-10 w-10 items-center justify-center rounded-xl text-primary">
                    <Phone className="h-4 w-4" />
                  </span>
                  +91 98765 43210
                </li>
                <li className="flex items-center gap-3 text-mist">
                  <span className="glass inline-flex h-10 w-10 items-center justify-center rounded-xl text-primary">
                    <MapPin className="h-4 w-4" />
                  </span>
                  Bengaluru, India · Remote-first
                </li>
              </ul>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="glass rounded-3xl p-6 md:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="you@company.com" />
                <Field label="Phone" placeholder="+91 —" />
                <Field label="Company" placeholder="Company / Institution" />
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-widest text-mist/70">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project or program..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-soft placeholder:text-mist/40 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <button type="submit" className="btn-electric mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium">
                Send Message <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <img src={logoAsset.url} alt="Rovellix" className="h-7 w-7 rounded-md bg-white p-1" />
            <span className="font-display text-sm text-mist">
              © {new Date().getFullYear()} Rovellix Technologies Pvt. Ltd.
            </span>
          </div>
          <div className="flex gap-3">
            {[Linkedin, Twitter, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:text-primary"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-4xl font-semibold md:text-5xl">{title}</h2>
      <p className="mt-4 text-pretty text-mist/75">{subtitle}</p>
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-mist/70">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-soft placeholder:text-mist/40 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
