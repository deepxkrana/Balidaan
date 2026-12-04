import type { Metadata } from "next";
import { Reveal, RevealWords } from "@/components/Reveal";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).about.title };
}

export default async function Page() {
  const { about } = await getDictionary();
  const blocks = [
    [about.missionTitle, about.mission],
    [about.howTitle, about.how],
    [about.respectTitle, about.respect],
    [about.licenseTitle, about.license],
  ];
  return (
    <div className="shell pt-(--space-md)">
      <h1 className="type-display max-w-[12ch]">
        <RevealWords text={about.title} />
      </h1>
      <Reveal delay={0.3}>
        <p className="mt-(--space-md) max-w-4xl font-serif text-3xl leading-snug italic md:text-[2.75rem]">{about.lede}</p>
      </Reveal>

      <div className="mt-(--space-lg) space-y-(--space-md)">
        {blocks.map(([title, body]) => (
          <Reveal key={title}>
            <section className="grid grid-cols-12 gap-x-(--space-sm) gap-y-3 border-t border-ink pt-(--space-sm)">
              <h2 className="type-sm col-span-12 md:col-span-4">{title}</h2>
              <p className="type-body-lg col-span-12 md:col-span-7 md:col-start-6">{body}</p>
            </section>
          </Reveal>
        ))}
        <Reveal>
          <section className="grid grid-cols-12 gap-x-(--space-sm) gap-y-3 border-t border-ink pt-(--space-sm)">
            <h2 className="type-sm col-span-12 md:col-span-4">{about.rolesTitle}</h2>
            <dl className="col-span-12 md:col-span-7 md:col-start-6">
              {about.roles.map(([role, desc]) => (
                <div key={role} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-4 first:pt-0">
                  <dt className="type-body font-medium">{role}</dt>
                  <dd className="type-body text-muted">{desc}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
