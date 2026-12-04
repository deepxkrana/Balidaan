import Link from "next/link";
import { Suspense } from "react";
import { getForces, getProfiles, getStates, t } from "@/lib/data/queries";
import { getDictionary, getLocale } from "@/lib/i18n";
import { format, localePath } from "@/lib/locales";
import { ProfileCard } from "./ProfileCard";
import { Reveal } from "./Reveal";

type Kind = "martyrs" | "veterans";
type Search = Promise<Record<string, string | string[] | undefined>>;

/** Listing page for martyrs or veterans, filterable by force and state via the URL. */
export async function BrowseView({ kind, searchParams }: { kind: Kind; searchParams: Search }) {
  const dict = await getDictionary();
  const title = kind === "martyrs" ? dict.browse.martyrsTitle : dict.browse.veteransTitle;
  const lede = kind === "martyrs" ? dict.browse.martyrsLede : dict.browse.veteransLede;
  return (
    <section className="shell pt-(--space-md)">
      <h1 className="type-display">{title}</h1>
      <p className="type-body-lg mt-(--space-sm) max-w-2xl text-muted">{lede}</p>
      <Suspense fallback={<div className="mt-(--space-md) h-96" />}>
        <Results kind={kind} searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function Results({ kind, searchParams }: { kind: Kind; searchParams: Search }) {
  const [lang, dict, sp, forces, states] = await Promise.all([getLocale(), getDictionary(), searchParams, getForces(), getStates()]);
  const force = typeof sp.force === "string" ? sp.force : undefined;
  const state = typeof sp.state === "string" ? sp.state : undefined;
  const profiles = await getProfiles({ status: kind, force, state });

  const href = (next: { force?: string; state?: string }) => {
    const q = new URLSearchParams();
    const f = "force" in next ? next.force : force;
    const s = "state" in next ? next.state : state;
    if (f) q.set("force", f);
    if (s) q.set("state", s);
    const qs = q.toString();
    return localePath(lang, `/${kind}${qs ? `?${qs}` : ""}`);
  };

  const filters = [
    { label: dict.browse.filterForce, key: "force" as const, current: force, options: forces.map((f) => ({ value: f.slug, label: f.short ?? t(f.name, lang) })) },
    { label: dict.browse.filterState, key: "state" as const, current: state, options: states.map((s) => ({ value: s.slug, label: t(s.name, lang) })) },
  ];

  return (
    <>
      <div className="mt-(--space-md) space-y-4 border-t border-ink pt-(--space-sm)">
        {filters.map((f) => (
          <div key={f.key} className="flex flex-col gap-3 md:flex-row md:items-baseline">
            <p className="type-label w-24 shrink-0 text-muted">{f.label}</p>
            <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible">
              {[{ value: undefined, label: dict.browse.all }, ...f.options].map((o) => {
                const active = f.current === o.value;
                return (
                  <li key={o.value ?? "all"}>
                    <Link
                      href={href({ [f.key]: o.value })}
                      scroll={false}
                      aria-current={active ? "true" : undefined}
                      className={`chip transition-colors ${active ? "border-ink bg-ink text-paper" : "hover:border-ink"}`}
                    >
                      {o.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <p className="type-label mt-(--space-md) text-muted" aria-live="polite">
        {profiles.length === 1 ? dict.browse.countOne : format(dict.browse.count, { count: profiles.length })}
      </p>

      {profiles.length === 0 ? (
        <p className="type-body-lg py-(--space-lg)">{dict.browse.empty}</p>
      ) : (
        <div className="mt-(--space-sm) grid grid-cols-2 gap-x-(--space-sm) gap-y-(--space-md) md:grid-cols-3 lg:grid-cols-4">
          {profiles.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.06}>
              <ProfileCard profile={p} lang={lang} statusLabel={dict.status[p.status]} />
            </Reveal>
          ))}
        </div>
      )}
    </>
  );
}
