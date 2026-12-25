import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { courses, site, skills } from "@/lib/site";

export const metadata = pageMetadata(
  "About",
  "Background, skills and coursework of Tim Chen, software developer.",
  "/about/",
);

export default function AboutPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-muted">
        <p>
          I&apos;m Tim (Wei Ting) Chen, a software developer based in the {site.location}. At
          ElectionBuddy, an Edmonton company, I work remotely on our online voting platform, a Ruby on Rails app. I started on the
          automation side, looking after more than a hundred Zaps, Python code steps and API
          integrations that move data between our CRM, accounting, forms, project management and
          support tools.
        </p>
        <p>
          Before that I interned as a frontend engineer at MAYOHR, working in React and TypeScript.
          I graduated from the University of Toronto in June 2026 with a degree in mathematics,
          focused on probability and statistics, which is where the data projects on this site come from.
        </p>
        <p>
          I have strong ties to Taiwan and speak English and Mandarin. Away from the keyboard
          I play golf, basketball and badminton, and go bouldering.
        </p>
      </div>

      <Section title="Skills">
        <dl className="space-y-5">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="text-sm text-muted">{s.group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {s.items.map((i) => (
                  <span key={i} className="rounded-full bg-subtle px-2.5 py-0.5 text-sm">
                    {i}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Coursework at the University of Toronto">
        <div className="space-y-6">
          {courses.map((c) => (
            <details key={c.dept} className="group rounded-xl border border-line bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {c.dept}
                <span className="text-sm text-muted">
                  {c.items.length} courses
                  <span aria-hidden className="ml-2 inline-block transition-transform group-open:rotate-90">
                    ›
                  </span>
                </span>
              </summary>
              <ul className="space-y-1.5 border-t border-line px-5 py-4 text-sm text-muted">
                {c.items.map((i) => {
                  const [code, ...rest] = i.split(" ");
                  return (
                    <li key={i}>
                      <span className="mr-2 font-mono text-xs text-fg">{code}</span>
                      {rest.join(" ")}
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
