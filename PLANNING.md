# Balidaan — Planning

A Wikipedia-style memorial archive of India's martyrs and veterans: Armed Forces, CAPF and Police.
The goal is to keep alive the stories of people the public never got to know.

## 1. Locked decisions

| Area | Decision |
|---|---|
| Scope | Martyrs, plus living and deceased veterans / gallantry awardees (living subjects need consent). **Serving personnel are excluded.** |
| Stack | Next.js 16 (App Router, Cache Components) + TypeScript + Tailwind v4, `motion` (motion.dev) for animation |
| Hosting | Vercel Hobby, `*.vercel.app` address for now. GitHub repo (private), auto-deploy on push |
| Database | Supabase Postgres + Prisma |
| Auth | Supabase Auth: Google OAuth + email magic link |
| Email | Resend (custom SMTP for Supabase + app notifications) |
| Files | Proof documents → Supabase Storage (private bucket, signed URLs). Public images → Cloudflare R2 |
| Editor | Tiptap with a custom citation node (footnote-style `[1]`) |
| Search | Postgres full-text search (`simple` config) + `pg_trgm` for names. Meilisearch later |
| i18n | Built-in Next.js pattern: `app/[lang]` + JSON dictionaries (`src/dictionaries`) + `src/proxy.ts`. English at `/`, Hindi at `/hi` |
| Content license | Text CC BY-SA 4.0. Photos keep their own rights; the uploader confirms permission |
| Analytics | Vercel Analytics |
| Money | No ads, no donations. Profiles link to official funds (Bharat Ke Veer, AFBCWF, state police welfare funds) |
| Design | `DESIGN.md`: black-and-white editorial, used as written. Fonts: Inter Tight (for Helvetica Now), EB Garamond (accent), Noto Sans Devanagari (Hindi). Photo-led, no illustration |

## 2. Roles & permissions

| Capability | Visitor | User | Contributor | Moderator | Admin |
|---|:-:|:-:|:-:|:-:|:-:|
| Read, search, share | ✓ | ✓ | ✓ | ✓ | ✓ |
| Light a candle | ✓ | ✓ | ✓ | ✓ | ✓ |
| Correction / takedown request | ✓ | ✓ | ✓ | ✓ | ✓ |
| Written tribute, bookmark | | ✓ | ✓ (trusted) | ✓ | ✓ |
| Apply to become a contributor | | ✓ | | | |
| Submit new profile / edit suggestion / translation | | | ✓ | ✓ | ✓ |
| Review and apply submissions, moderate tributes, media, reports | | | | ✓ | ✓ |
| Edit published profiles directly (creates a version) | | | | ✓ | ✓ |
| Review contributor applications (sees proof documents) | | | | | ✓ |
| Change roles, ban users | | | | | ✓ |
| Manage reference data (forces, units, operations, awards, states) | | | | | ✓ |
| Archive or delete profiles, view audit log | | | | | ✓ |

The owner is seeded as the first Admin. Moderators are promoted by hand by an Admin.

## 3. Workflows

### Contributor application
`User applies (relationship + statement + proof upload)` → `PENDING` → Admin → `APPROVED` (role becomes CONTRIBUTOR) or `REJECTED` (with reason) → email + in-app notification.
Proof documents are deleted 90 days after the decision.

### Submissions (new profile / edit suggestion / translation)
```
DRAFT → PENDING → APPROVED  → applied: ProfileVersion created, profile published/updated
                → CHANGES_REQUESTED → (contributor edits) → PENDING
                → REJECTED
```
- Contributors never edit live pages. An edit suggestion carries the proposed change plus a note.
- The moderator may adjust the content before applying it.
- Every applied change is a full snapshot (`ProfileVersion`), giving page history and rollback.

### Tributes (mixed model)
1. **Candle:** one click, no text, instant. Anonymous visitors allowed (deduped by hashed visitor id). Public count shown.
2. **Written message:** at most 300 characters, no links, EN/HI/Hinglish profanity filter, at most 5 per day per user.
3. **Trust:** a new user's messages go to `PENDING`. After 3 approved messages the user is trusted and posts instantly. Contributors and above are trusted automatically.
4. **Reports:** 3 reports auto-hide a message until a moderator reviews it. Moderators can ban.
5. **Family override:** a verified family contributor can disable written tributes on a profile or hide individual messages.

### Hindi content (option C)
- Each profile has a `primaryLocale`. Translations are optional, separate rows, and go through approval as `TRANSLATION` submissions.
- Facts (dates, rank, unit, awards, places) are stored once. Only labels are translated.
- Names are stored in both scripts.
- A missing translation falls back to the primary language with a notice and a "help translate" link.

### Living subjects
`VETERAN_LIVING` profiles cannot be published until `consentStatus = GRANTED`. No addresses or phone numbers, ever.

## 4. Routes

All public routes also exist under `/hi/...`.

**Public**
| Route | Purpose |
|---|---|
| `/` | Home: featured stories, "On this day", recently added, totals |
| `/martyrs`, `/martyrs/[slug]` | Browse with filters, profile page |
| `/veterans`, `/veterans/[slug]` | Same, for veterans and living awardees |
| `/search` | Full-text and name search |
| `/operations`, `/operations/[slug]` | Wars and operations, plus everyone linked to each |
| `/awards`, `/awards/[slug]` | Honours and their recipients |
| `/forces/[force]`, `/forces/[force]/[unit]` | By service and unit |
| `/states/[state]`, `/states/[state]/[district]` | "Heroes from your district" |
| `/map` | Map view by home district |
| `/on-this-day` | Anniversaries |
| `/report` | Correction / takedown / copyright form (prefilled from a profile) |
| `/about`, `/guidelines`, `/license`, `/privacy`, `/terms`, `/contact` | Static pages |
| `/login`, `/auth/callback` | Auth |

**User**: `/account` (profile, bookmarks, my tributes), `/account/apply`, `/account/notifications`

**Contributor**: `/contribute` (my submissions), `/contribute/new` (new-profile wizard), `/contribute/submissions/[id]`, `/martyrs/[slug]/suggest` (edit or translate)

**Moderator**: `/moderate` (queue overview), `/moderate/submissions`, `/moderate/submissions/[id]` (diff, edit, apply), `/moderate/tributes`, `/moderate/reports`, `/moderate/media`, `/moderate/profiles/[slug]/history`

**Admin**: `/admin` (stats), `/admin/applications`, `/admin/applications/[id]`, `/admin/users`, `/admin/taxonomy`, `/admin/audit-log`

## 5. Data model

See [prisma/schema.prisma](prisma/schema.prisma). Main groups:
- **Users and access:** User, ContributorApplication, ProofDocument
- **Reference data:** Force, Unit, State, District, Operation, Award
- **Profiles:** Profile, ProfileTranslation, Posting, ProfileOperation, ProfileAward, Source, Media, Memorial, ProfileContributor, ProfileVersion
- **Workflow:** Submission, SubmissionComment
- **Community:** Candle, TributeMessage, Report, Bookmark, Notification, AuditLog

Notes:
- Partial dates (year-only birth dates are common) use a `DatePrecision` field.
- Narrative sections are Tiptap JSON. Citations inside them reference `Source.id`.
- Search vectors, trigram indexes and Row Level Security are added as raw-SQL migrations.

## 6. Build milestones

Status (2026-11-07): public site built on sample data (milestone 4 read side + Hindi UI). Next: Supabase + Prisma, auth and roles.

1. **Setup:** Next.js, Tailwind, next-intl, Motion, Prisma + Supabase, Resend SMTP, GitHub → Vercel
2. **Auth and roles:** login, user sync to `User`, role guards (middleware + server helpers), seed Admin
3. **Reference data and seeding:** forces, states/districts, major operations, awards; admin taxonomy screens
4. **Profiles (read side):** profile page, browse/filter pages, search, SEO metadata, sitemap, OG images
5. **Contribution flow:** applications, proof upload, Tiptap editor with citations, submissions, review and apply, versions
6. **Tributes and reports:** candles, messages, trust levels, filters, reporting, family controls
7. **Moderator and admin dashboards:** queues, user management, audit log
8. **Hindi:** UI strings, translation submissions, fallback notices
9. **Polish:** design.md applied, Motion animations (honour reduced motion), accessibility, performance
10. **Seed 20–50 profiles, then launch**
