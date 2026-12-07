import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Direction",
  description: "Sufrone's founder-led direction in enterprise infrastructure, cybersecurity and dependable systems.",
};

const stages = [
  { period: "Current focus", title: "Enterprise infrastructure", detail: "Network and systems engineering, Linux and Windows administration, identity and reliable service operations." },
  { period: "2027", title: "Infrastructure and security foundations", detail: "Structured networking and cloud study, secure hosting, access management, backup and monitoring laboratories. CCNA and cloud certification are planned, not yet earned." },
  { period: "2027–2029", title: "Security engineering and postgraduate development", detail: "Advance practical infrastructure security, incident response and resilience. Postgraduate cybersecurity study is a goal, subject to admission and funding." },
  { period: "2030 onward", title: "Critical infrastructure and architecture", detail: "Explore operational technology security and secure industrial integration when professional experience and opportunities support the transition." },
];

export default function DirectionPage() {
  return (
    <article className="mx-auto w-full max-w-4xl space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">Founder perspective · Sufrone</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[hsl(var(--foreground))]">Engineering direction</h1>
        <p className="text-base leading-7 text-[hsl(var(--muted-foreground))]">My focus is shifting from application-centric work toward the infrastructure, identity and security systems that organizations depend on. Sufrone is my practical environment for developing these capabilities and building dependable enterprise technology.</p>
      </header>
      <section className="space-y-4" aria-label="Professional development direction">
        {stages.map(stage => (
          <div key={stage.period} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">{stage.period}</p>
            <h2 className="mt-2 text-lg font-bold text-[hsl(var(--foreground))]">{stage.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{stage.detail}</p>
          </div>
        ))}
      </section>
      <p className="text-sm leading-6 text-[hsl(var(--muted-foreground))]">This is a professional development direction, not a list of completed qualifications or currently offered industrial services. Earlier engineering work remains available as evidence in the portfolio.</p>
      <a href="https://sufrone.com" target="_blank" rel="noopener noreferrer" className="inline-flex font-semibold text-[hsl(var(--accent))] underline underline-offset-4">Explore Sufrone</a>
    </article>
  );
}
