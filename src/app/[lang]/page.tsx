import Link from "next/link";
import { ProfileCard } from "@/components/ProfileCard";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { Reveal, RevealWords } from "@/components/Reveal";
import { SearchForm } from "@/components/SearchForm";
import {
  countByForce,
  countByOperation,
  countByState,
  getFeaturedProfile,
  getForces,
  getOperations,
  getProfiles,
  getStates,
  getStats,
  getForceSync,
  lifeSpan,
  profilePath,
  t,
} from "@/lib/data/queries";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locales";

export default async function Home() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const [featured, recent, stats, forces, ops, states] = await Promise.all([
    getFeaturedProfile(),
    getProfiles(),
    getStats(),
    getForces(),
    getOperations(),
    getStates(),
  ]);
  const second = recent.find((p) => p.slug !== featured.slug)!;
  const latest = recent.filter((p) => p.slug !== featured.slug).slice(0, 4);

  const index = [
    { title: dict.home.byForce, items: forces.map((f) => ({ href: `/martyrs?force=${f.slug}`, label: t(f.name, lang), count: countByForce(f.slug) })) },
    { title: dict.home.byOperation, items: ops.map((o) => ({ href: `/operations/${o.slug}`, label: t(o.name, lang), count: countByOperation(o.slug) })) },
    { title: dict.home.byState, items: states.map((s) => ({ href: `/martyrs?state=${s.slug}`, label: t(s.name, lang), count: countByState(s.slug) })) },
  ];

  return (
    <>
      {/* Hero */}
      <section className="shell pt-(--space-md) pb-(--space-lg)">
        <Reveal y={8}>
          <p className="type-label text-muted">{dict.home.eyebrow}</p>
        </Reveal>
        <h1 className="type-display mt-(--space-sm) max-w-[12ch]">
          <RevealWords text={dict.home.headline} delay={0.1} />
        </h1>

        <div className="mt-(--space-md) grid grid-cols-12 gap-x-(--space-sm) gap-y-(--space-md)">
          <Reveal delay={0.35} className="col-span-12 md:col-span-5 lg:col-span-4">
            <p className="type-body-lg">{dict.home.lede}</p>
            <div className="mt-(--space-md)">
              <SearchForm action={localePath(lang, "/search")} placeholder={dict.home.searchPlaceholder} button={dict.home.searchButton} />
            </div>
          </Reveal>

          <Reveal delay={0.5} className="col-span-5 md:col-span-3 lg:col-span-3 lg:col-start-6 md:mt-(--space-lg)">
            <Link href={localePath(lang, profilePath(second))} className="group block">
              <ProfilePhoto profile={second} lang={lang} sizes="(min-width: 768px) 25vw, 40vw" className="aspect-[3/4] rounded-sm" />
              <p className="type-caption mt-2 text-muted group-hover:text-ink">
                {t(second.name, lang)}, {lifeSpan(second)}
              </p>
            </Link>
          </Reveal>

          <Reveal delay={0.6} className="col-span-7 md:col-span-4 lg:col-span-4 lg:col-start-9">
            <Link href={localePath(lang, profilePath(featured))} className="group block">
              <ProfilePhoto profile={featured} lang={lang} sizes="(min-width: 768px) 33vw, 60vw" priority className="aspect-[4/5] rounded-sm" />
              <p className="type-caption mt-2 text-muted group-hover:text-ink">
                {t(featured.name, lang)}, {lifeSpan(featured)}
              </p>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Numbers */}
      <section className="shell">
        <dl className="grid grid-cols-3 border-t border-ink">
          {[
            [stats.profiles, dict.home.statProfiles],
            [stats.forces, dict.home.statForces],
            [stats.states, dict.home.statStates],
          ].map(([n, label], i) => (
            <Reveal key={label} delay={i * 0.1} className="border-line pt-(--space-sm) pr-4 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4 md:[&:not(:first-child)]:pl-(--space-sm)">
              <dt className="type-label text-muted">{label}</dt>
              <dd className="type-lg tabular-nums">{n}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Featured story */}
      <section className="shell py-(--space-lg)">
        <div className="grid grid-cols-12 items-end gap-x-(--space-sm) gap-y-(--space-md)">
          <Reveal className="col-span-12 md:col-span-6">
            <ProfilePhoto profile={featured} lang={lang} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] rounded-sm" />
          </Reveal>
          <Reveal delay={0.15} className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="type-label text-muted">{dict.home.featured}</p>
            <p className="type-label mt-(--space-sm)">
              {t(featured.rank, lang)} · {t(featured.unit, lang) || t(getForceSync(featured.force)?.name, lang)}
            </p>
            <h2 className="type-md mt-2">{t(featured.name, lang)}</h2>
            <p className="mt-(--space-sm) font-serif text-2xl leading-snug italic md:text-3xl">{t(featured.summary, lang)}</p>
            <Link href={localePath(lang, profilePath(featured))} className="btn-primary mt-(--space-md)">
              {dict.home.readStory}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Recently added */}
      <section className="shell">
        <div className="flex items-end justify-between border-t border-ink pt-(--space-sm)">
          <h2 className="type-sm">{dict.home.recent}</h2>
          <Link href={localePath(lang, "/martyrs")} className="type-label link-underline">
            {dict.home.viewAll}
          </Link>
        </div>
        <div className="mt-(--space-md) grid grid-cols-2 gap-x-(--space-sm) gap-y-(--space-md) lg:grid-cols-4">
          {latest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.08} className={i % 2 === 1 ? "lg:mt-(--space-md)" : ""}>
              <ProfileCard profile={p} lang={lang} statusLabel={dict.status[p.status]} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Browse index */}
      <section className="shell py-(--space-lg)">
        <h2 className="type-md max-w-3xl">{dict.home.browse}</h2>
        <div className="mt-(--space-md) grid gap-(--space-md) md:grid-cols-3 md:gap-(--space-sm)">
          {index.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.1}>
              <p className="type-label border-b border-ink pb-3">{col.title}</p>
              <ul>
                {col.items.map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link href={localePath(lang, item.href)} className="group flex items-baseline justify-between gap-4 py-3">
                      <span className="type-body-lg group-hover:underline underline-offset-4 decoration-1">{item.label}</span>
                      <span className="type-caption tabular-nums text-muted">{item.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contribute */}
      <section className="shell">
        <div className="grid grid-cols-12 gap-x-(--space-sm) gap-y-(--space-sm) border-t border-ink pt-(--space-md)">
          <Reveal className="col-span-12 lg:col-span-7">
            <h2 className="type-lg">{dict.home.contributeTitle}</h2>
          </Reveal>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="type-body-lg text-muted">{dict.home.contributeText}</p>
            <Link href={localePath(lang, "/contribute")} className="btn-secondary mt-(--space-sm)">
              {dict.home.contributeCta}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
