"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Building2, Compass, Globe2, Mail, Network, ShieldCheck, Server, GraduationCap, BookOpen, MapPin, Handshake, Layers3, Code2 } from "lucide-react";
import { fadeUp, staggerContainer, staggerChild, scrollRevealTransition, defaultViewport } from "@/lib/motion";
import AnimatedPage from "@/components/AnimatedPage";
import styles from "./overview.module.css";

export type FounderPost = { title: string; slug: string; published_at: string | null; category: string | null };
import { SUFRONE_LINKS } from "@/data/sufrone-links";

const initiatives = [
 { name: "Infrastructure & hosting", status: "Existing work", description: "The operational foundation: Linux hosting, networks and dependable service delivery.", image: "/icons/3d/cloud-server.svg", icon: Server, href: SUFRONE_LINKS.infrastructure },
 { name: "Mail infrastructure", status: "Self-hosted systems", description: "Independent business email infrastructure, delivery and service administration.", image: "/icons/3d/data-flow.svg", icon: Mail, href: SUFRONE_LINKS.mail },
 { name: "Sufrone Education", status: "Hosted demonstration", description: "Custom applications, APIs and role-aware workflows for connected school operations.", image: "/images/education/school-erp.png", icon: GraduationCap, href: SUFRONE_LINKS.education },
];
const principles = [
 { title:"Reliability over complexity", Icon:Layers3, text:"Choose systems that can be operated, maintained and recovered." },
 { title:"Security by design", Icon:ShieldCheck, text:"Treat identity, trust and resilience as part of engineering, not afterthoughts." },
 { title:"Build around real needs", Icon:Network, text:"Connect technology decisions to the people and organizations they serve." },
];
const formatDate = (date: string | null) => date ? new Intl.DateTimeFormat("en", {month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(date)) : "";

export default function FounderOverview({posts}: {posts: FounderPost[]}) {
 const reduced = useReducedMotion();
 const entrance = reduced ? undefined : staggerChild;
 const reveal = reduced ? {} : {variants:fadeUp,initial:"hidden",whileInView:"visible",viewport:defaultViewport,transition:scrollRevealTransition};
 return <AnimatedPage><article className={styles.overview} data-page="about">
  <motion.div className={styles.heroGrid} variants={reduced ? undefined : staggerContainer} initial={reduced ? false : "hidden"} animate="visible">
   <motion.section className={styles.hero} variants={entrance} aria-labelledby="founder-name">
     <div className={styles.heroCopy}>
      <div className={styles.kicker}><span className={styles.signal}/> FOUNDER &amp; CHIEF SYSTEMS ARCHITECT</div>
      <h1 id="founder-name">Abdulrahman<br/>Ambooka Msah<span>.</span></h1>
      <p className={styles.heroLead}>I build systems with a purpose.</p>
      <p className={styles.body}>I founded <Link href="/sufrone">Sufrone</Link> to build technology that organizations can depend on. With a background in software engineering and enterprise IT, my focus is secure infrastructure, resilient systems and practical business technology.</p>
      <div className={styles.actions}><Link className={styles.primary} href="/sufrone">Explore my venture <ArrowUpRight size={17}/></Link><Link className={styles.secondary} href="/about">My story <ArrowRight size={16}/></Link></div>
      <div className={styles.meta}><MapPin size={14}/> Nairobi, Kenya <span className={styles.metaDivider}/> <Globe2 size={14}/> Building with a global outlook</div>
     </div>
     <div className={styles.portraitWrap}>
       <div className={styles.portrait}><Image src="/assets/images/profile-photo.jpg" alt="Abdulrahman Ambooka Msah" fill sizes="(max-width: 650px) 75vw, (max-width: 1000px) 30vw, 300px" priority/></div>
       <div className={styles.portraitLabel}><span className={styles.signal}/> Founder, Sufrone</div>
     </div>
   </motion.section>
   <motion.section className={styles.vision} variants={entrance}>
    <div className={styles.cardTop}><span className={styles.iconBox}><Compass size={22}/></span><span className={styles.kicker}>THE DIRECTION</span></div>
    <div><h2>Secure systems.<br/>Lasting impact.</h2><p className={styles.body}>A long-term vision for dependable digital infrastructure, with security and resilience at its core.</p></div>
    <Image src="/icons/3d/neural-network.svg" alt="" width={160} height={160} className={styles.visionArt}/>
    <Link href="/direction" className={styles.inlineLink}>What I believe in <ArrowUpRight size={16}/></Link>
   </motion.section>
  </motion.div>

  <motion.section {...reveal} className={styles.venture} aria-labelledby="venture-title">
   <div className={styles.ventureContent}>
    <div className={styles.kicker}><Building2 size={15}/> THE VENTURE · EST. 2026</div>
    <h2 id="venture-title" className={styles.wordmark}>SUFRONE<span>.</span></h2>
    <p className={styles.ventureLead}>Enterprise technology, engineered to endure.</p>
    <p className={styles.ventureBody}>An independent technology practice bringing software, infrastructure and security together. Building on hosted services and business applications, with a focus on dependable platforms and real operational needs.</p>
    <div className={styles.actions}><Link className={styles.ventureButton} href="/sufrone">Inside Sufrone <ArrowRight size={17}/></Link><a className={styles.ventureLink} href="https://sufrone.com" target="_blank" rel="noopener noreferrer">Company website <ArrowUpRight size={16}/></a></div>
   </div>
   <div className={styles.ecosystem} aria-label="Sufrone engineering concept">
    <div className={styles.ecosystemCaption}><span>THE ENGINEERING CONCEPT</span><span>01 — 03</span></div>
    <div className={styles.ecosystemCenter}><Image src="/icons/3d/cloud-server.svg" alt="" width={128} height={128}/><div><strong>Enterprise systems</strong><span>Connected by design</span></div></div>
    <div className={styles.ecosystemStem}/>
    <div className={styles.ecosystemNodes}>{[{name:"Infrastructure",Icon:Server},{name:"Security",Icon:ShieldCheck},{name:"Integration",Icon:Network}].map(({name,Icon})=><div key={name}><Icon size={22}/><span>{name}</span></div>)}</div>
    <p>Strategic focus · not a live service map</p>
   </div>
  </motion.section>

  <motion.section {...reveal} className={styles.section} aria-labelledby="initiatives-heading">
   <div className={styles.sectionHeader}><div><p className={styles.kicker}>01 / BUILDING</p><h2 id="initiatives-heading">What I'm building</h2><p className={styles.body}>Sufrone initiatives grounded in practical work.</p></div><Link href="/sufrone" className={styles.inlineLink}>Explore the venture <ArrowUpRight size={16}/></Link></div>
   <div className={styles.initiativeGrid}>{initiatives.map(({name,status,description,image,icon:Icon,href},i)=><motion.article key={name} className={styles.initiative} whileHover={reduced?undefined:{y:-4}}><a href={href} target="_blank" rel="noopener noreferrer" className={styles.initiativeLink}><div className={`${styles.initiativeArt} ${i===2?styles.screenshot:""}`}><Image src={image} alt={i===2?"Sufrone Education hosted demonstration screen":""} fill sizes="(max-width: 650px) 90vw, 31vw"/><span className={styles.artIcon}><Icon size={18}/></span><span className={styles.artArrow}><ArrowUpRight size={19}/></span></div><div className={styles.initiativeCopy}><p className={styles.status}>{status}</p><h3>{name}</h3><p className={styles.body}>{description}</p></div></a></motion.article>)}</div>
  </motion.section>

  <motion.div {...reveal} className={styles.lowerGrid}>
   <section className={styles.philosophy} aria-labelledby="philosophy-heading"><div className={styles.sectionHeader}><div><p className={styles.kicker}>02 / PHILOSOPHY</p><h2 id="philosophy-heading">How I approach engineering.</h2></div><span className={styles.iconBox}><ShieldCheck size={23}/></span></div><div className={styles.principleList}>{principles.map(({title,Icon,text})=><div key={title}><span className={styles.iconBox}><Icon size={19}/></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
   <section className={styles.perspectives} aria-labelledby="perspectives-heading"><div className={styles.sectionHeader}><div><p className={styles.kicker}>03 / PERSPECTIVES</p><h2 id="perspectives-heading">Ideas &amp; observations.</h2></div><span className={styles.iconBox}><BookOpen size={23}/></span></div><p className={styles.body}>Notes on technology, engineering and the systems behind everyday operations.</p>{posts.length>0?<div className={styles.postList}>{posts.map(post=><Link key={post.slug} href={`/blog/${post.slug}`}><div><span>{formatDate(post.published_at)}{post.category?` · ${post.category}`:""}</span><h3>{post.title}</h3></div><ArrowUpRight size={17}/></Link>)}</div>:<div className={styles.emptyNotes}>Explore the writing archive for published notes.</div>}<Link href="/blog" className={styles.inlineLink}>Read perspectives <ArrowRight size={16}/></Link></section>
  </motion.div>

  <motion.div {...reveal} className={styles.bottomGrid}>
   <section className={styles.background}><div className={styles.cardTop}><span className={styles.iconBox}><Network size={21}/></span><span className={styles.kicker}>04 / EXPERIENCE</span></div><h2>Grounded in real systems.</h2><p className={styles.body}>My work spans the full lifecycle: designing applications, integrating services, and operating the infrastructure they depend on.</p><div className={styles.engineeringLinks} aria-label="Selected software engineering projects">{[{title:"M-Pesa payment integration",type:"Backend & APIs",href:"/case-studies/mpesa-payment-integration-library"},{title:"Computer vision surveillance",type:"Applied research",href:"/case-studies/computer-vision-surveillance-system"},{title:"MiniDB",type:"Database engine & SQL tooling",href:"/portfolio?discipline=software&project=minidb#engineering-work"}].map(item=><Link key={item.href} href={item.href}><Code2 size={15}/><span>{item.title}<small>{item.type}</small></span><ArrowUpRight size={15}/></Link>)}</div><div className={styles.actions}><Link href="/portfolio?discipline=software#engineering-work" className={styles.inlineLink}>Explore software projects <ArrowUpRight size={16}/></Link><Link href="/about" className={styles.inlineLink}>Professional background <ArrowRight size={16}/></Link></div></section>
   <section className={styles.collaboration}><div className={styles.cardTop}><span className={styles.iconBox}><Handshake size={22}/></span><span className={styles.kicker}>05 / CONNECT</span></div><h2>Let's build something meaningful.</h2><p className={styles.body}>Open to conversations about enterprise technology, secure infrastructure and thoughtful partnerships.</p><Link href="/contact" className={styles.primary}>Start a conversation <ArrowUpRight size={17}/></Link></section>
  </motion.div>
 </article></AnimatedPage>;
}
