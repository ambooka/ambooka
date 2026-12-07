import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Cloud, Network, Server, ShieldCheck } from "lucide-react";
import type { Project } from "@/types/portfolio";
import styles from "./founder.module.css";

export const FOCUS_AREAS = [
  { number: "01", title: "Enterprise infrastructure", description: "Networks, Linux and Windows systems, workplace technology and reliable service operations.", status: "Practical experience", icon: Server },
  { number: "02", title: "Cybersecurity", description: "Identity, access control and hardening, with a growing focus on infrastructure protection and resilience.", status: "Current specialization", icon: ShieldCheck },
  { number: "03", title: "Cloud & platforms", description: "Self-hosted services and containers today; building toward secure, reproducible hybrid infrastructure.", status: "Developing capability", icon: Cloud },
  { number: "04", title: "Enterprise integration", description: "Connecting business applications, operational workflows and the underlying systems they depend on.", status: "Practical experience", icon: Network },
];

export function SectionHeading({ index, title, description, href, linkLabel }: { index: string; title: string; description?: string; href?: string; linkLabel?: string }) {
  return <div className={styles.sectionHeading}>
    <div><p className={styles.eyebrow}>{index}</p><h2>{title}</h2>{description && <p className={styles.description}>{description}</p>}</div>
    {href && <Link href={href} className={styles.textLink}>{linkLabel || "Explore"} <ArrowUpRight size={17} aria-hidden="true" /></Link>}
  </div>;
}

export function FocusGrid() {
  return <div className={styles.focusGrid}>{FOCUS_AREAS.map(({number,title,description,status,icon: Icon}) => <article key={number} className={styles.focusCard}>
    <div className={styles.cardTop}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><span className={styles.mono}>{number}</span></div>
    <h3>{title}</h3><p>{description}</p><div className={styles.statusText}>{status}</div>
  </article>)}</div>;
}

export function VentureBand() {
  return <section className={styles.ventureBand} aria-labelledby="venture-heading">
    <div className={styles.ventureCopy}>
      <p className={styles.eyebrow}>01 / THE VENTURE</p>
      <h2 id="venture-heading" className={styles.wordmark}>SUFRONE<span>.</span></h2>
      <p className={styles.ventureHeadline}>Technology that organizations can depend on.</p>
      <p className={styles.ventureText}>An independent technology practice evolving from business systems and hosted services toward secure enterprise infrastructure. Built deliberately, around real operational needs.</p>
      <div className={styles.actions}><Link href="/sufrone" className={styles.lightButton}>Inside Sufrone <ArrowRight size={17} aria-hidden="true"/></Link><a href="https://sufrone.com" target="_blank" rel="noopener noreferrer" className={styles.ventureLink}>Visit company <ArrowUpRight size={16} aria-hidden="true"/></a></div>
    </div>
    <div className={styles.ventureMap} aria-label="Sufrone's engineering direction: infrastructure, security and enterprise systems">
      <div className={styles.mapLabel}><span>ENGINEERING DIRECTION</span><ArrowDownRight size={18} aria-hidden="true"/></div>
      <div className={styles.mapNode}><Server size={21} aria-hidden="true"/><span>Infrastructure</span><small>Foundation</small></div>
      <div className={styles.mapLine}/>
      <div className={styles.mapNode}><ShieldCheck size={21} aria-hidden="true"/><span>Security</span><small>Trust</small></div>
      <div className={styles.mapLine}/>
      <div className={styles.mapNode}><Network size={21} aria-hidden="true"/><span>Enterprise systems</span><small>Delivery</small></div>
      <div className={styles.mapLabel}>A CONNECTED SYSTEMS APPROACH</div>
    </div>
  </section>;
}

export function WorkCard({ project, number }: { project: Project; number: number }) {
  const label = project.status === "demo" ? "Hosted demonstration" : project.status === "archived" ? "Archived work" : "Delivered work";
  return <article className={styles.workCard}>
    <div className={styles.workTop}><span className={styles.mono}>{String(number).padStart(2,"0")}</span><span className={styles.statusText}>{label}</span></div>
    <div><h3>{project.title}</h3><p>{project.oneLine}</p></div>
    <div className={styles.workBottom}><span>{project.coreSkills.slice(0,2).join(" · ")}</span>{project.proof.caseStudy ? <Link className={styles.textLink} href={project.proof.caseStudy} aria-label={`Read case study: ${project.title}`}>Case study <ArrowUpRight size={16} aria-hidden="true"/></Link> : project.proof.liveDemo ? <a className={styles.textLink} href={project.proof.liveDemo} target="_blank" rel="noopener noreferrer">View demo <ArrowUpRight size={16} aria-hidden="true"/></a> : <Link href="/case-studies" className={styles.textLink}>Case studies <ArrowUpRight size={16} aria-hidden="true"/></Link>}</div>
  </article>;
}

export function ContactBand() {
  return <section className={styles.contactBand}>
    <div><p className={styles.eyebrow}>LET'S CONNECT</p><h2>Build something that lasts.</h2><p>Enterprise infrastructure, security, meaningful partnerships and professional opportunities.</p></div>
    <Link href="/contact" className={styles.primaryButton}>Get in touch <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </section>;
}
