import Portfolio from "@/components/Portfolio";
import { GitHubService, GitHubRepo } from "@/services/github";
import { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { ItemList, WithContext } from "schema-dts";
import { fetchCompletedProjects } from "@/lib/portfolio-db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ventures & Engineering Work",
  description:
    "Enterprise infrastructure, software engineering, systems integration and applied research by Abdulrahman Ambooka Msah.",
  openGraph: {
    title: "Portfolio | Abdulrahman Ambooka Msah",
    description:
      "Explore infrastructure deployments, software projects, business systems and applied research.",
    images: ["/og-image.png"],
  },
};

const githubConfig = {
  username: "ambooka",

  featuredThreshold: 5,
  maxRepos: 100,
  sortBy: "updated" as const,
};

const getProjectImage = (repo: GitHubRepo): string => {
  if (repo.homepage) {
    return `https://opengraph.githubassets.com/1/${repo.owner?.login}/${repo.name}`;
  }

  return "https://opengraph.githubassets.com/1/torvalds/reddit-news";
};

interface GitHubProject {
  id: number;
  category: string;
  title: string;
  image: string;
  url: string;
  description: string;
  stars: number;
  language: string;
  isPrivate: boolean;
  ownerLogin?: string;
  homepage?: string | null;
  isFeatured: boolean;
  updatedAt?: string;
}

export default async function PortfolioPage() {
  const allProjects = await fetchCompletedProjects();
  const featuredProjects = allProjects.filter((project) => project.featured);
  let initialProjects: GitHubProject[] | undefined;

  try {
    const githubService = new GitHubService(process.env.GITHUB_TOKEN);
    const repos = await githubService.getRepositories(githubConfig.username, {
      maxRepos: githubConfig.maxRepos,
      sortBy: githubConfig.sortBy,
      includePrivate: false,
    });

    initialProjects = repos
      .map((repo) => ({
        id: repo.id,
        category: repo.language?.toLowerCase() || "other",
        title: repo.name,
        image: getProjectImage(repo),
        url: repo.html_url,
        description: repo.description || "",
        stars: repo.stargazers_count,
        language: repo.language || "Other",
        isPrivate: Boolean(repo.private),
        ownerLogin: repo.owner?.login,
        homepage: repo.homepage,
        isFeatured:
          repo.stargazers_count >= githubConfig.featuredThreshold ||
          Boolean(repo.homepage),
        updatedAt: repo.pushed_at || repo.updated_at,
      }))
      .sort((a, b) => {
        const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return dateB - dateA;
      });
  } catch (error) {
    console.error("Failed to fetch projects server-side:", error);
  }

  const githubProjects = initialProjects || [];
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      ...featuredProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.oneLine,
          url: `https://ambooka.dev${project.proof.caseStudy || "/portfolio"}`,
        },
      })),
      ...githubProjects.map((project, index) => ({
        "@type": "ListItem",
        position: featuredProjects.length + index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.description,
          url: project.url,
          programmingLanguage: project.language,
        },
      })),
    ],
  } as unknown as WithContext<ItemList>;

  return (
    <>
      <JsonLd schema={itemListSchema} />
      <Portfolio
        isActive
        github={githubConfig}
        initialProjects={initialProjects}
        featuredProjects={featuredProjects}
        allProjects={allProjects}
      />
    </>
  );
}
