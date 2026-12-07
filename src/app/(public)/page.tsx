import type { Metadata } from "next";
import FounderOverview from "@/components/founder/FounderOverview";
import { supabase } from "@/integrations/supabase/client";
import { PROFESSIONAL_TITLE, PROFESSIONAL_SCOPE } from "@/data/professional-profile";

export const revalidate = 60;
export const metadata: Metadata = {title:{absolute:`Abdulrahman Ambooka Msah | ${PROFESSIONAL_TITLE}`},description:PROFESSIONAL_SCOPE};
export default async function FounderPage(){
 const {data} = await supabase.from("blog_posts").select("title,slug,published_at,category").eq("is_published",true).order("published_at",{ascending:false}).limit(3);
 return <FounderOverview posts={data || []}/>;
}
