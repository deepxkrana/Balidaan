"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/locales";

/** Nav link that marks itself current when the visible path is inside its section. */
export function NavLink({ href, section, children, className = "" }: { href: string; section: string; children: React.ReactNode; className?: string }) {
  const path = stripLocale(usePathname() ?? "/");
  const active = section === "/" ? path === "/" : path === section || path.startsWith(`${section}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} underline-offset-[6px] decoration-1 hover:underline ${active ? "underline" : ""}`}
    >
      {children}
    </Link>
  );
}
