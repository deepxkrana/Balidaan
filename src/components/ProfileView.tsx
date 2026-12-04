import Link from "next/link";
import type { Profile, SectionKey } from "@/lib/data/types";
import {
  formatDate,
  getAwardSync,
  getDistrictSync,
  getForceSync,
  getOperationSync,
  getRelatedProfiles,
  getStateSync,
  isMartyr,
  lifeSpan,
  t,
} from "@/lib/data/queries";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locales";
import { ProfileCard } from "./ProfileCard";
import { ProfilePhoto } from "./ProfilePhoto";
import { Prose } from "./Prose";
import { Reveal, RevealWords } from "./Reveal";

const ORDER: SectionKey[] = ["earlyLife", "joining", "career", "sacrifice", "legacy"];

export async function ProfileView({ profile: p }: { profile: Profile }) {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const related = await getRelatedProfiles(p);
  const martyr = isMartyr(p);
  const section = martyr ? "/martyrs" : "/veterans";

  const translated = Boolean(p.sections[lang]);
  const sections = p.sections[lang] ?? p.sections[p.primaryLocale] ?? {};
  const storyLang = translated ? lang : p.primaryLocale;

  const force = getForceSync(p.force);
  const district = getDistrictSync(p.district);
  const state = getStateSync(district?.state);
  const awards = [...p.awards].sort((a, b) => (getAwardSync(a.award)?.precedence ?? 99) - (getAwardSync(b.award)?.precedence ?? 99));
  const otherName = lang === "en" ? p.name.hi : p.name.en;

  const sectionLabel = (k: SectionKey) =>
    k === "sacrifice" && !martyr ? dict.profile.sections.sacrificeVeteran : dict.profile.sections[k];

  const facts: [string, React.ReactNode][] = [
    [dict.profile.rank, t(p.rank, lang)],
    [dict.profile.force, force && <Link className="hover:underline underline-offset-4" href={localePath(lang, `${section}?force=${force.slug}`)}>{t(force.name, lang)}</Link>],
    [dict.profile.unit, t(p.unit, lang)],
    [dict.profile.born, p.born && <>{formatDate(p.born, lang)}{p.born.place && <><br />{t(p.born.place, lang)}</>}</>],
    [martyr ? dict.profile.died : dict.profile.diedVeteran, p.died && <>{formatDate(p.died, lang)}{p.died.place && <><br />{t(p.died.place, lang)}</>}</>],
    [dict.profile.homeDistrict, district && <>{t(district.name, lang)}{state && <>, <Link className="hover:underline underline-offset-4" href={localePath(lang, `${section}?state=${state.slug}`)}>{t(state.name, lang)}</Link></>}</>],
  ];

  return (
    <article>
      {/* Header */}
      <header className="shell pt-(--space-md)">
        <nav aria-label="Breadcrumb" className="type-caption text-muted">
          <Link href={localePath(lang, section)} className="hover:text-ink hover:underline underline-offset-4">
            {martyr ? dict.nav.martyrs : dict.nav.veterans}
          </Link>
          <span aria-hidden> / </span>
          <span aria-current="page">{t(p.name, lang)}</span>
        </nav>

        {p.sample && (
          <p className="type-body-sm mt-(--space-sm) max-w-3xl rounded-sm border border-line px-4 py-3 text-muted">{dict.profile.sampleNotice}</p>
        )}

        <div className="mt-(--space-md) grid grid-cols-12 gap-x-(--space-sm) gap-y-(--space-md)">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip">{dict.status[p.status]}</span>
              <span className="type-label text-muted">
                {t(p.rank, lang)}
                {p.unit && <> · {t(p.unit, lang)}</>}
              </span>
            </div>
            <h1 className="type-lg mt-(--space-sm)">
              <RevealWords text={t(p.name, lang)} />
            </h1>
            {otherName && (
              <p lang={lang === "en" ? "hi" : "en"} className="type-sm mt-2 text-muted">
                {otherName}
              </p>
            )}
            <p className="type-sm mt-(--space-sm) tabular-nums">{lifeSpan(p)}</p>
            <Reveal delay={0.3}>
              <p className="mt-(--space-md) max-w-2xl font-serif text-2xl leading-snug italic md:text-[2rem]" lang={p.summary.hi && lang === "hi" ? "hi" : undefined}>
                {t(p.summary, lang)}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="col-span-12 sm:col-span-8 md:col-span-6 lg:col-span-4 lg:col-start-9">
            <ProfilePhoto profile={p} lang={lang} sizes="(min-width: 1024px) 33vw, 80vw" priority className="aspect-[4/5] rounded-sm" />
            {p.photo && <p className="type-caption mt-2 text-muted">{p.photo.credit}</p>}
          </Reveal>
        </div>
      </header>

      {/* Body */}
      <div className="shell mt-(--space-lg) grid grid-cols-12 gap-x-(--space-sm) gap-y-(--space-md)">
        <aside className="col-span-12 lg:order-last lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-24">
            <h2 className="type-label border-b border-ink pb-3">{dict.profile.facts}</h2>
            <dl>
              {facts.filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3">
                  <dt className="type-body-sm text-muted">{k}</dt>
                  <dd className="type-body-sm">{v}</dd>
                </div>
              ))}
              {awards.length > 0 && (
                <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3">
                  <dt className="type-body-sm text-muted">{dict.profile.honours}</dt>
                  <dd className="type-body-sm space-y-1">
                    {awards.map((a) => (
                      <p key={a.award}>
                        {t(getAwardSync(a.award)?.name, lang)}
                        {(a.year || a.posthumous) && (
                          <span className="text-muted">
                            {" "}({[a.year, a.posthumous && dict.profile.posthumous].filter(Boolean).join(", ")})
                          </span>
                        )}
                      </p>
                    ))}
                  </dd>
                </div>
              )}
              {p.operations.length > 0 && (
                <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3">
                  <dt className="type-body-sm text-muted">{dict.profile.operations}</dt>
                  <dd className="type-body-sm space-y-1">
                    {p.operations.map((slug) => (
                      <p key={slug}>
                        <Link href={localePath(lang, `/operations/${slug}`)} className="link-underline">
                          {t(getOperationSync(slug)?.name, lang)}
                        </Link>
                      </p>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-7">
          {!translated && lang !== p.primaryLocale && (
            <p className="type-body-sm mb-(--space-md) rounded-sm border border-line px-4 py-3">
              {dict.profile.translationMissing}{" "}
              <Link href={localePath(lang, "/contribute")} className="link-underline">
                {dict.profile.helpTranslate}
              </Link>
            </p>
          )}

          <div lang={storyLang} className="space-y-(--space-md)">
            {ORDER.filter((k) => sections[k]?.length).map((k) => (
              <Reveal key={k}>
                <section>
                  <h2 className="type-sm mb-(--space-sm)">{sectionLabel(k)}</h2>
                  <Prose paragraphs={sections[k]!} />
                </section>
              </Reveal>
            ))}
          </div>

          {p.postings.length > 0 && (
            <Reveal>
              <section className="mt-(--space-lg)">
                <h2 className="type-sm mb-(--space-sm)">{dict.profile.postings}</h2>
                <ol className="border-t border-ink">
                  {p.postings.map((post, i) => (
                    <li key={i} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 md:grid-cols-[10rem_1fr]">
                      <span className="type-body tabular-nums text-muted">
                        {post.from}
                        {post.to && post.to !== post.from ? `–${post.to}` : !post.to ? `–${dict.profile.present}` : ""}
                      </span>
                      <span>
                        <span className="type-body block">{t(post.location, lang)}</span>
                        {post.role && <span className="type-body-sm text-muted">{t(post.role, lang)}</span>}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          )}

          {p.sources.length > 0 && (
            <section className="mt-(--space-lg)">
              <h2 className="type-sm mb-(--space-sm)">{dict.profile.sources}</h2>
              <ol className="space-y-3 border-t border-ink pt-4">
                {p.sources.map((s, i) => (
                  <li key={i} id={`source-${i + 1}`} className="type-body-sm grid scroll-mt-24 grid-cols-[2.5rem_1fr] target:bg-line">
                    <span className="tabular-nums text-muted">[{i + 1}]</span>
                    <span>
                      {s.url ? (
                        <a href={s.url} className="link-underline" rel="noopener noreferrer" target="_blank">
                          {s.title}
                        </a>
                      ) : (
                        s.title
                      )}
                      {[s.publisher, s.year].filter(Boolean).length > 0 && <span className="text-muted">. {[s.publisher, s.year].filter(Boolean).join(", ")}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <div className="mt-(--space-lg) flex flex-col gap-4 border-t border-line pt-(--space-sm) sm:flex-row sm:items-center sm:justify-between">
            <p className="type-body text-muted">{dict.profile.correction}</p>
            <Link href={localePath(lang, "/contribute")} className="btn-secondary">
              {dict.profile.correctionCta}
            </Link>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="shell mt-(--space-lg)">
          <h2 className="type-sm border-t border-ink pt-(--space-sm)">{dict.profile.related}</h2>
          <div className="mt-(--space-md) grid grid-cols-2 gap-x-(--space-sm) gap-y-(--space-md) lg:grid-cols-4">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <ProfileCard profile={r} lang={lang} statusLabel={dict.status[r.status]} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
