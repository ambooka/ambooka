import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SUFRONE_DESCRIPTION } from "@/data/professional-profile";
import SufroneShowcase from "@/components/SufroneShowcase";
import { ContactBand, FocusGrid, SectionHeading } from "@/components/founder/FounderSections";
import { SUFRONE_LINKS } from "@/data/sufrone-links";
import styles from "@/components/founder/founder.module.css";

export const metadata: Metadata = { title: "Sufrone", description: SUFRONE_DESCRIPTION };

const work = [
  { id: "infrastructure", title: "Infrastructure & hosting", status: "Existing work", detail: "Self-hosted services, Linux, DNS and practical systems operation.", href: SUFRONE_LINKS.infrastructure, linkLabel: "Explore managed technology" },
  { id: "mail", title: "Mail infrastructure", status: "Existing work", detail: "Containerized business email infrastructure, delivery and service administration.", href: SUFRONE_LINKS.mail, linkLabel: "Explore managed technology" },
  { id: "education", title: "Sufrone Education", status: "Hosted demonstration · active development", detail: "A business-system demonstration connecting academic and school operations, built on ERPNext and Frappe with fictional records.", href: SUFRONE_LINKS.education, linkLabel: "View Sufrone Education" },
  { id: "managed", title: "Managed enterprise infrastructure", status: "Developing capability", detail: "A planned service direction around reliable networks, systems administration, managed hosting and backup." },
  { id: "security", title: "Infrastructure security & resilience", status: "Developing capability", detail: "Identity, monitoring, hardening and recovery as the basis for future security services." },
  { id: "edge", title: "Edge & critical systems", status: "Long-term research direction", detail: "Explore secure device management, industrial networks and operational technology as experience and opportunities grow." },
];

export default function SufronePage() {
  return <article className={styles.page}>
    <header className={styles.subpageHeader}><p className={styles.eyebrow}>THE VENTURE / FOUNDER PERSPECTIVE</p><h1>Sufrone.</h1><p className={styles.description}>{SUFRONE_DESCRIPTION}</p><div className={styles.actions}><a href="https://sufrone.com" target="_blank" rel="noopener noreferrer" className={styles.primaryButton}>Visit Sufrone <ArrowUpRight size={17} aria-hidden="true"/></a><Link href="/contact" className={styles.outlineButton}>Discuss a partnership <ArrowRight size={17} aria-hidden="true"/></Link></div></header>
    <section className={styles.section}><SectionHeading index="01 / CURRENT WORK & DIRECTION" title="Built on practical foundations." description="A clear distinction between existing work, developing capabilities and longer-term ambitions."/><div className={styles.ventureItems}>{work.map(item=><article id={item.id} key={item.title} className={styles.ventureItem}><div><h3>{item.title}</h3><p className={styles.statusText}>{item.status}</p></div><div><p>{item.detail}</p>{item.href && <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.textLink}>{item.linkLabel} <ArrowUpRight size={16} aria-hidden="true"/></a>}</div></article>)}</div></section>
    <section className={styles.section}><SectionHeading index="02 / ENGINEERING APPROACH" title="Where the practice is heading."/><FocusGrid/></section>
    <SufroneShowcase/>
    <ContactBand/>
  </article>;
}
