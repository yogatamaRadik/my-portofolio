import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function About() {
  return (
    <section id="about" className="border-t border-black/[.10] bg-zinc-50 dark:border-white/[.250] dark:bg-zinc-900/40">
        <Container size="narrow" className="font-display py-24">
          <div>
            <SectionHeading eyebrow="01" title="About" />
            <FadeIn>
            <p className="mt-6 max-w-2xl text-lg leading-7 text-zinc-600 dark:text-zinc-400">
              I&apos;m a Mechatronics Engineer graduate from Politeknik ATMI Surakarta, with hands-on experience across CNC Machining,
              Industrial automation, Microcontroller, and PLC Programming. I&apos;m currently continuing my studies at ATMI towards a D4 degree, and joining
              PT. Formulatrix Indonesia as a Process Engineering Intern. Alongside my engineering background, I&apos;m expanding into modern software
              development, building this very website as a part of that journey!
            </p>
            </FadeIn>

            <FadeIn>
            <Link
              href="/about"
              className="mt-4 inline-block text-sm font-medium text-accent underline underline-offset-4"
            >
              View more about me
            </Link>
            </FadeIn>

            <FadeIn>
            <div className="mt-8">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
              >
                View My CV
              </a>
            </div>
            </FadeIn>
          </div>
        </Container>
    </section>
  );
}