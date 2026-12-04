import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { countByOperation, getOperations, t } from "@/lib/data/queries";
import { getDictionary, getLocale } from "@/lib/i18n";
import { format, localePath } from "@/lib/locales";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).operations.title };
}

export default async function Page() {
  const [lang, dict, ops] = await Promise.all([getLocale(), getDictionary(), getOperations()]);
  return (
    <section className="shell pt-(--space-md)">
      <h1 className="type-display max-w-[14ch]">{dict.operations.title}</h1>
      <p className="type-body-lg mt-(--space-sm) max-w-2xl text-muted">{dict.operations.lede}</p>
      <ol className="mt-(--space-lg) border-t border-ink">
        {ops.map((o, i) => (
          <Reveal key={o.slug} delay={i * 0.05}>
            <li className="border-b border-line">
              <Link href={localePath(lang, `/operations/${o.slug}`)} className="group grid grid-cols-12 gap-x-(--space-sm) gap-y-2 py-(--space-sm) md:py-8">
                <span className="type-label col-span-12 text-muted md:col-span-2">{dict.operations.types[o.type as keyof typeof dict.operations.types]}</span>
                <span className="type-md col-span-12 group-hover:underline underline-offset-8 decoration-1 md:col-span-6">{t(o.name, lang)}</span>
                <span className="type-body col-span-6 text-muted md:col-span-2 md:pt-3">{t(o.period, lang)}</span>
                <span className="type-body col-span-6 text-right tabular-nums md:col-span-2 md:pt-3">{format(dict.operations.linked, { count: countByOperation(o.slug) })}</span>
              </Link>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
