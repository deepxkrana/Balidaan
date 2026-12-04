// Data access. Today this reads the sample data; later each function becomes a Prisma query
// with the same signature, so pages do not change.

import type { Locale } from "@/lib/locales";
import { awards, districts, forces, operations, profiles, states } from "./sample";
import type { PartialDate, PersonStatus, Profile, Text } from "./types";

export const t = (text: Text | undefined, lang: Locale): string => (text ? (lang === "hi" && text.hi) || text.en : "");

export const isMartyr = (p: Profile) => p.status === "MARTYRED";
export const profilePath = (p: Profile) => `/${isMartyr(p) ? "martyrs" : "veterans"}/${p.slug}`;

type ProfileFilter = { status?: "martyrs" | "veterans"; force?: string; state?: string };

const matchesStatus = (s: PersonStatus, f?: ProfileFilter["status"]) =>
  !f || (f === "martyrs" ? s === "MARTYRED" : s !== "MARTYRED");

export async function getProfiles(filter: ProfileFilter = {}): Promise<Profile[]> {
  return profiles
    .filter((p) => matchesStatus(p.status, filter.status))
    .filter((p) => !filter.force || p.force === filter.force)
    .filter((p) => !filter.state || getDistrictSync(p.district)?.state === filter.state)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
}

export async function getProfile(slug: string): Promise<Profile | undefined> {
  return profiles.find((p) => p.slug === slug);
}

export async function getFeaturedProfile(): Promise<Profile> {
  return profiles.find((p) => p.featured) ?? profiles[0];
}

export async function getRelatedProfiles(p: Profile, limit = 3): Promise<Profile[]> {
  const score = (o: Profile) =>
    (o.operations.some((op) => p.operations.includes(op)) ? 2 : 0) + (o.force === p.force ? 1 : 0);
  return profiles
    .filter((o) => o.slug !== p.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export async function searchProfiles(query: string): Promise<Profile[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return profiles.filter((p) => {
    const district = getDistrictSync(p.district);
    const haystack = [
      p.name.en, p.name.hi, p.rank.en, p.rank.hi, p.unit?.en, p.unit?.hi,
      getForceSync(p.force)?.name.en, getForceSync(p.force)?.name.hi, getForceSync(p.force)?.short,
      district?.name.en, district?.name.hi,
      ...p.operations.flatMap((o) => [getOperationSync(o)?.name.en, getOperationSync(o)?.name.hi]),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export async function getStats() {
  return {
    profiles: profiles.length,
    forces: new Set(profiles.map((p) => p.force)).size,
    states: new Set(profiles.map((p) => getDistrictSync(p.district)?.state).filter(Boolean)).size,
  };
}

// Reference data
export const getForces = async () => forces;
export const getStates = async () => states;
export const getOperations = async () => operations;
export const getOperation = async (slug: string) => getOperationSync(slug);

export const getForceSync = (slug?: string) => forces.find((f) => f.slug === slug);
export const getDistrictSync = (slug?: string) => districts.find((d) => d.slug === slug);
export const getStateSync = (slug?: string) => states.find((s) => s.slug === slug);
export const getOperationSync = (slug?: string) => operations.find((o) => o.slug === slug);
export const getAwardSync = (slug?: string) => awards.find((a) => a.slug === slug);

export const countByOperation = (slug: string) => profiles.filter((p) => p.operations.includes(slug)).length;
export const countByForce = (slug: string) => profiles.filter((p) => p.force === slug).length;
export const countByState = (slug: string) =>
  profiles.filter((p) => getDistrictSync(p.district)?.state === slug).length;

// Formatting
export function formatDate(d: PartialDate | undefined, lang: Locale): string {
  if (!d) return "";
  const [y, m = "1", day = "1"] = d.date.split("-");
  const date = new Date(Date.UTC(Number(y), Number(m) - 1, Number(day)));
  const opts: Intl.DateTimeFormatOptions =
    d.precision === "DAY"
      ? { day: "numeric", month: "long", year: "numeric" }
      : d.precision === "MONTH"
        ? { month: "long", year: "numeric" }
        : { year: "numeric" };
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { ...opts, timeZone: "UTC" }).format(date);
}

export const year = (d?: PartialDate) => d?.date.slice(0, 4) ?? "";

/** "1975 — 1999" for martyrs, "b. 1968" for living veterans. */
export function lifeSpan(p: Profile): string {
  if (p.died) return `${year(p.born)} — ${year(p.died)}`;
  return p.born ? `${year(p.born)} —` : "";
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
