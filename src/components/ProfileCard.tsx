import Link from "next/link";
import type { Profile } from "@/lib/data/types";
import { lifeSpan, profilePath, t } from "@/lib/data/queries";
import { localePath, type Locale } from "@/lib/locales";
import { ProfilePhoto } from "./ProfilePhoto";

export function ProfileCard({ profile, lang, statusLabel, sizes = "(min-width: 1024px) 25vw, 50vw" }: { profile: Profile; lang: Locale; statusLabel: string; sizes?: string }) {
  return (
    <Link href={localePath(lang, profilePath(profile))} className="group block">
      <ProfilePhoto profile={profile} lang={lang} sizes={sizes} className="aspect-[4/5] rounded-sm" />
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="type-caption text-muted">{t(profile.rank, lang)}</p>
        <p className="type-caption tabular-nums text-muted">{lifeSpan(profile)}</p>
      </div>
      <h3 className="mt-1 text-xl leading-tight font-medium group-hover:underline underline-offset-4 decoration-1">{t(profile.name, lang)}</h3>
      <p className="type-caption mt-1 text-muted">{statusLabel}</p>
    </Link>
  );
}
