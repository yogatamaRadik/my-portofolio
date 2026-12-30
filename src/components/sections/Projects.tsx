import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function Projects() {
  return (
    <section id="projects" className="font-display border-t border-black/[.08] dark:border-white/[.145] bg-zinc-50 dark:bg-zinc-900/40">
        <Container size="narrow" className="py-24">
          <div>
            <SectionHeading eyebrow="05" title="Projects" />

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {PROJECTS.map((project, index) => (
                <FadeIn key={project.slug} delay={index * 0.1} className="h-full">
                <article
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_8px_40px_-12px_var(--accent)] dark:border-white/[.1] dark:bg-zinc-900/60"
                >
                  {project.images?.[0] && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        fill
                        sizes="(min-width: 640px) 360px, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs text-zinc-500">
                      {project.period}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-950 dark:text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-black/[.08] px-3 py-1 text-xs text-zinc-700 dark:border-white/[.145] dark:text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent"
                    >
                      View case study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </FadeIn>
              ))}
            </div>
          </div>
        </Container>
    </section>
  );
}