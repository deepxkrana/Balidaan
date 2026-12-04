"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, stripLocale, type Locale } from "@/lib/locales";

export function LanguageSwitch({ lang, label, title }: { lang: Locale; label: string; title: string }) {
  const pathname = usePathname() ?? "/";
  const target: Locale = lang === "en" ? "hi" : "en";
  return (
    <Link
      href={localePath(target, stripLocale(pathname))}
      hrefLang={target}
      lang={target}
      title={title}
      className="type-label link-underline"
    >
      {label}
    </Link>
  );
}
