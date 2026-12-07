import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactBand, SectionHeading } from "@/components/founder/FounderSections";
import styles from "@/components/founder/founder.module.css";
export const metadata: Metadata={title:"Engineering Direction",description:"The long-term engineering vision behind Sufrone."};
const priorities=[
 ["Dependable enterprise infrastructure","Build from the fundamentals: connected systems, reliable operations and technology that can be maintained over time."],
 ["Security as an engineering discipline","Integrate identity, access control, protection and recovery into the way systems are designed and operated."],
 ["Practical enterprise solutions","Use mature technologies where they work, and develop new solutions where they solve real operational problems."],
 ["Resilient critical systems","Explore the intersection of digital and physical infrastructure as Sufrone's expertise and opportunities grow. This is a long-term direction, not an existing industrial service."],
];
export default function DirectionPage(){return <article className={styles.page}><header className={styles.subpageHeader}><p className={styles.eyebrow}>FOUNDER PERSPECTIVE / VISION</p><h1>Engineering for resilience.</h1><p className={styles.description}>Technology earns its place when it is reliable, secure and useful. My ambition for Sufrone is to build the infrastructure and systems that make organizations stronger over time.</p><Link href="/sufrone" className={styles.textLink}>Explore the venture <ArrowUpRight size={16}/></Link></header><section className={styles.section}><SectionHeading index="01 / STRATEGIC PRIORITIES" title="A direction, not a checklist."/><div className={styles.ventureItems}>{priorities.map(([title,detail],i)=><article key={title} className={styles.ventureItem}><div><p className={styles.statusText}>0{i+1}</p><h3>{title}</h3></div><p>{detail}</p></article>)}</div></section><ContactBand/></article>;}
