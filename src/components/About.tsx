"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Loader2, MapPin, Building2 } from "lucide-react";
import Image from "next/image";
import styles from "./portfolio-home.module.css";
import Link from "next/link";
import { supabase } from "@/integrations/supabase/client";
import GitHubStatsWidget from "@/components/widgets/GitHubStatsWidget";
import FeaturedWorkWidget from "@/components/widgets/FeaturedWorkWidget";
import type { Project } from "@/types/portfolio";
import EngineeringBentoGrid from "@/components/widgets/EngineeringBentoGrid";
import ProfileWidget from "@/components/widgets/ProfileWidget";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import AnimatedPage from "@/components/AnimatedPage";
import { getCardPattern } from "@/lib/design-patterns";
import {
  PROFESSIONAL_SCOPE,
  FOUNDER_TITLE,
} from "@/data/professional-profile";
import {
  fadeUp,
  staggerContainer,
  staggerChildScale,
  scrollRevealTransition,
  defaultViewport,
} from "@/lib/motion";

// --- Interfaces (from original file) ---
interface Testimonial {
  id: string;
  name: string;
  avatar_url: string | null;
  text: string;
  date: string;
  is_featured: boolean;
  display_order: number;
}

interface AboutContent {
  id: string;
  section_key: string;
  title: string | null;
  content: string;
  icon: string | null;
  badge: string | null;
  tags?: string[];
  competencies?: string[];
  proof_of_work?: { label: string; url: string };
  display_order: number;
  is_active: boolean;
}

interface PersonalInfo {
  full_name: string;
  title: string;
  avatar_url: string | null;
  about_text: string | null;
  expertise: AboutContent[] | null;
  kpi_stats: KpiStats | null;
}

interface KpiStats {
  years_experience?: string;
  current_phase?: string;
  tagline?: string;
  headline?: string;
  role?: string;
  focus?: string;
  project_count?: number;
  expertise_breakdown?: {
    software?: number;
    infrastructure?: number;
    data?: number;
    ml_ai?: number;
  };
}

interface Technology {
  id: string;
  name: string;
  logo_url: string;
  category: string;
  display_order: number;
}

interface BuildArea {
  id: string;
  section: string;
  title: string;
  subtitle: string | null;
  content: string;
  metadata: unknown;
  display_order: number | null;
}

interface ProofStat {
  label: string;
  value: string;
  display_order: number | null;
}

interface GitHubStatsData {
  totalRepos: number;
  totalStars: number;
  followers: number;
  publicRepos: number;
  topLanguages: Array<{
    name: string;
    count: number;
    color: string;
    logo?: string;
  }>;
}

interface AboutProps {
  isActive?: boolean;
  onOpenResume?: () => void;
  initialData?: {
    personalInfo?: PersonalInfo;
    skills?: Technology[];
    testimonials?: Testimonial[];
    technologies?: Technology[];
    githubStats?: GitHubStatsData;
    projectCount?: number;
    caseStudyCount?: number;
    buildAreas?: BuildArea[];
    proofStats?: ProofStat[];
    featuredProjects?: Project[];
  };
}

// --- Main Component ---
export default function About({
  isActive = false,
  onOpenResume,
  initialData,
}: AboutProps) {
  const [loading, setLoading] = useState(!initialData);

  const [showActivity, setShowActivity] = useState(false);
  const [, setKpiStats] = useState<KpiStats>({
    years_experience:
      initialData?.personalInfo?.kpi_stats?.years_experience || "3+",
    expertise_breakdown: initialData?.personalInfo?.kpi_stats
      ?.expertise_breakdown || {
      software: 40,
      infrastructure: 35,
      data: 10,
      ml_ai: 15,
    },
  });
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo | null>(
    initialData?.personalInfo || null,
  );

  const buildAreaContent = initialData?.buildAreas || [];

  useEffect(() => {
    if (!initialData) {
      fetchAboutData();
    }
  }, [initialData]);

  const fetchAboutData = async () => {
    try {
      setLoading(true);

      const personalInfoResult = await supabase
        .from("personal_info")
        .select("*")
        .single();

      if (personalInfoResult.data) {
        const info = personalInfoResult.data as unknown as PersonalInfo;
        setPersonalInfo(info);
        if (info.kpi_stats && !Array.isArray(info.kpi_stats)) {
          setKpiStats((prev) => ({
            ...prev,
            ...(info.kpi_stats as unknown as KpiStats),
          }));
        }
      }

    } catch (error) {
      console.error("Error fetching about data:", error);
    } finally {
      setLoading(false);
    }
  };

  const openResumeFromCta = () => {
    if (onOpenResume) {
      onOpenResume();
      return;
    }
    window.dispatchEvent(new CustomEvent("open-resume-modal"));
  };

  if (loading) {
    return (
      <article
        className={cn(
          "flex flex-col items-center justify-center min-h-[300px] gap-3",
          isActive ? "block" : "hidden",
        )}
      >
        <Loader2 size={40} className="animate-spin text-[hsl(var(--accent))]" />
        <p className="text-[hsl(var(--muted-foreground))]">Loading...</p>
      </article>
    );
  }

  return (
    <AnimatedPage>
      <article
        className={cn(
          "w-full max-w-full m-0 p-0",
          isActive ? "block" : "hidden",
        )}
        data-page="about"
      >
        <div className={styles.home}>
          <section className={styles.hero} aria-labelledby="home-title" data-testid="founder-hero">
            <div className={styles.heroCopy}>
              <div className={styles.eyebrow}><span className={styles.dot} /> Independent engineering · Nairobi, Kenya</div>
              <h1 id="home-title">Building software.<br /><em>Connecting systems.</em></h1>
              <p className={styles.identity}>{personalInfo?.full_name || "Msah Ambooka Abdulrahman"}</p>
              <p className={styles.role}>{FOUNDER_TITLE} at <a href="https://sufrone.com">Sufrone</a></p>
              <p className={styles.intro}>{PROFESSIONAL_SCOPE} From product development to the infrastructure that keeps businesses running.</p>
              <div className={styles.actions}>
                <Link href="#selected-work" className={styles.primary}>Explore my work <ArrowUpRight size={17} aria-hidden="true" /></Link>
                <Link href="/resume" className={styles.secondary}><FileText size={17} aria-hidden="true" /> View CV</Link>
              </div>
              <div className={styles.specialties}><span>Software engineering</span><span>ERPNext / Frappe</span><span>Systems integration</span></div>
            </div>
            <div className={styles.heroAside}>
              <div className={styles.portrait}>
                <Image src="/assets/images/my-avatar.jpg" alt="Portfolio owner's portrait" fill priority sizes="(max-width: 767px) 90vw, 360px" className={styles.portraitImage} />
                <div className={styles.portraitCaption}><span><MapPin size={14} aria-hidden="true" /> Nairobi, Kenya</span><span>Engineering &amp; entrepreneurship</span></div>
              </div>
              <a href="https://sufrone.com" className={styles.company}><span className={styles.companyIcon}><Building2 size={22} /></span><span><strong>Sufrone</strong><small>Independent software &amp; systems integration</small></span><ArrowUpRight size={18} /></a>
            </div>
          </section>
          <section className={styles.impact} aria-label="Engineering impact">
            {[
              { label: "Monthly payment volume supported", value: "KES 1M+", slug: "mpesa-payment-integration-library" },
              { label: "Field workers supported", value: "300+", slug: "hebatullah-erpnext-implementation" },
              { label: "Workstations configured", value: "40+", slug: "mmust-lab-network-support" },
            ].map(item => <Link key={item.slug} href={"/case-studies/" + item.slug} className={styles.impactItem}><span className={styles.impactNumber}>{item.value}</span><span>{item.label}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>)}
          </section>
          <div id="selected-work" className={styles.anchor}><FeaturedWorkWidget projects={initialData?.featuredProjects} /></div>
          <div className="dashboard-grid grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" data-testid="dashboard-grid">
            <div className="min-w-0"><ProfileWidget personalInfo={personalInfo} onOpenResume={onOpenResume} /></div>
          {/* 4. Expertise Section (What I Build) */}
          <motion.section
            className={cn(
              "relative overflow-hidden p-6 lg:p-7 rounded-2xl",
              "border border-[hsl(var(--border))]",
              "bg-[hsl(var(--card))/0.8] backdrop-blur-xl",
              "shadow-sm text-left",
            )}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            transition={scrollRevealTransition}
          >
            {/* Corner glow */}
            <div className="absolute -bottom-[20%] -left-[10%] w-[40%] h-[140%] rounded-full bg-[radial-gradient(circle,hsl(var(--secondary)/0.06),transparent_55%)] pointer-events-none" />

            <h2 className="text-[clamp(1.25rem,2.8vw,1.7rem)] font-extrabold text-[hsl(var(--foreground))] tracking-[-0.03em] mb-1.5">
              What I Build
            </h2>
            <p className="max-w-[72ch] text-[0.88rem] leading-relaxed text-[hsl(var(--muted-foreground))] mb-5">
              Delivered full-stack products, backend integrations, business
              systems, and dependable IT infrastructure.
            </p>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
            >
              {[
                {
                  phase: "Software delivery",
                  title: "Full-Stack Product Engineering",
                  desc: "Next.js and React interfaces, TypeScript application logic, Supabase-backed content, admin workflows, and end-to-end testing.",
                  tags: ["Next.js", "TypeScript", "Playwright"],
                  iconBase:
                    "text-[hsl(var(--accent))] bg-[hsl(var(--accent))/0.1]",
                  iconSvg: (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  ),
                },
                {
                  phase: "Professional experience",
                  title: "Business Systems & ERP",
                  desc: "ERPNext implementation, business-process design, procurement workflows, accounting setup, inventory operations, and CMS enablement.",
                  tags: ["ERPNext", "Process Design", "CMS"],
                  iconBase:
                    "text-[hsl(var(--secondary))] bg-[hsl(var(--secondary))/0.1]",
                  iconSvg: (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                    </svg>
                  ),
                },
                {
                  phase: "Production delivery",
                  title: "Backend APIs & Integrations",
                  desc: "REST API development, PostgreSQL-backed services, M-Pesa Daraja payment flows, webhook validation, retries, and asynchronous processing.",
                  tags: ["Node.js", "REST APIs", "PostgreSQL"],
                  iconBase: "text-[hsl(192_82%_37%)] bg-[hsl(192_82%_37%)/0.1]",
                  iconSvg: (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  ),
                },
                {
                  phase: "Professional experience",
                  title: "IT Infrastructure & Support",
                  desc: "Windows Server, Active Directory, networking, VoIP, CCTV, biometric systems, workstation deployment, and end-user support.",
                  tags: ["Windows Server", "Networking", "Active Directory"],
                  iconBase:
                    "text-[hsl(var(--accent))] bg-[hsl(var(--accent))/0.15]",
                  iconSvg: (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2a4 4 0 0 0-4 4c0 1.5.8 2.8 2 3.5V11a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V9.5c1.2-.7 2-2 2-3.5a4 4 0 0 0-4-4Z" />
                      <path d="M8 14v.5" />
                      <path d="M16 14v.5" />
                      <path d="M12 14v8" />
                      <path d="M8 18h8" />
                    </svg>
                  ),
                },
              ].map((card, i) => {
                const dynamicContent = buildAreaContent[i];
                const metadata =
                  dynamicContent?.metadata &&
                  typeof dynamicContent.metadata === "object" &&
                  !Array.isArray(dynamicContent.metadata)
                    ? (dynamicContent.metadata as { tags?: unknown })
                    : undefined;
                const tags = Array.isArray(metadata?.tags)
                  ? metadata.tags.filter(
                      (tag): tag is string => typeof tag === "string",
                    )
                  : card.tags;
                const pattern = getCardPattern(i);
                return (
                  <motion.div
                    key={i}
                    variants={staggerChildScale}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl p-5 border border-[hsl(var(--border))]",
                      pattern.bgClass,
                      "shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[hsl(var(--accent))/0.2]",
                    )}
                  >
                    <div
                      className={cn(
                        pattern.blobClass,
                        "z-0 pointer-events-none",
                      )}
                    />
                    {/* Edge highlight on hover */}
                    <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[hsl(var(--accent))] to-[hsl(var(--secondary))] opacity-0 transition-opacity group-hover:opacity-100 z-10" />

                    <div
                      className={cn(
                        "relative w-11 h-11 rounded-xl flex items-center justify-center mb-3 z-10",
                        card.iconBase,
                      )}
                    >
                      {card.iconSvg}
                    </div>

                    <span className="absolute top-4 right-4 text-[0.58rem] font-bold px-2 py-1 bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] rounded-md">
                      {dynamicContent?.subtitle || card.phase}
                    </span>

                    <h3 className="text-base font-bold text-[hsl(var(--foreground))] mb-1.5">
                      {dynamicContent?.title || card.title}
                    </h3>
                    <p className="text-[0.82rem] leading-relaxed text-[hsl(var(--muted-foreground))] mb-3">
                      {dynamicContent?.content || card.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[0.64rem] font-semibold px-2 py-1 rounded-lg bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] transition-colors group-hover:bg-[hsl(var(--accent))/0.1] group-hover:text-[hsl(var(--accent))]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.section>

          </div>
          <EngineeringBentoGrid skills={initialData?.technologies} proofStats={initialData?.proofStats} />
          <section className={styles.explore} aria-labelledby="explore-heading">
            <div><p className={styles.eyebrow}>Beyond the portfolio</p><h2 id="explore-heading">Ideas, experiments &amp; ongoing learning</h2></div>
            <div className={styles.exploreLinks}>
              <Link href="/blog"><span><strong>Technical writing</strong><small>Engineering notes and insights</small></span><ArrowUpRight size={18} /></Link>
              <Link href="/nexus-log"><span><strong>Nexus Log</strong><small>Learning roadmap and technical practice</small></span><ArrowUpRight size={18} /></Link>
              <Link href="/case-studies"><span><strong>Case studies</strong><small>Architecture and implementation decisions</small></span><ArrowUpRight size={18} /></Link>
            </div>
          </section>
          {/* 6. Compact CTA */}
          <motion.section
            className={cn(
              "relative overflow-hidden rounded-2xl p-5 lg:p-6 lg:flex lg:items-center lg:justify-between gap-4",
              "border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.8] backdrop-blur-xl shadow-md",
            )}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            transition={scrollRevealTransition}
          >
            {/* Top border highlight */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))]" />

            <div className="min-w-0 mb-4 lg:mb-0">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-full",
                  "border border-[hsl(var(--accent))/0.22] bg-[hsl(var(--accent))/0.1]",
                  "text-[hsl(var(--accent))] text-[0.66rem] font-extrabold uppercase tracking-widest",
                )}
              >
                Open for opportunities
              </span>
              <h3 className="mt-2.5 mb-1.5 text-[clamp(1rem,2.2vw,1.3rem)] font-extrabold tracking-[-0.025em] text-[hsl(var(--foreground))] leading-tight">
                Let&apos;s build reliable software and business systems.
              </h3>
              <p className="text-[0.86rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                If you need practical engineering with strong ownership,
                I&apos;m available for selective collaborations and full-time
                roles.
              </p>
            </div>

            <div className="flex w-full flex-wrap gap-2.5 shrink-0 lg:w-auto">
              <Button
                className="w-full rounded-xl px-5 h-10 font-extrabold tracking-widest uppercase text-[0.74rem] shadow-sm bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent))/0.9] sm:w-auto"
                onClick={openResumeFromCta}
              >
                Open Resume
              </Button>
              <Button
                variant="outline"
                className="w-full rounded-xl px-5 h-10 font-extrabold tracking-widest uppercase text-[0.74rem] bg-[hsl(var(--muted))/0.5] sm:w-auto"
                asChild
              >
                <a href="/contact">Contact Me</a>
              </Button>
            </div>
          </motion.section>

          {/* 7. GitHub Activity */}
          <motion.section
            className="min-w-0"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            transition={scrollRevealTransition}
          >
            <details onToggle={event => setShowActivity(event.currentTarget.open)} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.8] p-4">
              <summary className="cursor-pointer text-sm font-semibold">GitHub activity &amp; engineering archive</summary>
              {showActivity && <div className="mt-4"><GitHubStatsWidget fullWidth initialStats={initialData?.githubStats} /></div>}
            </details>
          </motion.section>
        </div>
      </article>
    </AnimatedPage>
  );
}
