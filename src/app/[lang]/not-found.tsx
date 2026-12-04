import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locales";

export default async function NotFound() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <section className="shell py-(--space-lg)">
      <p className="type-caption text-muted">404</p>
      <h1 className="type-lg mt-4 max-w-4xl">{dict.notFound.title}</h1>
      <p className="type-body-lg mt-6 max-w-2xl text-muted">{dict.notFound.text}</p>
      <Link href={localePath(lang, "/")} className="btn-primary mt-(--space-md)">
        {dict.notFound.home}
      </Link>
    </section>
  );
}
