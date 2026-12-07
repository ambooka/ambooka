import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PROFESSIONAL_SCOPE, PROFESSIONAL_TITLE, PROFESSIONAL_SUMMARY } from "@/data/professional-profile";
import { projects } from "@/data/professional-projects";
import { educationProject } from "@/data/sufrone-education";
import { ContactBand, FocusGrid, SectionHeading, VentureBand, WorkCard } from "@/components/founder/FounderSections";
import styles from "@/components/founder/founder.module.css";

export const metadata: Metadata = {
  title: { absolute: `Abdulrahman Ambooka Msah | ${PROFESSIONAL_TITLE}` },
  description: PROFESSIONAL_SCOPE,
};

const selected = ["company-it-infrastructure-rollout","mmust-lab-network-support","sufrone-education","hebatullah-erpnext-implementation"]
  .flatMap(slug => [educationProject,...projects].filter(project => project.slug === slug));

export default function FounderHome() {
  return <article className={styles.page} data-page="about">
    <section className={styles.hero} aria-labelledby="founder-heading">
      <div className={styles.heroCopy}>
        <p className={`${styles.eyebrow} ${styles.identity}`}>Founder / Systems &amp; security</p>
        <h1 id="founder-heading" className={styles.heroTitle}>Building systems.<span>Securing the future.</span></h1>
        <div><p className={styles.name}>Abdulrahman Ambooka Msah</p><p className={styles.role}>Founder &amp; Chief Systems Architect, Sufrone</p></div>
        <p className={styles.heroSummary}>{PROFESSIONAL_SUMMARY}</p>
        <div className={styles.actions}><Link href="/sufrone" className={styles.primaryButton}>Explore Sufrone <ArrowUpRight size={18} aria-hidden="true"/></Link><Link href="/resume" className={styles.outlineButton}>Professional experience <ArrowRight size={17} aria-hidden="true"/></Link></div>
      </div>
      <figure className={styles.portrait}>
        <div className={styles.portraitFrame}><Image src="/assets/images/profile-warm.png" alt="Portrait of Abdulrahman Ambooka Msah" fill sizes="(max-width: 650px) 92vw, (max-width: 1100px) 36vw, 420px" priority /></div>
        <figcaption className={styles.portraitCaption}><span>Nairobi, Kenya</span><span>Computer Science · Enterprise IT</span></figcaption>
      </figure>
    </section>
    <section className={styles.proofStrip} aria-label="Selected professional evidence">
      {[["40+","Lab workstations configured"],["200+","Devices affected by a resolved DHCP conflict"],["BSc","Computer Science, Maseno University"]].map(([value,label])=><div className={styles.proofItem} key={label}><strong>{value}</strong><span>{label}</span></div>)}
    </section>
    <VentureBand/>
    <section className={styles.section}><SectionHeading index="02 / DISCIPLINES" title="Engineering focus" description="A practical foundation in enterprise systems, with security and resilience at the center of my professional development." href="/direction" linkLabel="My direction"/><FocusGrid/></section>
    <section className={styles.section}><SectionHeading index="03 / SELECTED WORK" title="Evidence, not just ambition." description="Selected operational and business-system work. Earlier software delivery remains part of the engineering foundation." href="/portfolio" linkLabel="View all work"/><div className={styles.workGrid}>{selected.map((project,i)=><WorkCard project={project} number={i+1} key={project.slug}/>)}</div></section>
    <section className={styles.experienceGrid}>
      <SectionHeading index="04 / PROFESSIONAL BACKGROUND" title="Experience across real systems." description="From workplace IT and networks to enterprise systems and independent technology work." href="/resume" linkLabel="Full experience"/>
      <div className={styles.experienceRows}>
        {[["Sufrone","Founder & Chief Systems Architect","Current"],["Bayinah Academy","IT Administrator","Current"],["Hebatullah Brothers Limited","IT Assistant","Previous"],["Maseno University","BSc Computer Science","Education"]].map(([org,role,status])=><article className={styles.experienceRow} key={org}><div><h3>{org}</h3><p>{role}</p></div><span>{status}</span></article>)}
      </div>
    </section>
    <ContactBand/>
  </article>;
}
