import type { Metadata } from "next";
import { BrowseView } from "@/components/BrowseView";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.browse.martyrsTitle };
}

export default function Page({ searchParams }: PageProps<"/[lang]/martyrs">) {
  return <BrowseView kind="martyrs" searchParams={searchParams} />;
}
