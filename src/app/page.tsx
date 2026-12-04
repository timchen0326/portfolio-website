import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { getProjects } from "@/lib/projects";
import { withBase } from "@/lib/base-path";
import { experience, site } from "@/lib/site";

export default async function Home() {
  const featured = (await getProjects()).filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <section>
        <Image
          src={withBase("/images/tim.webp")}
          alt="Portrait of Tim Chen"
          width={64}
          height={64}
          priority
          className="size-16 rounded-full object-cover"
        />
        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          I build the glue between the tools people already use.
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-pretty text-muted">
          I&apos;m Tim, a software developer at ElectionBuddy. I write integrations and automations
          that keep finance, sales and support systems in sync. On my own time I build small things
          for my Garmin watch, from sport-tracking apps to serverless relays. I studied mathematics
          at the University of Toronto, so data work is never far away.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-fg px-4 py-2 font-medium text-bg transition-opacity hover:opacity-85"
          >
            Get in touch
          </a>
          <a
            href={site.github}
            className="rounded-full border border-line px-4 py-2 transition-colors hover:border-muted/60"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            className="rounded-full border border-line px-4 py-2 transition-colors hover:border-muted/60"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <Section
        title="Selected work"
        action={
          <Link href="/projects/" className="text-sm text-muted transition-colors hover:text-fg">
            All projects →
          </Link>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <Section title="Experience">
        <ol className="space-y-8">
          {experience.map((job) => (
            <li key={job.company} className="reveal grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <p className="pt-0.5 text-sm text-muted tabular-nums">{job.period}</p>
              <div>
                <h3 className="font-medium tracking-tight">
                  {job.role}{" "}
                  <span className="text-muted">
                    at{" "}
                    {job.href ? (
                      <a href={job.href} className="underline-offset-4 hover:text-fg hover:underline">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{job.summary}</p>
                {job.project && (
                  <Link
                    href={`/projects/${job.project}/`}
                    className="mt-2 inline-block text-sm text-accent underline-offset-4 hover:underline"
                  >
                    Read more
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
