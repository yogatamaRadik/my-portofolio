import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Container } from "@/components/ui/Container";
import { EXPERIENCE, PROJECTS, SOCIAL_LINKS } from "@/lib/data";

const CERTIFICATION_COUNT = 4;

const STATS = [
  { value: `${CERTIFICATION_COUNT}`, label: "Certifications" },
  { value: `${PROJECTS.length}`, label: "Projects" },
  { value: `${EXPERIENCE.length}`, label: "Experiences" },
];

const HERO_SOCIALS = SOCIAL_LINKS.filter((link) =>
  ["GitHub", "LinkedIn"].includes(link.label)
);

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-black/[.08] text-zinc-600 transition-colors hover:border-accent hover:text-accent dark:border-white/[.145] dark:text-zinc-400";

export function Hero() {
  return (
    <section
      id="hero"
      className="font-display relative -mt-24 flex items-center overflow-hidden pt-20 sm:min-h-screen sm:pt-24"
    >
      {/* Blueprint grid backdrop */}
      <div aria-hidden className="bg-blueprint pointer-events-none absolute inset-0 -z-10" />

      <FadeIn>
        <Container size="medium" className="py-10 sm:py-16">
          <div className="flex flex-col-reverse items-center gap-10 sm:flex-row sm:gap-14 sm:justify-between">
            {/* Text column */}
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <p className="font-mono text-sm tracking-widest text-accent">
                {"// HELLO, I'M"}
              </p>
              <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl">
                Yogatama
                <br />
                Radik
              </h1>
              <p className="mt-5 text-lg text-zinc-700 dark:text-zinc-300">
                <span className="font-semibold text-accent">Mechatronics Engineer</span>{" "}
                — CNC, PLC &amp; Industrial Automation
              </p>
              <p className="mt-3 max-w-md text-zinc-600 dark:text-zinc-400">
                Building intelligent hardware, automated systems, and precision
                machining solutions.
              </p>

              <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-start">
                {STATS.map((stat) => (
                  <li
                    key={stat.label}
                    className="rounded-full border border-black/[.08] bg-white/60 px-3 py-1 text-sm text-zinc-600 backdrop-blur dark:border-white/[.145] dark:bg-white/[.03] dark:text-zinc-400"
                  >
                    <span className="font-semibold text-accent">{stat.value}</span>{" "}
                    {stat.label}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-[0_0_24px_-6px_var(--accent)] transition-all hover:brightness-110"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-black/[.12] px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:border-accent hover:text-accent dark:border-white/[.2] dark:text-zinc-50"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
                {HERO_SOCIALS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={iconButton}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
                <a href="#contact" aria-label="Contact" className={iconButton}>
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Portrait column */}
            <div className="flex shrink-0 flex-col items-center gap-6">
              <div className="relative">
              {/* Crosshair lines */}
              <span aria-hidden className="absolute left-1/2 top-[-12%] h-[124%] w-px -translate-x-1/2 bg-accent/20" />
              <span aria-hidden className="absolute left-[-12%] top-1/2 h-px w-[124%] -translate-y-1/2 bg-accent/20" />
              {/* Glow */}
              <div aria-hidden className="absolute inset-0 -z-10 scale-125 rounded-full bg-accent/25 blur-3xl" />

              <div className="relative rounded-full p-1.5 ring-2 ring-accent shadow-[0_0_40px_-8px_var(--accent)]">
                <Image
                  src="/me.jpg"
                  alt="Yogatama Radik"
                  width={256}
                  height={256}
                  priority
                  className="h-40 w-40 rounded-full object-cover sm:h-64 sm:w-64"
                />
              </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-black/[.08] bg-white/90 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur dark:border-white/[.145] dark:bg-zinc-900/90 dark:text-zinc-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to opportunities
              </span>
            </div>
          </div>
        </Container>
      </FadeIn>
    </section>
  );
}