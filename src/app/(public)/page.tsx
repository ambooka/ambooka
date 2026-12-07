import { fetchCompletedProjects } from "@/lib/portfolio-db";
import About from "@/components/About";
import { supabase } from "@/integrations/supabase/client";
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
    projectCount: reviewedProjects.length || projectsCountResult.count || 0,
    caseStudyCount: caseStudiesCountResult.error ? undefined : (caseStudiesCountResult.count || 0) + 1,
    featuredProjects: reviewedProjects.filter(project => project.featured),
    buildAreas: buildAreasResult.data || [],
    proofStats: proofStatsResult.data || [],
  };

  return <About isActive={true} initialData={initialData} />;
}
