import type { Locale } from "@/lib/locales";

/** A string that always has English and may have Hindi. */
export type Text = { en: string; hi?: string };

export type PersonStatus = "MARTYRED" | "VETERAN_LIVING" | "VETERAN_DECEASED";
export type DatePrecision = "DAY" | "MONTH" | "YEAR";
export type PartialDate = { date: string; precision: DatePrecision }; // ISO yyyy-mm-dd

export type ForceCategory = "ARMED_FORCES" | "CAPF" | "POLICE" | "OTHER";
export type Force = { slug: string; name: Text; short?: string; category: ForceCategory };
export type State = { slug: string; name: Text };
export type District = { slug: string; state: string; name: Text };

export type OperationType = "WAR" | "OPERATION" | "INCIDENT";
export type Operation = {
  slug: string;
  name: Text;
  type: OperationType;
  period: Text; // "May – July 1999"
  summary: Text;
};

export type Award = { slug: string; name: Text; precedence: number };

/** Paragraphs may contain citation markers like [1] that point to sources (1-based). */
export type Sections = {
  earlyLife?: string[];
  joining?: string[];
  career?: string[];
  sacrifice?: string[];
  legacy?: string[];
};
export type SectionKey = keyof Sections;

export type Posting = { from: string; to?: string; location: Text; role?: Text };

export type Source = {
  type: "BOOK" | "NEWS" | "GAZETTE" | "OFFICIAL" | "WEBSITE" | "FAMILY_DOCUMENT" | "INTERVIEW" | "OTHER";
  title: string;
  publisher?: string;
  year?: string;
  url?: string;
};

export type Profile = {
  slug: string;
  status: PersonStatus;
  sample?: boolean;
  primaryLocale: Locale;
  name: Text;
  rank: Text;
  force: string; // Force.slug
  unit?: Text;
  born?: PartialDate & { place?: Text };
  died?: PartialDate & { place?: Text };
  district?: string; // District.slug
  photo?: { src: string; credit: string; alt: Text };
  summary: Text;
  sections: Partial<Record<Locale, Sections>>;
  postings: Posting[];
  operations: string[]; // Operation.slug
  awards: { award: string; year?: number; posthumous?: boolean }[];
  sources: Source[];
  addedAt: string; // ISO date, for "recently added"
  featured?: boolean;
};
