import type { Metadata } from "next";
import { Reveal, RevealWords } from "@/components/Reveal";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).contribute.title };
}

export default async function Page() {
  const { contribute: c } = await getDictionary();
  return (
    <div className="shell pt-(--space-md)">
      <h1 className="type-display max-w-[12ch]">
        <RevealWords text={c.title} />
      </h1>
      <Reveal delay={0.3}>
        <p className="type-body-lg mt-(--space-sm) max-w-2xl text-muted">{c.lede}</p>
        <div className="mt-(--space-md) flex flex-wrap items-center gap-4">
          <button type="button" disabled className="btn-primary cursor-not-allowed opacity-40!">
            {c.apply}
          </button>
          <p className="type-body-sm text-muted">{c.comingSoon}</p>
        </div>
      </Reveal>

      <ol className="mt-(--space-lg) grid gap-x-(--space-sm) gap-y-(--space-md) border-t border-ink pt-(--space-sm) md:grid-cols-2 lg:grid-cols-4">
        {c.steps.map(([title, body], i) => (
          <Reveal key={title} delay={i * 0.08}>
            <li>
              <p className="type-lg tabular-nums text-line">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="type-sm mt-2">{title}</h2>
              <p className="type-body mt-3 text-muted">{body}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <Reveal>
        <section className="mt-(--space-lg) grid grid-cols-12 gap-x-(--space-sm) gap-y-3 border-t border-ink pt-(--space-sm)">
          <h2 className="type-sm col-span-12 md:col-span-4">{c.guidelinesTitle}</h2>
          <ul className="col-span-12 md:col-span-7 md:col-start-6">
            {c.guidelines.map((g) => (
              <li key={g} className="type-body-lg border-b border-line py-4 first:pt-0">
                {g}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
