"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Server, ShieldCheck, Network, Cloud } from "lucide-react";
import { fadeUp, defaultViewport, scrollRevealTransition } from "@/lib/motion";
import { getCardPattern } from "@/lib/design-patterns";
import { cn } from "@/lib/utils";

const pillars = [
 { title:"Infrastructure", detail:"Networks · Systems", Icon: Server },
 { title:"Security", detail:"Identity · Resilience", Icon: ShieldCheck },
 { title:"Cloud", detail:"Hosting · Platforms", Icon: Cloud },
 { title:"Integration", detail:"Enterprise systems", Icon: Network },
];
export default function FounderVentureWidget() {
 const pattern = getCardPattern(1);
 return <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={defaultViewport} transition={scrollRevealTransition} aria-labelledby="founder-venture" className={cn("group relative isolate overflow-hidden rounded-2xl border border-[hsl(var(--border))] p-5 shadow-md sm:p-6 lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:items-center", pattern.bgClass)}>
   <div className={cn(pattern.blobClass,"pointer-events-none -z-10")} />
   <div className="relative min-w-0">
     <div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-lg border border-[hsl(var(--accent)/0.25)] bg-[hsl(var(--accent)/0.1)] px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-[hsl(var(--foreground))]">Founder / The venture</span><span className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Independent technology practice</span></div>
     <h2 id="founder-venture" className="text-3xl font-black tracking-tight text-[hsl(var(--foreground))] sm:text-4xl">SUFRONE<span className="text-[hsl(var(--accent))]">.</span></h2>
     <p className="mt-2 text-base font-bold text-[hsl(var(--foreground))]">Building dependable enterprise technology.</p>
     <p className="mt-2 max-w-xl text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">From self-hosted services and business systems to secure infrastructure. Sufrone is the practical foundation of my work in systems engineering, cybersecurity and operational resilience.</p>
     <div className="mt-4 flex flex-wrap gap-2"><Link href="/sufrone" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-4 text-xs font-bold text-[hsl(var(--primary-foreground))] shadow-sm transition hover:-translate-y-0.5">Explore Sufrone <ArrowRight size={15}/></Link><Link href="/direction" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.7)] px-4 text-xs font-bold transition hover:-translate-y-0.5">Engineering direction <ArrowUpRight size={15}/></Link></div>
   </div>
   <div className="relative mt-5 grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-center gap-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.55)] p-3 shadow-sm backdrop-blur-md lg:mt-0 sm:p-4">
      <div className="relative flex min-w-0 flex-col items-center justify-center text-center">
       <div className="pointer-events-none absolute inset-3 rounded-full bg-[hsl(var(--accent)/0.12)] blur-2xl"/>
       <Image src="/icons/3d/cloud-server.png" alt="" width={160} height={160} className="relative h-auto w-full max-w-[140px] object-contain" />
       <span className="relative text-[9px] font-extrabold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">Systems approach</span>
      </div>
      <div className="grid gap-2">{pillars.map(({title,detail,Icon})=><div key={title} className="flex min-w-0 items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.85)] p-2 shadow-sm"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[hsl(var(--accent)/0.12)] text-[hsl(var(--accent))]"><Icon size={17}/></span><div className="min-w-0"><p className="text-xs font-extrabold leading-tight">{title}</p><p className="mt-0.5 text-[10px] leading-tight text-[hsl(var(--muted-foreground))]">{detail}</p></div></div>)}</div>
   </div>
 </motion.section>;
}
