import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locales";

export async function SiteFooter() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const archive = [
    ["/martyrs", dict.nav.martyrs],
    ["/veterans", dict.nav.veterans],
    ["/operations", dict.nav.operations],
    ["/search", dict.nav.search],
  ];
  const project = [
    ["/about", dict.nav.about],
    ["/contribute", dict.nav.contribute],
  ];
  return (
    <footer className="mt-(--space-lg) border-t border-ink">
      <div className="shell grid gap-(--space-md) py-(--space-md) md:grid-cols-12">
        <p className="type-lg md:col-span-7">{dict.footer.tagline}</p>
        <nav className="grid grid-cols-2 gap-(--space-sm) md:col-span-5">
          {[
            [dict.footer.archive, archive],
            [dict.footer.project, project],
          ].map(([title, links]) => (
            <div key={title as string}>
              <p className="type-caption mb-3 text-muted">{title as string}</p>
              <ul className="space-y-2">
                {(links as string[][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={localePath(lang, href)} className="type-body hover:underline underline-offset-4">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="shell flex flex-col gap-3 border-t border-line py-(--space-sm) text-muted md:flex-row md:justify-between">
        <p className="type-body-sm max-w-2xl">{dict.footer.support}</p>
        <p className="type-body-sm">{dict.footer.license}</p>
      </div>
    </footer>
  );
}
