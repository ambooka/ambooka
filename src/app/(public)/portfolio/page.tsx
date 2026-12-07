import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchCompletedProjects } from "@/lib/portfolio-db";
import { ContactBand, SectionHeading, WorkCard } from "@/components/founder/FounderSections";
import styles from "@/components/founder/founder.module.css";

export const revalidate = 60;
export const metadata: Metadata = { title: "Selected Work", description: "Enterprise infrastructure, network operations, business systems and selected earlier engineering work by Abdulrahman Ambooka Msah." };

const infrastructureSlugs = new Set(["company-it-infrastructure-rollout","mmust-lab-network-support"]);
const enterpriseSlugs = new Set(["sufrone-education","hebatullah-erpnext-implementation","mpesa-payment-integration-library"]);

export default async function PortfolioPage() {
  const projects = await fetchCompletedProjects();
  const infrastructure = projects.filter(project => infrastructureSlugs.has(project.slug));
  const enterprise = projects.filter(project => enterpriseSlugs.has(project.slug));
  const archive = projects.filter(project => !infrastructureSlugs.has(project.slug) && !enterpriseSlugs.has(project.slug));
  return <article className={styles.page} data-page="portfolio">
    <header className={styles.subpageHeader}><p className={styles.eyebrow}>PROFESSIONAL EVIDENCE</p><h1>Selected work.</h1><p className={styles.description}>Real infrastructure, operational problem-solving and enterprise technology. Earlier application work is retained as evidence, not the primary professional identity.</p><div className={styles.actions}><Link href="/case-studies" className={styles.outlineButton}>All case studies <ArrowUpRight size={17} aria-hidden="true"/></Link><a href="https://github.com/ambooka" className={styles.textLink} target="_blank" rel="noopener noreferrer">GitHub archive <ArrowUpRight size={17} aria-hidden="true"/></a></div></header>
    <section className={styles.section}><SectionHeading index="01 / INFRASTRUCTURE" title="Operational systems." description="Network and workplace infrastructure experience."/><div className={styles.workGrid}>{infrastructure.map((project,i)=><WorkCard project={project} number={i+1} key={project.slug}/>)}</div></section>
    <section className={styles.section}><SectionHeading index="02 / ENTERPRISE SYSTEMS" title="Business technology." description="Systems integration, operational workflows and earlier delivery."/><div className={styles.workGrid}>{enterprise.map((project,i)=><WorkCard project={project} number={i+1} key={project.slug}/>)}</div></section>
    {archive.length>0 && <section className={styles.archive}><details><summary>Earlier engineering projects ({archive.length})</summary><div className={styles.workGrid}>{archive.map((project,i)=><WorkCard project={project} number={i+1} key={project.slug}/>)}</div></details></section>}
    <ContactBand/>
  </article>;
}
