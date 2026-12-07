import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, MapPin } from "lucide-react";
import { PROFESSIONAL_SUMMARY } from "@/data/professional-profile";
import { ContactBand, SectionHeading } from "@/components/founder/FounderSections";
import styles from "@/components/founder/founder.module.css";

export const metadata: Metadata = {title:"About",description:"The professional journey and engineering outlook of Abdulrahman Ambooka Msah, founder of Sufrone."};
const journey = [
 ["Sufrone","Founder & Chief Systems Architect","Current · independent practice","Developing dependable technology through existing hosting, email and business systems, with infrastructure and security as the strategic focus."],
 ["Bayinah Academy","IT Administrator","Current · professional role","Hands-on enterprise IT operations, networked systems, identity administration and workplace technology."],
 ["Hebatullah Brothers Limited","IT Assistant","Previous role","ERP implementation, CMS-backed web development, systems integration and infrastructure support."],
 ["Maseno University","BSc Computer Science","Graduated 2025","Computer science foundations, software development and applied computer vision research."],
];
export default function AboutPage(){
 return <article className={styles.page}>
  <header className={styles.subpageHeader}><p className={styles.eyebrow}>THE PERSON BEHIND SUFRONE</p><div className="grid items-center gap-6 sm:grid-cols-[1fr_180px]"><div className="space-y-3"><h1>Abdulrahman Ambooka Msah.</h1><p className="text-lg font-bold">Founder &amp; Chief Systems Architect</p><p className={styles.description}>{PROFESSIONAL_SUMMARY}</p><p className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]"><MapPin size={16}/> Nairobi, Kenya</p><div className={styles.actions}><Link href="/resume" className={styles.primaryButton}>Professional résumé <ArrowUpRight size={17}/></Link><Link href="/sufrone" className={styles.outlineButton}>Explore Sufrone <ArrowRight size={17}/></Link></div></div><div className="relative aspect-[4/5] w-full max-w-[180px] overflow-hidden rounded-2xl border border-[hsl(var(--border))] shadow-md"><Image src="/assets/images/profile-photo.jpg" alt="Abdulrahman Ambooka Msah" fill sizes="180px" className="object-cover object-[center_25%]"/></div></div></header>
  <section className={styles.section}><SectionHeading index="01 / BACKGROUND" title="The professional journey." description="A journey across software engineering, enterprise IT operations and independent technology work."/><div className={styles.ventureItems}>{journey.map(([org,role,status,detail])=><article key={org} className={styles.ventureItem}><div><p className={styles.statusText}>{status}</p><h3>{org}</h3><p>{role}</p></div><p>{detail}</p></article>)}</div><Link href="/resume" className={styles.textLink}>Experience, education &amp; qualifications <ArrowUpRight size={16}/></Link></section>
  <section className={styles.section}><SectionHeading index="02 / ENGINEERING BACKGROUND" title="From applications to resilient systems." description="Software engineering is a foundation of my work, not a separate career that I have left behind. Building applications and integrations informs how I design, secure and operate enterprise systems today."/><div className={styles.ventureItems}>{[["Software & product engineering","Full-stack applications, application architecture, web interfaces, databases and automated delivery.","/case-studies/ambooka-dev-portfolio-platform"],["Backend & integrations","Payment APIs, typed service interfaces, webhooks, retries and business workflows.","/case-studies/mpesa-payment-integration-library"],["Applied research","Computer vision, real-time inference and automated alerting through academic research.","/case-studies/computer-vision-surveillance-system"]].map(([title,detail,href])=><article className={styles.ventureItem} key={title}><h3>{title}</h3><div><p>{detail}</p><Link href={href} className={styles.textLink}>Read case study <ArrowUpRight size={15}/></Link></div></article>)}</div><Link href="/portfolio?discipline=software#engineering-work" className={styles.textLink}>Explore software and engineering projects <ArrowUpRight size={16}/></Link></section>
  <ContactBand/>
 </article>;
}
