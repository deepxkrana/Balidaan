import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locales";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

export async function SiteHeader() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const items = [
    { section: "/martyrs", label: dict.nav.martyrs },
    { section: "/veterans", label: dict.nav.veterans },
    { section: "/operations", label: dict.nav.operations },
    { section: "/about", label: dict.nav.about },
    { section: "/contribute", label: dict.nav.contribute },
  ];
  const lang_switch = <LanguageSwitch lang={lang} label={dict.nav.switchLanguage} title={dict.nav.switchLanguageLabel} />;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 btn-primary">
        {dict.nav.skip}
      </a>
      <div className="shell flex h-16 items-center justify-between gap-(--space-sm)">
        <Link href={localePath(lang, "/")} className="text-xl font-bold tracking-tight">
          {lang === "hi" ? "बलिदान" : "Balidaan"}
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {items.map((i) => (
            <NavLink key={i.section} href={localePath(lang, i.section)} section={i.section} className="type-label">
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <NavLink href={localePath(lang, "/search")} section="/search" className="type-label hidden sm:inline">
            {dict.nav.search}
          </NavLink>
          <span className="hidden sm:inline">{lang_switch}</span>
          <MobileMenu
            menuLabel={dict.nav.menu}
            closeLabel={dict.nav.close}
            items={[...items.map((i) => ({ href: localePath(lang, i.section), label: i.label })), { href: localePath(lang, "/search"), label: dict.nav.search }]}
            footer={lang_switch}
          />
        </div>
      </div>
    </header>
  );
}
