import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfileCard } from "@/components/ProfileCard";
import { SearchForm } from "@/components/SearchForm";
import { searchProfiles } from "@/lib/data/queries";
import { getDictionary, getLocale } from "@/lib/i18n";
import { format, localePath } from "@/lib/locales";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).search.title, robots: { index: false } };
}

export default async function Page({ searchParams }: PageProps<"/[lang]/search">) {
  const dict = await getDictionary();
  return (
    <section className="shell pt-(--space-md)">
      <h1 className="type-display">{dict.search.title}</h1>
      <Suspense fallback={<div className="mt-(--space-md) h-14 max-w-3xl rounded-sm bg-line" />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/[lang]/search">["searchParams"] }) {
  const [lang, dict, sp] = await Promise.all([getLocale(), getDictionary(), searchParams]);
  const query = typeof sp.q === "string" ? sp.q : "";
  const results = await searchProfiles(query);
  return (
    <>
      <div className="mt-(--space-md) max-w-3xl">
        <SearchForm action={localePath(lang, "/search")} placeholder={dict.search.placeholder} button={dict.search.button} defaultValue={query} large />
        <p className="type-body-sm mt-3 text-muted">{dict.search.hint}</p>
      </div>
      {query && (
        <>
          <p className="type-label mt-(--space-md) border-t border-ink pt-(--space-sm)" aria-live="polite">
            {results.length ? format(dict.search.results, { count: results.length, query }) : format(dict.search.empty, { query })}
          </p>
          <div className="mt-(--space-md) grid grid-cols-2 gap-x-(--space-sm) gap-y-(--space-md) md:grid-cols-3 lg:grid-cols-4">
            {results.map((p) => (
              <ProfileCard key={p.slug} profile={p} lang={lang} statusLabel={dict.status[p.status]} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
