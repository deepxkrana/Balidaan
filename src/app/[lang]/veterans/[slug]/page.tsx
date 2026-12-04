import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileView } from "@/components/ProfileView";
import { getProfile, getProfiles, t } from "@/lib/data/queries";
import { getLocale } from "@/lib/i18n";
import type { Profile } from "@/lib/data/types";

const belongs = (p: Profile | undefined): p is Profile => Boolean(p) && p!.status !== "MARTYRED";

export async function generateStaticParams() {
  return (await getProfiles({ status: "veterans" })).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/veterans/[slug]">): Promise<Metadata> {
  const [{ slug }, lang] = await Promise.all([params, getLocale()]);
  const p = await getProfile(slug);
  if (!belongs(p)) return {};
  return { title: `${t(p.rank, lang)} ${t(p.name, lang)}`, description: t(p.summary, lang) };
}

export default async function Page({ params }: PageProps<"/[lang]/veterans/[slug]">) {
  const { slug } = await params;
  const p = await getProfile(slug);
  if (!belongs(p)) notFound();
  return <ProfileView profile={p} />;
}
