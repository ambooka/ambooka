"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Wallet, Workflow, ScanLine, Code2 } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { educationProject } from "@/data/sufrone-education";
import { projects as releaseProjects } from "@/data/professional-projects";
import styles from "./featured-work.module.css";

const screens = [
  { label: "School ERP", src: "/images/education/school-erp.png", alt: "School ERP workspace from the Sufrone Education demonstration" },
  { label: "Parent portal", src: "/images/education/parent-overview.png", alt: "Parent overview in the fictional-data demonstration" },
  { label: "Staff app", src: "/images/education/staff-today.png", alt: "Staff today screen in the Sufrone Education demonstration" },
];
const selected = [
  { slug: "mpesa-payment-integration-library", icon: Wallet, kicker: "Payment infrastructure", proof: "KES 1M+ / month" },
  { slug: "hebatullah-erpnext-implementation", icon: Workflow, kicker: "Enterprise systems", proof: "300+ field workers supported" },
  { slug: "computer-vision-surveillance-system", icon: ScanLine, kicker: "Computer vision", proof: "Final-year research" },
];

export default function FeaturedWorkWidget({ projects }: { projects?: Project[] }) {
  const [active, setActive] = useState(0);
  const collection = [...(projects || []), educationProject, ...releaseProjects];
  const education = collection.find(project => project.slug === educationProject.slug) || educationProject;
  return <section className={styles.panel} aria-labelledby="featured-projects-heading">
    <div className={styles.heading}><div><p className={styles.kicker}>01 / Selected work</p><h2 id="featured-projects-heading">Engineering in practice</h2><p>Products, operational systems and technical research.</p></div><Link href="/portfolio">All work <ArrowRight size={17}/></Link></div>
    <article className={styles.flagship}>
      <div className={styles.flagshipCopy}>
        <span className={styles.status}>Flagship project · Hosted demo</span>
        <h3>{education.title}</h3>
        <p>{education.oneLine}</p>
        <div className={styles.contribution}><Code2 size={19} aria-hidden="true"/><span><strong>My contribution</strong>Custom Frappe apps, DocTypes, workflows, permissions, Python logic and authenticated APIs.</span></div>
        <div className={styles.stack}>{["Frappe / ERPNext","Python","Next.js","Docker"].map(tech=><span key={tech}>{tech}</span>)}</div>
        <div className={styles.actions}><Link href={education.proof.caseStudy || "/portfolio"} className={styles.primary}>Case study <ArrowRight size={16}/></Link>{education.proof.liveDemo && <a href={education.proof.liveDemo} target="_blank" rel="noopener noreferrer">Try demo <ArrowUpRight size={16}/></a>}</div>
        <p className={styles.note}>Fictional records · Private source · Active development</p>
      </div>
      <div className={styles.gallery}>
        <div className={styles.browserBar}><span><i/><i/><i/></span><span>education.sufrone.com</span></div>
        <div className={styles.preview}><Image key={screens[active].src} src={screens[active].src} alt={screens[active].alt} fill sizes="(max-width: 900px) 95vw, 60vw" /></div>
        <div className={styles.switcher} aria-label="Product screenshots">{screens.map((screen,index)=><button type="button" key={screen.src} aria-pressed={active===index} onClick={()=>setActive(index)}>{screen.label}</button>)}</div>
      </div>
    </article>
    <div className={styles.supporting}>{selected.map(({slug,icon:Icon,kicker,proof})=>{
      const project=collection.find(item=>item.slug===slug); if(!project)return null;
      return <article key={slug}><div className={styles.cardTop}><span className={styles.icon}><Icon size={23}/></span><span className={styles.kicker}>{kicker}</span></div><h3>{project.title}</h3><p>{project.oneLine}</p><div className={styles.result}>{proof}</div><Link href={project.proof.caseStudy || "/portfolio"}>Read case study <ArrowUpRight size={15}/></Link></article>;
    })}</div>
  </section>;
}
