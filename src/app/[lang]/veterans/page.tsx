import type { Metadata } from "next";
import { BrowseView } from "@/components/BrowseView";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.browse.veteransTitle };
}

export default function Page({ searchParams }: PageProps<"/[lang]/veterans">) {
  return <BrowseView kind="veterans" searchParams={searchParams} />;
}
