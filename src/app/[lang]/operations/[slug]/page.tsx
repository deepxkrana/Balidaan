import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProfileCard } from "@/components/ProfileCard";
import { Reveal, RevealWords } from "@/components/Reveal";
import { getOperation, getOperations, getProfiles, t } from "@/lib/data/queries";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locales";

export async function generateStaticParams() {
  return (await getOperations()).map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/operations/[slug]">): Promise<Metadata> {
  const [{ slug }, lang] = await Promise.all([params, getLocale()]);
  const o = await getOperation(slug);
  return o ? { title: t(o.name, lang), description: t(o.summary, lang) } : {};
}

export default async function Page({ params }: PageProps<"/[lang]/operations/[slug]">) {
  const [{ slug }, lang, dict] = await Promise.all([params, getLocale(), getDictionary()]);
  const o = await getOperation(slug);
  if (!o) notFound();
  const people = (await getProfiles()).filter((p) => p.operations.includes(o.slug));

  return (
    <section className="shell pt-(--space-md)">
      <nav aria-label="Breadcrumb" className="type-caption text-muted">
        <Link href={localePath(lang, "/operations")} className="hover:text-ink hover:underline underline-offset-4">
          {dict.operations.title}
        </Link>
      </nav>
      <div className="mt-(--space-md) grid grid-cols-12 gap-x-(--space-sm) gap-y-(--space-sm)">
        <div className="col-span-12 lg:col-span-8">
          <p className="type-label text-muted">
            {dict.operations.types[o.type as keyof typeof dict.operations.types]} · {t(o.period, lang)}
          </p>
          <h1 className="type-display mt-(--space-sm)">
            <RevealWords text={t(o.name, lang)} />
          </h1>
        </div>
        <Reveal delay={0.2} className="col-span-12 lg:col-span-6">
          <p className="type-body-lg">{t(o.summary, lang)}</p>
        </Reveal>
      </div>

      <h2 className="type-sm mt-(--space-lg) border-t border-ink pt-(--space-sm)">{dict.operations.people}</h2>
      <div className="mt-(--space-md) grid grid-cols-2 gap-x-(--space-sm) gap-y-(--space-md) md:grid-cols-3 lg:grid-cols-4">
        {people.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <ProfileCard profile={p} lang={lang} statusLabel={dict.status[p.status]} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
