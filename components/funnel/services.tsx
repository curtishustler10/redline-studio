"use client";

import { useLang } from "@/components/lang-provider";

// The three service families Redline puts forward (Curtis, 2026-12-07): sites that get
// customers to act, a clean online presence, management tools. Agency voice ("nous").
// Not a sequence, so no numbering: three equal columns, each with concrete examples.
export function FunnelServices() {
  const { t } = useLang();
  const s = t.services;
  return (
    <section id="services" className="border-t border-[var(--rl-line)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm text-[var(--rl-muted)]">{s.kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-[1.05] text-[var(--rl-thread)] md:text-5xl">{s.title}</h2>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[var(--rl-line)] bg-[var(--rl-line)] md:grid-cols-3">
          {s.families.map((f, i) => (
            <article
              key={f.name}
              className={i === 0 ? "flex flex-col bg-[var(--rl-bordeaux)] p-7 text-[var(--rl-bg)] md:p-8" : "flex flex-col bg-[var(--rl-surface)] p-7 md:p-8"}
            >
              <h3 className={`font-display text-2xl leading-tight ${i === 0 ? "text-[var(--rl-rose)]" : "text-[var(--rl-thread)]"}`}>{f.name}</h3>
              <p className={`mt-3 leading-relaxed ${i === 0 ? "opacity-85" : "text-[var(--rl-muted)]"}`}>{f.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {f.examples.map((e) => (
                  <li
                    key={e}
                    className={`rounded-full px-3 py-1.5 text-[13px] ${i === 0 ? "border border-[color-mix(in_srgb,var(--rl-rose)_45%,transparent)] text-[var(--rl-rose)]" : "border border-[var(--rl-line)] text-[var(--rl-ink)]"}`}
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-[var(--rl-muted)]">
          {s.note}{" "}
          <a href="#cas" className="font-medium text-[var(--rl-red)] underline-offset-4 hover:underline">
            {s.casesLink}
          </a>
        </p>
      </div>
    </section>
  );
}
