"use client";
import Image from "@/components/ui/ResilientImage";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { type RepositoryShowcase, showcaseArt } from "@/data/repository-showcase";
import { getCardPattern } from "@/lib/design-patterns";
import { staggerChildScale } from "@/lib/motion";
import { cn } from "@/lib/utils";

const disciplineLabels = {software:"Software engineering",enterprise:"Enterprise systems",research:"Applied research",infrastructure:"Infrastructure",security:"Security"};
export default function RepositoryShowcaseCard({item,index}:{item:RepositoryShowcase;index:number}){
 const pattern=getCardPattern(index);
 return <motion.article variants={staggerChildScale} className={cn("group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] shadow-sm transition-shadow hover:shadow-lg",pattern.bgClass)}>
  <div className={cn(pattern.blobClass,"pointer-events-none -z-10")}/>
  <div className="relative flex h-36 items-center justify-center overflow-hidden border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.45)]">
   <Image src={item.image || showcaseArt[item.art]} fallbackSrc={showcaseArt[item.art]} fallbackAlt="Concept illustration" alt={item.image ? "MiniDB SQL console screenshot from the public repository" : ""} fill unoptimized={!!item.image} sizes="(max-width: 640px) 95vw, (max-width: 1280px) 48vw, 33vw" className={cn("transition-transform duration-300 group-hover:scale-[1.03]",item.image?"object-cover object-top":"object-contain p-4")}/>
   <span className="absolute bottom-2 right-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.94)] px-2 py-1 text-[10px] font-semibold">{item.image?"Project preview":"Concept illustration"}</span>
  </div>
  <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
   <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-[hsl(var(--accent)/0.1)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">{disciplineLabels[item.discipline]}</span><span className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))]">{item.label}</span></div>
   <h4 className="text-lg font-black tracking-tight">{item.title}</h4>
   <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{item.description}</p>
   <p className="text-xs leading-relaxed">{item.detail}</p>
   <div className="flex flex-wrap gap-1.5 py-2">{item.stack.map(tech=><span key={tech} className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.55)] px-2 py-1 text-[10px] font-semibold">{tech}</span>)}</div>
   <div className="mt-auto flex flex-wrap gap-2 pt-2">{item.companyUrl && <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[hsl(var(--primary))] px-3 py-2 text-xs font-bold text-[hsl(var(--primary-foreground))]">Visit Sufrone <ArrowUpRight size={13}/></a>}<a href={"https://github.com/ambooka/"+item.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.8)] px-3 py-2 text-xs font-bold"><Github size={15}/> Source <ArrowUpRight size={13}/></a>{item.related?.map(link=><a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold">{link.label} <ArrowUpRight size={13}/></a>)}</div>
  </div>
 </motion.article>;
}
