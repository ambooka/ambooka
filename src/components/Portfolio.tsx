"use client";

import SufroneShowcase from "@/components/SufroneShowcase";
import { statusLegend, categoryLabels } from "@/data/professional-projects";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { GitHubService, GitHubRepo } from "../services/github";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ExternalLink,
  Github,
  EyeIcon,
  Star,
  Search,
  ChevronLeft,
  ChevronRight,
  Lock,
  Code,
  ArrowUpRight,
  X,
  CheckCircle2,
} from "lucide-react";
import { fetchProjectReadme } from "@/app/actions/github";
import { cn } from "@/lib/utils";
import AnimatedPage from "@/components/AnimatedPage";
import { getCardPattern } from "@/lib/design-patterns";
import type { Project as FeaturedProject } from "@/types/portfolio";
import {
  fadeUp,
  staggerContainer,
  staggerChildScale,
  scrollRevealTransition,
} from "@/lib/motion";

// --- Constants & Config ---

const LOGO_MAP: Record<string, string> = {
  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Go: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "C++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  Ruby: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
  Swift:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
  Kotlin:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  Rust: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg",
  Docker:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  Kubernetes:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
  React:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Vue: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  Angular:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  Sass: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  PostgreSQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  MySQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  Redis:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  GraphQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
  Unity:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
};

const defaultGithubConfig = {
  username: "ambooka",
  featuredThreshold: 5,
  maxRepos: 100,
  sortBy: "updated" as const,
};

const getProjectImage = (repo: GitHubRepo): string => {
  return `https://opengraph.githubassets.com/1/${repo.owner?.login}/${repo.name}`;
};

// --- Portfolio Component ---

interface Project {
  id: number | string;
  category: string;
  title: string;
  image: string;
  url: string;
  description: string;
  stars: number;
  language: string;
  isPrivate?: boolean;
  ownerLogin?: string;
  homepage?: string | null;
  isFeatured?: boolean;
  updatedAt?: string;
}

interface PortfolioProps {
  isActive?: boolean;
  github?: {
    username: string;
    token?: string;
    featuredThreshold: number;
    maxRepos: number;
    sortBy: "updated" | "stars" | "created";
  };
  initialProjects?: Project[];
  featuredProjects?: FeaturedProject[];
  allProjects?: FeaturedProject[];
}

const FEATURED_LIMIT = 6;

const evidenceLabels: Array<
  [keyof FeaturedProject["engineeringEvidence"], string]
> = [
  ["deployed", "Deployed"],
  ["tests", "Tests"],
  ["ci", "CI"],
  ["docker", "Docker"],
  ["databaseMigrations", "Migrations"],
  ["monitoring", "Monitoring"],
  ["docs", "Docs"],
];

export default function Portfolio({
  isActive = false,
  github = defaultGithubConfig,
  initialProjects,
  featuredProjects = [],
  allProjects = [],
}: PortfolioProps) {
  const [filter, setFilter] = useState("all");
  const [workFilter, setWorkFilter] = useState("all");
  const [loading, setLoading] = useState(!initialProjects);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PROJECTS_PER_PAGE = 12;

  const [projects, setProjects] = useState<Array<Project>>(
    initialProjects || [],
  );

  // README state
  const [popupLoading, setPopupLoading] = useState(false);
  const [popupError, setPopupError] = useState<string | null>(null);
  const [popupContent, setPopupContent] = useState<string | null>(null);
  const [popupRepo, setPopupRepo] = useState<Project | null>(null);

  useEffect(() => {
    if (initialProjects) return;

    const fetchProjects = async () => {
      setLoading(true);
      try {
        const githubService = new GitHubService(github.token);
        const repos = await githubService.getRepositories(github.username, {
          maxRepos: github.maxRepos,
          sortBy: github.sortBy,
          includePrivate: false,
        });

        const mappedProjects = repos.map((repo) => ({
          id: repo.id,
          category: repo.language?.toLowerCase() || "other",
          title: repo.name,
          image: getProjectImage(repo),
          url: repo.html_url,
          description: repo.description || "",
          stars: repo.stargazers_count,
          language: repo.language || "Other",
          isPrivate: !!repo.private,
          ownerLogin: repo.owner?.login,
          homepage: repo.homepage,
          isFeatured:
            repo.stargazers_count >= github.featuredThreshold ||
            !!repo.homepage,
          updatedAt: repo.pushed_at || repo.updated_at,
        }));

        mappedProjects.sort((a, b) => {
          const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
          const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
          return dateB - dateA;
        });

        setProjects(mappedProjects);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
        setError("Failed to load projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [github, initialProjects]);

  const openProject = async (repo: Project) => {
    setPopupRepo(repo);
    setPopupError(null);
    setPopupContent(null);
    setPopupLoading(true);

    try {
      const owner = repo.ownerLogin || github.username;
      const result = await fetchProjectReadme(owner, repo.title);

      if (result.error) {
        setPopupError(result.error);
      } else {
        setPopupContent(result.content || "No README found.");
      }
    } catch {
      setPopupError("Could not load README.");
    } finally {
      setPopupLoading(false);
    }
  };

  const filteredProjects = useMemo(() => {
    let result = projects;
    if (filter !== "all") {
      result = result.filter((p) => p.category === filter.toLowerCase());
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.language.toLowerCase().includes(q),
      );
    }
    return result;
  }, [projects, filter, searchQuery]);

  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);

  const otherProjects = allProjects.filter(project => project.slug !== "sufrone-education" && !featuredProjects.some(featured => featured.featured && featured.slug === project.slug));
  const visibleFeaturedProjects = featuredProjects
    .filter((project) => project.featured && project.slug !== "sufrone-education")
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, FEATURED_LIMIT);
  const workCategories = Array.from(new Set(otherProjects.map(project => project.category)));
  const filteredWork = otherProjects.filter(project => workFilter === "all" || project.category === workFilter);

  const filterOptions = [
    { value: "all", label: "All" },
    ...Array.from(new Set(projects.map((p) => p.language)))
      .filter(Boolean)
      .map((lang) => ({
        value: lang.toLowerCase(),
        label: lang,
      })),
  ];

  return (
    <AnimatedPage>
      <article
        className={cn(
          "w-full max-w-full m-0 p-0",
          isActive ? "block" : "hidden",
        )}
        data-page="portfolio"
      >
        <motion.header
          className="mb-8 rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.9] p-6 md:p-10"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={scrollRevealTransition}
        >
          <h1 className="text-3xl font-extrabold text-[hsl(var(--foreground))] tracking-[-0.03em] relative inline-block pb-3">
            Selected engineering work
            <div className="absolute bottom-0 left-0 w-10 h-1 rounded-full bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))]" />
          </h1>
          <p className="mt-4 text-[0.94rem] leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[600px]">
            Selected development and implementation work with clear business context,
            implementation details, and verifiable outcomes.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">{[{href:"#featured-work-title",label:"Case studies"},{href:"#projects-title",label:"Project collection"},{href:"#repo-archive-title",label:"GitHub archive"}].filter(item => item.href !== "#projects-title" || otherProjects.length > 0).filter(item => item.href !== "#featured-work-title" || visibleFeaturedProjects.length > 0).filter(item => item.href !== "#repo-archive-title" || projects.length > 0).map(item => <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.4] px-4 text-sm font-semibold">{item.label}<ArrowUpRight size={14}/></a>)}</div>
        </motion.header>

        <SufroneShowcase />

        {visibleFeaturedProjects.length > 0 && (
          <section className="mb-14" aria-labelledby="featured-work-title">
            <div className="flex flex-col gap-2 mb-6">
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[hsl(var(--accent))]">
                Featured Work
              </span>
              <h3
                id="featured-work-title"
                className="text-2xl font-black tracking-tight text-[hsl(var(--foreground))]"
              >
                Supporting projects
              </h3>
              <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[780px]">
                Curated projects with real business context, implementation
                detail, measurable impact, or case-study evidence.
              </p>
            </div>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-5"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {visibleFeaturedProjects.map((project, index) => {
                const pattern = getCardPattern(index);
                const metrics = Object.entries(project.metrics || {})
                  .filter(([, value]) => Boolean(value))
                  .slice(0, 2);
                const positiveEvidence = evidenceLabels
                  .filter(([key]) => project.engineeringEvidence[key])
                  .slice(0, 4);

                return (
                  <motion.article
                    key={project.slug}
                    variants={staggerChildScale}
                    className={cn(
                      "relative overflow-hidden rounded-2xl border border-[hsl(var(--border))] p-5 md:p-6",
                      "shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[hsl(var(--accent))/0.28]",
                      pattern.bgClass,
                    )}
                  >
                    <div
                      className={cn(
                        pattern.blobClass,
                        "-z-10 pointer-events-none",
                      )}
                    />

                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="rounded-full border border-[hsl(var(--accent))/0.18] bg-[hsl(var(--accent))/0.1] px-3 py-1 text-[0.64rem] font-bold uppercase tracking-widest text-[hsl(var(--accent))]">
                        {project.category.replace(/_/g, " ")}
                      </span>
                      <span className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.65] px-3 py-1 text-[0.64rem] font-bold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                        {statusLegend[project.status]}
                      </span>
                    </div>

                    <h4 className="text-xl font-black leading-tight tracking-tight text-[hsl(var(--foreground))]">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                      {project.oneLine}
                    </p>

                    <div className="mt-4 border-t border-[hsl(var(--border))] pt-4">
                      <p className="text-[0.72rem] font-bold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                        Impact
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-[hsl(var(--foreground))]">
                        {project.businessValue}
                      </p>
                      {metrics.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {metrics.map(([key, value]) => (
                            <span
                              key={key}
                              className="rounded-lg bg-[hsl(var(--accent))/0.1] px-2.5 py-1 text-[0.68rem] font-bold text-[hsl(var(--accent))]"
                            >
                              {value}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.45] px-2.5 py-1 text-[0.68rem] font-semibold text-[hsl(var(--muted-foreground))]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {positiveEvidence.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {positiveEvidence.map(([, label]) => (
                          <span
                            key={label}
                            className="inline-flex items-center gap-1.5 rounded-full text-[0.68rem] font-bold text-[hsl(var(--foreground))]"
                          >
                            <CheckCircle2
                              size={13}
                              className="text-[hsl(var(--accent))]"
                            />
                            {label}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {project.proof.caseStudy && (
                        <Link
                          href={project.proof.caseStudy}
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--accent))] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-[hsl(var(--accent))/0.9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--foreground))] focus-visible:ring-offset-2"
                        >
                          Case Study <ArrowUpRight size={14} />
                        </Link>
                      )}
                      {project.proof.github && (
                        <a
                          href={project.proof.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--muted))] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[hsl(var(--foreground))] shadow-sm transition-colors hover:bg-[hsl(var(--accent))/0.08] hover:text-[hsl(var(--accent))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--foreground))] focus-visible:ring-offset-2"
                        >
                          Source <Github size={14} />
                        </a>
                      )}
                      {project.proof.liveDemo && (
                        <a
                          href={project.proof.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--card))/0.68] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))/0.08] hover:text-[hsl(var(--accent))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--foreground))] focus-visible:ring-offset-2"
                        >
                          Live <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </section>
        )}

        {otherProjects.length > 0 && (
          <section className="mb-14" aria-labelledby="projects-title">
            <div className="mb-6 flex flex-col gap-2">
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[hsl(var(--accent))]">
                Selected Work
              </span>
              <h3
                id="projects-title"
                className="text-2xl font-black tracking-tight text-[hsl(var(--foreground))]"
              >
                Projects
              </h3>
              <p className="max-w-[760px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                Additional reviewed work beyond the featured case studies.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-5" aria-label="Filter projects">{["all", ...workCategories].map(category => <button type="button" key={category} aria-pressed={workFilter === category} onClick={() => setWorkFilter(category)} className={cn("rounded-full border border-[hsl(var(--border))] min-h-11 px-4 text-sm", workFilter === category ? "bg-[hsl(var(--primary))] text-white" : "bg-[hsl(var(--card))]")}>{category === "all" ? "All projects" : categoryLabels[category as keyof typeof categoryLabels]}</button>)}</div>
            <motion.div
              className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              data-testid="project-list"
            >
              {filteredWork
                .slice()
                .sort((a, b) => a.displayOrder - b.displayOrder)
                .map((project, index) => {
                  const pattern = getCardPattern(index);
                  return (
                    <motion.article
                      key={project.slug}
                      variants={staggerChildScale}
                      className={cn(
                        "group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(var(--accent))/0.28] hover:shadow-lg",
                        pattern.bgClass,
                      )}
                    >
                      <div
                        className={cn(
                          pattern.blobClass,
                          "pointer-events-none -z-10",
                        )}
                      />
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[hsl(var(--accent))/0.1] px-2.5 py-1 text-[0.62rem] font-black uppercase tracking-widest text-[hsl(var(--accent))]">
                          {project.category.replace(/_/g, " ")}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                          <CheckCircle2 size={12} className="text-emerald-500" />
                          {statusLegend[project.status]}
                        </span>
                      </div>

                      <h4 className="text-lg font-black leading-tight tracking-tight text-[hsl(var(--foreground))]">
                        {project.title}
                      </h4>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                        {project.recruiterSummary || project.oneLine}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 5).map((technology) => (
                          <span
                            key={technology}
                            className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.45] px-2 py-1 text-[0.64rem] font-semibold text-[hsl(var(--muted-foreground))]"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {project.proof.caseStudy && (
                          <Link
                            href={project.proof.caseStudy}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[hsl(var(--accent))] px-3 py-2 text-[0.68rem] font-bold uppercase tracking-wider text-white"
                          >
                            Case Study <ArrowUpRight size={13} />
                          </Link>
                        )}
                        {project.proof.github && (
                          <a
                            href={project.proof.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.65] px-3 py-2 text-[0.68rem] font-bold uppercase tracking-wider text-[hsl(var(--foreground))]"
                          >
                            Source <Github size={13} />
                          </a>
                        )}
                        {project.proof.liveDemo && (
                          <a
                            href={project.proof.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.65] px-3 py-2 text-[0.68rem] font-bold uppercase tracking-wider text-[hsl(var(--foreground))]"
                          >
                            Live <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
            </motion.div>
          </section>
        )}

        {(projects.length > 0 || loading || error) && (
        <section aria-labelledby="repo-archive-title">
          <div className="flex flex-col gap-2 mb-6">
            <span className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[hsl(var(--accent))]">
              GitHub Archive
            </span>
            <h3
              id="repo-archive-title"
              className="text-2xl font-black tracking-tight text-[hsl(var(--foreground))]"
            >
              Repository Archive
            </h3>
            <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[760px]">
              A live archive of public development work,
              experiments, and ongoing builds. Featured work above is the
              curated professional layer.
            </p>
          </div>

          {/* Expanded Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] w-5 h-5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by name, tech or description..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                aria-label="Search repositories"
                className="w-full bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.2)] transition-all shadow-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]"
              />
            </div>
            <div className="flex gap-1 overflow-x-auto py-1 px-1 scrollbar-none [&::-webkit-scrollbar]:hidden bg-[hsl(var(--muted))] rounded-full border border-[hsl(var(--border))]">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setFilter(opt.value);
                    setCurrentPage(1);
                  }}
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center justify-center border",
                    filter === opt.value
                      ? "bg-[hsl(var(--background))] text-[hsl(var(--accent))] shadow-sm font-bold border-[hsl(var(--border))]"
                      : "bg-transparent text-[hsl(var(--muted-foreground))] border-transparent hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--background))/50]",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-[400px] bg-[hsl(var(--muted))] animate-pulse rounded-2xl"
                />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-500 bg-[hsl(var(--muted))] rounded-2xl border border-red-500/20">
              {error}
            </div>
          ) : (
            <>
              <motion.div
                className="project-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-full"
                data-testid="project-list"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {paginatedProjects.length === 0 && <p className="col-span-full p-6 text-sm text-[hsl(var(--muted-foreground))]">No repositories match your search.</p>}
                {paginatedProjects.map((repo, index) => {
                  const pattern = getCardPattern(index);
                  return (
                    <motion.div key={repo.id} variants={staggerChildScale}>
                      <div
                        className={cn(
                          "group relative h-full flex flex-col overflow-hidden rounded-2xl",
                          "border border-[hsl(var(--border))]",
                          pattern.bgClass,
                          "shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[hsl(var(--accent))/0.3]",
                        )}
                      >
                        {/* Image Header with Overlay */}
                        <div className="relative h-36 overflow-hidden bg-[hsl(var(--muted))]">
                          <Image
                            src={repo.image}
                            alt={repo.title}
                            width={400}
                            height={224}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            unoptimized
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                            <button
                              onClick={() => openProject(repo)}
                              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white hover:text-black hover:scale-110 transition-all backdrop-blur-md"
                              title="View README"
                            >
                              <EyeIcon size={20} />
                            </button>
                            {!repo.isPrivate && (
                              <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white hover:text-black hover:scale-110 transition-all backdrop-blur-md"
                                title="View Code"
                              >
                                <Github size={20} />
                              </a>
                            )}
                          </div>
                          {repo.isPrivate && (
                            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[0.6rem] font-bold uppercase tracking-widest flex items-center gap-1.5 z-10">
                              <Lock size={10} /> Private
                            </div>
                          )}
                        </div>

                        {/* Body */}
                        <div className="relative flex-1 p-6 flex flex-col z-10">
                          <div
                            className={cn(
                              pattern.blobClass,
                              "-z-10 pointer-events-none",
                            )}
                          />
                          <div className="flex justify-between items-start mb-4 gap-2">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-[hsl(var(--muted))] border border-[hsl(var(--border))] flex items-center justify-center p-2 shrink-0">
                                {LOGO_MAP[repo.language] ? (
                                  <Image
                                    src={LOGO_MAP[repo.language]}
                                    alt={repo.language}
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-contain"
                                    unoptimized
                                  />
                                ) : (
                                  <Code
                                    className="text-[hsl(var(--muted-foreground))]"
                                    size={20}
                                  />
                                )}
                              </div>
                              <div className="min-w-0">
                                <h3
                                  className="text-base font-bold text-[hsl(var(--foreground))] capitalize truncate"
                                  title={repo.title.replace(/-/g, " ")}
                                >
                                  {repo.title.replace(/-/g, " ")}
                                </h3>
                                <span className="text-[0.6rem] font-bold text-[hsl(var(--accent))] uppercase tracking-widest block truncate">
                                  {repo.language}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[hsl(var(--muted))] border border-[hsl(var(--border))] text-xs font-bold text-[hsl(var(--muted-foreground))] shrink-0">
                              <Star
                                size={12}
                                className="text-yellow-500 fill-yellow-500"
                              />
                              {repo.stars}
                            </div>
                          </div>

                          <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] line-clamp-3 mb-6 flex-1 opacity-90">
                            {repo.description || "No repository description provided."}
                          </p>

                          {/* Actions */}
                          <div className="flex gap-2.5 mt-auto">
                            {!repo.isPrivate && <button type="button" onClick={()=>openProject(repo)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[hsl(var(--border))] px-3 text-xs font-semibold" aria-label={"Read README for "+repo.title}><EyeIcon size={15}/></button>}
                            {!repo.isPrivate ? (
                              <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                  "flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5",
                                  "bg-[hsl(var(--accent))] text-white text-[11px] font-bold uppercase tracking-widest",
                                  "shadow-sm transition-all hover:bg-[hsl(var(--accent))/0.9] hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--foreground))] focus-visible:ring-offset-2",
                                )}
                              >
                                <Github size={14} /> Source Code
                              </a>
                            ) : (
                              <button
                                onClick={() => openProject(repo)}
                                className={cn(
                                  "flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5",
                                  "bg-[hsl(var(--muted))] border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] text-[11px] font-bold uppercase tracking-widest",
                                  "shadow-sm transition-all hover:text-[hsl(var(--accent))] hover:border-[hsl(var(--accent))/0.3] hover:bg-[hsl(var(--accent))/0.05] hover:-translate-y-px",
                                )}
                              >
                                <EyeIcon size={14} /> View README
                              </button>
                            )}
                            {repo.homepage && (
                              <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                  "w-11 h-11 flex items-center justify-center shrink-0 rounded-xl",
                                  "bg-[hsl(var(--muted))] border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]",
                                  "shadow-sm transition-all hover:text-[hsl(var(--accent))] hover:border-[hsl(var(--accent))/0.3] hover:bg-[hsl(var(--accent))/0.05] hover:-translate-y-px",
                                )}
                                title="Live Preview"
                              >
                                <ArrowUpRight size={20} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Pagination UI */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-12 pb-8">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--accent))/0.5] shadow-sm disabled:opacity-30 disabled:hover:border-[hsl(var(--border))] transition-all flex items-center justify-center"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <div className="flex items-center gap-1 bg-[hsl(var(--muted))] p-1 rounded-full border border-[hsl(var(--border))]">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (p) => (
                        <button
                          key={p}
                          onClick={() => setCurrentPage(p)}
                          className={cn(
                            "w-10 h-10 rounded-full text-sm font-medium transition-all flex items-center justify-center",
                            currentPage === p
                              ? "bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm font-semibold"
                              : "bg-transparent text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--card))]",
                          )}
                        >
                          {p}
                        </button>
                      ),
                    )}
                  </div>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--accent))/0.5] shadow-sm disabled:opacity-30 disabled:hover:border-[hsl(var(--border))] transition-all flex items-center justify-center"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
        )}

        {/* README Preview Modal */}
        {popupRepo && (
          <DialogPrimitive.Root
            open={!!popupRepo}
            onOpenChange={(open) => {
              if (!open) setPopupRepo(null);
            }}
          >
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
              <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 flex flex-col w-[94vw] max-w-[800px] max-h-[90vh] translate-x-[-50%] translate-y-[-50%] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.9] backdrop-blur-2xl shadow-2xl rounded-2xl overflow-hidden duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] outline-none">
                <div className="relative h-48 md:h-64 shrink-0 bg-black">
                  <Image
                    src={popupRepo.image}
                    alt={popupRepo.title}
                    fill
                    className="object-cover opacity-60"
                    unoptimized
                  />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[hsl(var(--card))] via-[hsl(var(--card))/80] to-transparent" />

                  <div className="absolute bottom-6 left-6 md:left-8 pr-12">
                    <span className="text-[hsl(var(--accent))] text-[0.65rem] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[hsl(var(--accent))/0.1] backdrop-blur-md border border-[hsl(var(--accent))/0.2]">
                      {popupRepo.language}
                    </span>
                    <DialogPrimitive.Title className="text-2xl md:text-3xl font-extrabold text-[hsl(var(--foreground))] uppercase tracking-tight mt-3 truncate max-w-full">
                      {popupRepo.title.replace(/-/g, " ")}
                    </DialogPrimitive.Title>
                  </div>

                  <DialogPrimitive.Close className="absolute top-4 right-4 md:top-6 md:right-6 w-9 h-9 border-0 rounded-full inline-flex items-center justify-center bg-black/40 text-white backdrop-blur-md cursor-pointer transition-all duration-200 hover:rotate-90 hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:ring-offset-2 focus:ring-offset-black disabled:pointer-events-none">
                    <X size={18} />
                    <span className="sr-only">Close</span>
                  </DialogPrimitive.Close>
                </div>

                <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-[hsl(var(--border))] scrollbar-track-transparent">
                  {popupLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                      <div className="w-10 h-10 border-4 border-[hsl(var(--accent))] border-t-transparent rounded-full animate-spin" />
                      <p className="text-[hsl(var(--muted-foreground))] font-bold uppercase text-xs tracking-widest">
                        Decrypting README...
                      </p>
                    </div>
                  ) : popupError ? (
                    <div className="p-6 md:p-8 bg-red-500/10 text-red-500 rounded-2xl border border-red-500/20 flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4">
                      <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center shrink-0">
                        <Lock size={20} className="text-red-500" />
                      </div>
                      <div>
                        <p className="font-bold text-base mb-1">
                          Access Restricted
                        </p>
                        <p className="text-sm opacity-80">{popupError}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="prose prose-slate max-w-none dark:prose-invert prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[hsl(var(--accent))] prose-a:no-underline hover:prose-a:underline prose-code:text-[hsl(var(--accent))] prose-code:bg-[hsl(var(--accent))/0.1] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none">
                      <div
                        className="[&>*:first-child]:mt-0"
                        dangerouslySetInnerHTML={{ __html: popupContent || "" }}
                      />
                    </div>
                  )}
                </div>

                <div className="p-6 md:p-8 bg-[hsl(var(--muted))] border-t border-[hsl(var(--border))] flex flex-col sm:flex-row gap-4 shrink-0">
                  {!popupRepo.isPrivate && (
                    <a
                      href={popupRepo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-3 bg-[hsl(var(--foreground))] text-[hsl(var(--background))] text-xs font-bold uppercase tracking-widest py-3.5 rounded-xl hover:bg-[hsl(var(--accent))] transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--muted))]"
                    >
                      <Github size={18} /> Open Repository
                    </a>
                  )}
                  {popupRepo.homepage && (
                    <a
                      href={popupRepo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-3 bg-[hsl(var(--card))] border border-[hsl(var(--border))] text-[hsl(var(--foreground))] text-xs font-bold uppercase tracking-widest py-3.5 rounded-xl hover:border-[hsl(var(--accent))] hover:text-[hsl(var(--accent))] transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--muted))]"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        )}
      </article>
    </AnimatedPage>
  );
}
