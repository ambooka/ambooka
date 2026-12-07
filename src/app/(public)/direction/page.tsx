import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactBand, SectionHeading } from "@/components/founder/FounderSections";
import styles from "@/components/founder/founder.module.css";

export const metadata: Metadata = { title: "Engineering Direction", description: "Sufrone's founder-led direction in enterprise infrastructure, cybersecurity and dependable systems." };
const stages = [
  { period: "Current focus", title: "Enterprise infrastructure", detail: "Network and systems engineering, Linux and Windows administration, identity and reliable service operations." },
  { period: "2027", title: "Infrastructure and security foundations", detail: "Structured networking and cloud study, secure hosting, access management, backup and monitoring laboratories. CCNA and cloud certification are planned, not yet earned." },
  { period: "2027–2029", title: "Security engineering and postgraduate development", detail: "Advance practical infrastructure security, incident response and resilience. Postgraduate cybersecurity study is a goal, subject to admission and funding." },
  { period: "2030 onward", title: "Critical infrastructure and architecture", detail: "Explore operational technology security and secure industrial integration when professional experience and opportunities support the transition." },
];
export default function DirectionPage() {
  return <article className={styles.page}>
    <header className={styles.subpageHeader}><p className={styles.eyebrow}>PERSPECTIVE / LONG-TERM DIRECTION</p><h1>Engineering for resilience.</h1><p className={styles.description}>My focus is on the infrastructure, identity and security systems that organizations depend on. Sufrone is the practical environment for building these capabilities.</p><Link href="/sufrone" className={styles.textLink}>Explore the venture <ArrowUpRight size={16} aria-hidden="true"/></Link></header>
    <section className={styles.section}><SectionHeading index="01 / PROFESSIONAL DEVELOPMENT" title="A deliberate progression." description="This is a development direction, not a list of completed qualifications or currently offered industrial services."/><div className={styles.ventureItems}>{stages.map(stage=><article className={styles.ventureItem} key={stage.period}><div><p className={styles.statusText}>{stage.period}</p><h3>{stage.title}</h3></div><p>{stage.detail}</p></article>)}</div></section>
    <ContactBand/>
  </article>;
}
