import Image from "next/image";
import type { Profile } from "@/lib/data/types";
import { initials, t } from "@/lib/data/queries";
import type { Locale } from "@/lib/locales";

/** Portrait frame. Without a photo, shows a quiet placeholder with initials. */
export function ProfilePhoto({
  profile,
  lang,
  sizes,
  priority,
  className = "",
}: {
  profile: Profile;
  lang: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      {profile.photo ? (
        <Image src={profile.photo.src} alt={t(profile.photo.alt, lang)} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-end p-[8%]" aria-hidden>
          <span className="font-serif leading-none text-ink/80" style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}>
            {initials(profile.name.en)}
          </span>
        </div>
      )}
    </div>
  );
}
