"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Network, Monitor, Building2, Wifi, Phone, Server } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { educationProject } from "@/data/sufrone-education";
import { projects as releaseProjects } from "@/data/professional-projects";
import styles from "./featured-work.module.css";

const selections = [
 { slug:"company-it-infrastructure-rollout", label:"Infrastructure", Icon:Network },
 { slug:"mmust-lab-network-support", label:"Campus networks", Icon:Monitor },
 { slug:"sufrone-education", label:"Business systems", Icon:Building2 },
];
export default function FeaturedWorkWidget({projects}: {projects?: Project[]}) {
 const collection = [...(projects || []), educationProject, ...releaseProjects];
 const [active,setActive] = useState(0);
 const project = collection.find(item=>item.slug === selections[active].slug) || educationProject;
 const isEducation = project.slug === "sufrone-education";
 const link = project.proof.caseStudy || "/portfolio";
 return <section className={styles.panel} aria-labelledby="featured-projects-heading">
  <div className={styles.heading}><h2 id="featured-projects-heading">Selected work</h2><Link href="/portfolio">View all <ArrowRight size={15}/></Link></div>
  <div className={styles.selector} aria-label="Select featured case study">{selections.map(({slug,label,Icon},i)=><button type="button" key={slug} aria-pressed={active===i} onClick={()=>setActive(i)}><Icon size={15}/><span>{label}</span></button>)}</div>
  <article className={styles.education} aria-live="polite">
   {isEducation ? <Link href={link} className={styles.preview} aria-label="Explore Sufrone Education case study"><Image src="/images/education/school-erp.png" width={1440} height={1000} alt="Bayinah ERPNext demonstration showing a teacher's school workspace" sizes="(max-width: 1024px) 92vw, 45vw"/></Link> : <Link href={link} className={styles.networkVisual} aria-label={"Explore "+project.title}>
    <div className={styles.diagramHeader}><span><Network size={14}/> {active===0?"ENTERPRISE CONNECTIVITY":"CAMPUS CONNECTIVITY"}</span><ArrowUpRight size={16}/></div>
    <div className={styles.diagramNodes}>
     <div className={styles.diagramCore}><Server size={23}/><span>{active===0?"Network switching":"Network / DHCP"}</span></div>
     <div className={styles.diagramConnector}/>
     <div className={styles.diagramBranches}>{(active===0?[{Icon:Monitor,label:"Office endpoints"},{Icon:Wifi,label:"Wireless access"},{Icon:Phone,label:"VoIP phones"}]:[{Icon:Monitor,label:"40+ workstations"},{Icon:Network,label:"200+ affected devices"},{Icon:Wifi,label:"Campus access"}]).map(({Icon,label})=><div key={label}><Icon size={20}/><span>{label}</span></div>)}</div>
    </div>
    <span className={styles.diagramNote}>Illustration of work scope · not a live network diagram</span>
   </Link>}
   <h3>{project.title}</h3><p className={styles.status}>{isEducation?"Business systems · Hosted demo":"Infrastructure operations · Delivered work"}</p>
   <p>{project.oneLine}</p><p className={styles.contribution}>{project.businessValue}</p>
   <div className={styles.actions}><Link href={link} className={styles.primary}>Case study <ArrowRight size={15}/></Link>{project.proof.liveDemo && <a href={project.proof.liveDemo} target="_blank" rel="noopener noreferrer">Try demo <ArrowUpRight size={15}/><span className={styles.sr}> (opens in a new tab)</span></a>}</div>
   {isEducation && <p className={styles.note}>Fictional records · Private source · Active development</p>}
  </article>
  <div className={styles.supporting}>{selections.filter(x=>x.slug!==project.slug).map(x=>{const item=collection.find(p=>p.slug===x.slug);return item?<article key={item.slug}><div><h3><Link href={item.proof.caseStudy || "/portfolio"}>{item.title}</Link></h3><p>{item.oneLine}</p></div><Link href={item.proof.caseStudy || "/portfolio"} aria-label={`Read ${item.title} case study`}><ArrowUpRight size={19}/></Link></article>:null})}</div>
 </section>;
}
