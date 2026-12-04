import type { Metadata } from "next";
import { Section } from "@/components/section";
import { courses, site, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, skills and coursework of Tim Chen, software developer.",
};

const brewing = [
  { label: "Grinder", value: "Baratza Encore" },
  { label: "Kettle", value: "BALMUDA The Kettle" },
  { label: "Brewers", value: "Hario V60, AeroPress" },
  { label: "Roasters I've loved", value: "Glitch Coffee and Koffee Mameya, Tokyo" },
];

export default function AboutPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-muted">
        <p>
          I&apos;m Tim (Wei Ting) Chen, a software developer based in the {site.location}. At
          ElectionBuddy I work on the automation layer: more than a hundred Zaps, Python code steps
          and API integrations that move data between our CRM, accounting, forms, project management
          and support tools.
        </p>
        <p>
          Before that I interned as a frontend engineer at MAYOHR, working in React and TypeScript.
          I studied mathematics at the University of Toronto with a focus on probability and
          statistics, which is where the data projects on this site come from.
        </p>
        <p>
          I have strong ties to Taiwan and speak English and Mandarin. Away from the keyboard
          I play golf, basketball and badminton, go bouldering, and brew pour-over coffee.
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

      <Section title="Off the clock: coffee">
        <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {brewing.map((b) => (
            <div key={b.label} className="bg-card px-5 py-4">
              <dt className="text-xs text-muted">{b.label}</dt>
              <dd className="mt-1 text-sm">{b.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
