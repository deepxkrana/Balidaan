import type { Metadata } from "next";
import { EB_Garamond, Inter_Tight, Noto_Sans_Devanagari } from "next/font/google";
import { lang } from "next/root-params";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDictionary } from "@/lib/i18n";
import { locales } from "@/lib/locales";
import "./globals.css";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-inter-tight" });
const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-garamond" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "700"], variable: "--font-devanagari" });

export async function generateStaticParams() {
  return locales.map((l) => ({ lang: l }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: { default: dict.meta.title, template: `%s — ${dict.meta.title.split(" — ")[0]}` },
    description: dict.meta.description,
    alternates: { languages: { en: "/", hi: "/hi" } },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await lang()} className={`${interTight.variable} ${garamond.variable} ${devanagari.variable}`}>
      <head>
        {/* Without JavaScript, show content that would otherwise wait for its reveal animation */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
