import * as React from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { HeroCanvas } from "@/components/HeroCanvas";
import logoAsset from "@/assets/rovellix-logo.jpg";
import founderImg from "@/assets/founder.jpg";
import cofounderImg from "@/assets/cofounder.jpg";
import {
  ArrowRight,
  BookOpenCheck,
  GraduationCap,
  Briefcase,
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Twitter,
  Github,
  CheckCircle2,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { academyCourses, departmentCourseGroups } from "@/lib/academy";
import { makeGmailComposeLink } from "@/lib/email";
import { sections, slugify } from "@/lib/sections";
import { CapsuleCarousel } from "@/components/CapsuleCarousel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rovellix Technologies — Engineering the Future of Digital" },
      {
        name: "description",
        content:
          "Rovellix Technologies builds premium software, AI solutions, cloud platforms and elite tech education programs. Enterprise-grade engineering, minimal design, global standards.",
      },
      {
        property: "og:title",
        content: "Rovellix Technologies — Engineering the Future of Digital",
      },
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
  { label: "Departments", href: "#department-courses" },
  { label: "Internship", href: "#internship" },
  { label: "Careers", href: "#careers" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

// sections list moved to src/lib/sections.ts

const tracks = ["Full Stack", "AI / ML", "Data Analytics", "UI / UX", "Cloud / DevOps"];

const stats = [
  { k: "1", v: "Products Completed" },
  { k: "0", v: "Enterprise Clients" },
  { k: "0", v: "Learners Trained" },
  { k: "Started Up", v: "Status" },
];

const coreAcademyCourses = academyCourses.filter((course) => !course.department);

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

type ThemeMode = (typeof themeOptions)[number]["value"];

const founderData: Array<{
  img: string;
  firstName: string;
  lastName: string;
  role: string;
  bio: string;
  linkedin: string;
  email: string;
}> = [
  {
    img: founderImg,
    firstName: "RAJA",
    lastName: "PALANIVEL",
    role: "Founder",
    bio: "Engineer, Leader and Educator, Leads the Rovellix Academy and Internship Program. Manages the workflow & roadmap of the company for the next decade of growth and impact.",
    linkedin: "https://www.linkedin.com/in/raja-p-4ba0b2291",
    email: "rajapalanivel1126@gmail.com",
  },
  {
    img: cofounderImg,
    firstName: "SUKRAN",
    lastName: "DHANASEKARAN",
    role: "Co-Founder & CEO",
    bio: "Lead Engineer and Product Designer. Oversees the design, development and delivery of Rovellix Solutions. Manages the business, operations and client relationships of the company.",
    linkedin: "https://www.linkedin.com/in/sukran-d-779612291",
    email: "sukran122005@gmail.com",
  },
];

function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeSwitcher />

      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto mt-4 max-w-7xl px-4 pr-20 sm:pr-24">
          <nav className="glass bg-white/6 backdrop-blur-3xl border-white/15 shadow-[0_22px_90px_-40px_rgba(0,0,0,0.75)] flex items-center justify-between rounded-2xl px-4 py-3 md:px-6">
            <a href="#top" className="flex items-center gap-2">
              <img src={logoAsset} alt="Rovellix" className="h-8 w-8 rounded-md bg-white p-1" />
              <span className="font-display text-lg font-semibold tracking-tight">
                Rovellix<span className="text-primary">.</span>
              </span>
            </a>
            <ul className="hidden items-center gap-4 lg:gap-7 md:flex">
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
              href={makeGmailComposeLink("Rovellix booking request")}
              target="_blank"
              rel="noreferrer"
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
            Rovellix Technologies builds enterprise software, AI systems and elite tech education —
            a single ecosystem for businesses, students and the builders of tomorrow.
          </p>
          <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#solutions"
              className="btn-electric inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium"
            >
              Explore Solutions <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#academy"
              className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-soft"
            >
              Join the Academy
            </a>
          </div>
          <div className="fade-up mt-20 grid w-full max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.v} className="glass rounded-2xl px-4 py-5 text-center">
                <div className="font-display text-2xl font-semibold text-soft md:text-3xl">
                  {s.k}
                </div>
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
                A technology ecosystem,{" "}
                <span className="text-gradient">not a services company.</span>
              </h2>
              <p className="mt-6 max-w-xl text-mist/80">
                We combine software engineering, AI research, cloud infrastructure and education to
                help enterprises scale and the next generation of engineers launch their careers.
                Inspired by Apple, Stripe, Vercel and NVIDIA — obsessed with craft, restraint and
                outcomes.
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
                    <div
                      key={p.k}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                    >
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
            {sections.map((section) => (
              <Link
                key={section.title}
                to="/solutions/$slug"
                params={{ slug: slugify(section.title) }}
                className="glass tilt-card group flex w-full flex-col items-start rounded-2xl p-6 text-left transition hover:-translate-y-1"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
                  <section.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl text-soft">{section.title}</h3>
                <p className="mt-2 text-sm text-mist/75">{section.desc}</p>
                <div className="mt-6 inline-flex items-center gap-1 text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Open details <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section id="academy" className="relative pt-28 pb-10">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Rovellix Academy"
            title="Elite tech education, engineered for outcomes."
            subtitle="Cohort-based programs taught by working engineers. Build production projects, not toy demos."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {coreAcademyCourses.map((course) => (
              <Link
                key={course.slug}
                to="/academy/$slug"
                params={{ slug: course.slug }}
                className="glass tilt-card rounded-2xl p-6 transition hover:-translate-y-1"
              >
                <GraduationCap className="mb-5 h-8 w-8 text-primary" />
                <h3 className="mt-1 font-display text-lg text-soft">{course.title}</h3>
                <p className="mt-3 text-sm text-mist/70">{course.summary}</p>
                <div className="mt-6 flex items-center justify-between text-xs text-mist/70">
                  <span>{course.weeks}</span>
                  <span className="text-primary">View track →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENT COURSES */}
      <section id="department-courses" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Department Courses"
            title="Focused courses for ECE and Agricultural Engineering."
            subtitle="Choose the course that matches your department path, then open the details view for outcomes, levels, and enrollment."
          />
          <div className="mt-14 grid gap-8 xl:grid-cols-2">
            {departmentCourseGroups.map((group) => (
              <div key={group.shortName} className="glass rounded-3xl p-5 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.28em] text-primary">
                      For {group.shortName}
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold text-soft">{group.department}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-mist/78">
                      {group.description}
                    </p>
                  </div>
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/25">
                    <BookOpenCheck className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {group.courses.map((course, index) => (
                    <Link
                      key={course.slug}
                      to="/academy/$slug"
                      params={{ slug: course.slug }}
                      className="department-course-card group relative min-h-48 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary/12 text-sm font-semibold text-primary ring-1 ring-primary/20">
                          {index + 1}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-[0.2em] text-mist/65">
                          {course.weeks}
                        </span>
                      </div>
                      <h4 className="mt-5 text-lg font-semibold leading-snug text-soft">
                        {course.title}
                      </h4>
                      <p className="mt-3 text-sm leading-6 text-mist/72">{course.summary}</p>
                      <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        Details view{" "}
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPSULE CAROUSEL */}
      <section id="capsules" className="relative py-4">
        <div className="mx-auto max-w-7xl px-6">
          <CapsuleCarousel />
        </div>
      </section>

      {/* INTERNSHIP */}
      <section id="internship" className="relative pt-12 pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="glass relative overflow-hidden rounded-3xl p-10 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary">
                  Internship Program
                </p>
                <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                  Learn in the arena. <span className="text-gradient">Ship real products.</span>
                </h2>
                <p className="mt-5 max-w-lg text-mist/80">
                  A structured 12-week program across 5 tracks. Mentorship, live client work,
                  certification and a fast lane to Rovellix Careers.
                </p>
                <a
                  href={makeGmailComposeLink("Rovellix internship inquiry")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-electric mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium"
                >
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
              {
                t: "Placement Readiness",
                d: "Resume, portfolio and mock-interview loops with hiring managers.",
              },
              {
                t: "Open Roles",
                d: "Engineering, AI/ML, Product Design, DevOps and Analyst tracks.",
              },
              {
                t: "Long-Term Growth",
                d: "Continuous learning stipend, mentorship and leadership tracks.",
              },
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
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {founderData.map((p) => (
              <article
                key={`${p.firstName}-${p.lastName}`}
                className="founder-card glass group relative rounded-3xl p-5 sm:p-6"
              >
                <div className="grid gap-6 sm:grid-cols-[220px_1fr] sm:items-center">
                  <div className="founder-portrait-stage relative min-h-72 rounded-2xl">
                    <div className="founder-portrait-shadow" />
                    <img
                      src={p.img}
                      alt={`${p.firstName} ${p.lastName}, ${p.role} at Rovellix Technologies`}
                      width={768}
                      height={960}
                      loading="lazy"
                      className="founder-portrait h-72 w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-5 bottom-4 h-16 rounded-full bg-primary/20 blur-2xl" />
                  </div>
                  <div className="relative z-10">
                    <div className="text-xs uppercase tracking-[0.25em] text-primary">{p.role}</div>
                    <h3 className="mt-2 font-display text-4xl text-soft">{p.firstName}</h3>
                    <div className="mt-1 text-2xl font-medium text-mist/80">{p.lastName}</div>
                    <div className="mt-3 text-sm text-mist/80">{p.bio}</div>
                    <div className="mt-2 text-sm text-mist/70">{p.email}</div>
                    <div className="mt-5 flex gap-2">
                      <a
                        href={p.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.firstName} ${p.lastName} on LinkedIn`}
                        className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:text-primary"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={makeGmailComposeLink(
                          `Rovellix leadership inquiry: ${p.firstName} ${p.lastName}`,
                        )}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Email ${p.firstName} ${p.lastName}`}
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
              <p className="mt-5 max-w-lg text-mist/80">
                All communications are temporarily handled through Gmail only. Use the button below
                to open a prefilled compose message for booking, academy enrollment, or project
                inquiry.
              </p>
              <a
                href={makeGmailComposeLink("Rovellix inquiry")}
                target="_blank"
                rel="noreferrer"
                className="btn-electric mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium"
              >
                Open Gmail <ArrowRight className="h-4 w-4" />
              </a>
              <div className="mt-8 space-y-4 text-sm text-mist/70">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-mist">Gmail address</div>
                  <div className="mt-2 text-foreground">rovellixtechnologies@gmail.com</div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-mist">Location</div>
                  <div className="mt-2 text-foreground">Salem, Tamilnadu · Remote-first</div>
                </div>
              </div>
            </div>
            <div className="glass rounded-3xl p-8">
              <div className="text-sm text-mist/80">
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Gmail Only</p>
                <p className="mt-4">
                  We are now temporarily handling all contact, booking, and enrollment inquiries
                  through Gmail compose links only.
                </p>
                <p className="mt-4">
                  Click the button and send your request with the project details, timelines, and
                  budget range.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <img src={logoAsset} alt="Rovellix" className="h-7 w-7 rounded-md bg-white p-1" />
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

function ThemeSwitcher() {
  const [theme, setTheme] = React.useState<ThemeMode>("system");

  React.useEffect(() => {
    const stored = window.localStorage.getItem("rovellix-theme") as ThemeMode | null;
    if (stored === "light" || stored === "dark" || stored === "system") {
      setTheme(stored);
    }
  }, []);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const resolvedTheme = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
      document.documentElement.classList.toggle("light", resolvedTheme === "light");
      document.documentElement.style.colorScheme = resolvedTheme;
    };

    window.localStorage.setItem("rovellix-theme", theme);
    applyTheme();
    media.addEventListener("change", applyTheme);

    return () => media.removeEventListener("change", applyTheme);
  }, [theme]);

  return (
    <div className="theme-switcher fixed right-4 top-4 z-[70]">
      {themeOptions.map((option) => {
        const Icon = option.icon;
        const isActive = theme === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            className="theme-switcher-button"
            aria-pressed={isActive}
            aria-label={`Use ${option.label.toLowerCase()} theme`}
            title={`${option.label} theme`}
          >
            <Icon className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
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
