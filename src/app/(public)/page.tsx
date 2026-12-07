import { fetchCompletedProjects } from "@/lib/portfolio-db";
import About from "@/components/About";
import { supabase } from "@/integrations/supabase/client";
import { GitHubService } from "@/services/github";
import { Metadata } from "next";
import {
  PROFESSIONAL_SCOPE,
  PROFESSIONAL_TITLE,
} from "@/data/professional-profile";

// ISR: Revalidate every hour
export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: `Abdulrahman Ambooka Msah | ${PROFESSIONAL_TITLE}`,
  },
  description: `Portfolio of Abdulrahman Ambooka Msah. ${PROFESSIONAL_SCOPE}`,
};

const GITHUB_USERNAME = "ambooka";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";

export default async function DashboardPage() {
  // Fetch initial data for About component
  const [
    personalInfoResult,
    skillsResult,
    testimonialsResult,
    projectsCountResult,
    caseStudiesCountResult,
    buildAreasResult,
    proofStatsResult,
    reviewedProjects,
  ] =
    await Promise.all([
      supabase.from("personal_info").select("*").single(),
      supabase.from("skills").select("*").order("display_order"),
      supabase.from("testimonials").select("*").order("display_order"),
      supabase
        .from("projects")
        .select("id", { count: "exact", head: true })
        .eq("status", "completed"),
      supabase
        .from("case_studies")
        .select("id", { count: "exact", head: true }),
      supabase
        .from("portfolio_content")
        .select("id, section, title, subtitle, content, metadata, display_order")
        .eq("section", "build_area")
        .eq("is_active", true)
        .order("display_order"),
      supabase
        .from("kpi_stats")
        .select("label, value, display_order")
        .eq("section", "hero")
        .order("display_order"),
      fetchCompletedProjects(),
    ]);

  const personalInfo = personalInfoResult.data;
  const testimonials = testimonialsResult.data || [];

  // Map technologies from skills
  const technologies = (skillsResult.data || []).map((skill) => ({
    id: skill.id,
    name: skill.name,
    logo_url:
      skill.icon_url ||
      `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.name.toLowerCase()}/${skill.name.toLowerCase()}-original.svg`,
    category: skill.category,
    display_order: skill.display_order || 0,
  }));

  // Fetch GitHub stats
  let githubStats = null;
  try {
    const githubService = new GitHubService(GITHUB_TOKEN);
    const repos = await githubService.getRepositories(GITHUB_USERNAME, {
      maxRepos: 100,
      sortBy: "updated",
      includePrivate: false,
    });

    const totalStars = repos.reduce(
      (sum, repo) => sum + (repo.stargazers_count || 0),
      0,
    );
    const publicRepos = repos.filter((r) => !r.private).length;

    const langCounts: Record<string, number> = {};
    repos.forEach((repo) => {
      const lang = repo.language || "Other";
      langCounts[lang] = (langCounts[lang] || 0) + 1;
    });

    const LANGUAGE_CONFIG: Record<string, { color: string; logo?: string }> = {
      TypeScript: {
        color: "#3178c6",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      JavaScript: {
        color: "#f7df1e",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      Python: {
        color: "#3776ab",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      Go: {
        color: "#00add8",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg",
      },
      Java: {
        color: "#ed8b00",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      "C++": {
        color: "#00599c",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      "C#": {
        color: "#239120",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
      },
      Shell: {
        color: "#89e051",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
      },
      Dockerfile: {
        color: "#2496ed",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      HCL: {
        color: "#7b42bc",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
      },
      HTML: {
        color: "#e34c26",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      CSS: {
        color: "#663399",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      Vue: {
        color: "#42b883",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
      },
      Rust: { color: "#dea584" },
      Ruby: {
        color: "#cc342d",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
      },
      PHP: {
        color: "#777bb4",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      Kotlin: {
        color: "#7f52ff",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      },
      Swift: {
        color: "#f05138",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
      },
      Dart: {
        color: "#00b4ab",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
      },
      Other: { color: "#6b7280" },
    };

    const topLanguages = Object.entries(langCounts)
      .filter(([name]) => name !== "Other")
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        color: LANGUAGE_CONFIG[name]?.color || "#6b7280",
        logo: LANGUAGE_CONFIG[name]?.logo,
      }));

    let followers = 0;
    try {
      const userRes = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}`,
        {
          headers: GITHUB_TOKEN
            ? { Authorization: `token ${GITHUB_TOKEN}` }
            : {},
        },
      );
      if (userRes.ok) {
        const userData = await userRes.json();
        followers = userData.followers || 0;
      }
    } catch (e) {
      console.error("Failed to fetch user profile:", e);
    }

    githubStats = {
      totalRepos: repos.length,
      totalStars,
      followers,
      publicRepos,
      topLanguages,
    };
  } catch (error) {
    console.error("Failed to fetch GitHub stats server-side:", error);
  }

  // Type assertion needed because Supabase returns Json type for JSONB fields
  // The About component expects strongly typed PersonalInfo
  const initialData = {
    personalInfo: personalInfo as Parameters<
      typeof About
    >[0]["initialData"] extends { personalInfo?: infer P }
      ? P
      : never,
    testimonials: testimonials ?? [],
    technologies,
    githubStats: githubStats ?? undefined,
    projectCount: reviewedProjects.length || projectsCountResult.count || 0,
    caseStudyCount: caseStudiesCountResult.error ? undefined : (caseStudiesCountResult.count || 0) + 1,
    featuredProjects: reviewedProjects.filter(project => project.featured),
    buildAreas: buildAreasResult.data || [],
    proofStats: proofStatsResult.data || [],
  };

  return <About isActive={true} initialData={initialData} />;
}
