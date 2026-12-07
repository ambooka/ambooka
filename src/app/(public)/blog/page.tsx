import Blog from "@/components/Blog";
import { supabase } from "@/integrations/supabase/client";
import { Metadata } from "next";

// ISR: Revalidate every hour
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { data: latestPost } = await supabase
    .from("blog_posts")
    .select("title, excerpt")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const title = "Insights";
  const description = latestPost
    ? `Latest note: ${latestPost.title}. ${latestPost.excerpt || "Read practical notes on infrastructure, security, enterprise systems and engineering."}`
    : "Practical engineering notes on enterprise infrastructure, security, systems and prior technical work by Abdulrahman Ambooka Msah.";

  return {
    title,
    description,
    keywords: [
      "Infrastructure Engineering",
      "Cybersecurity",
      "IT Infrastructure",
      "ERP Implementation",
      "Payment Integrations",
      "Computer Vision",
      "Sufrone Founder",
    ],
    alternates: {
      canonical: "/blog",
    },
    openGraph: {
      title: "Insights | Abdulrahman Ambooka Msah",
      description,
      type: "website",
      url: "https://ambooka.dev/blog",
      images: [{ url: "/og-image.png", alt: "Abdulrahman Ambooka Msah Blog" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Insights | Abdulrahman Ambooka Msah",
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function BlogListPage() {
  const { data: blogPosts } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  return <Blog isActive={true} initialPosts={blogPosts || []} />;
}
