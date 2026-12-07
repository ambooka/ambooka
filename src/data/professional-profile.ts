export const PROFESSIONAL_TITLE = "Founder & Chief Systems Architect — Sufrone";
export const CURRENT_ROLE = "IT Administrator";
export const PROFESSIONAL_SUMMARY = "I founded Sufrone to build dependable enterprise technology. My background spans software engineering, enterprise IT operations and systems integration, from full-stack applications and payment APIs to networks, servers and identity management. Today, I bring that breadth to enterprise infrastructure, cybersecurity and operational resilience, with a long-term interest in critical systems.";
export const PROFESSIONAL_SCOPE = "Enterprise infrastructure, cybersecurity and systems engineering, grounded in software development and business technology.";
export const SUFRONE_DESCRIPTION = "Sufrone is my independent technology practice, focused on reliable enterprise infrastructure, secure systems and practical business technology. It brings software development and systems integration together with existing hosting, mail and business-system work.";
// Historical tailored CV, not current positioning.
export const CV_URL = "/documents/Abdulrahman_Ambooka_ERPNext_Developer_CV.pdf";
export const TARGET_ROLES = ["Network / Systems Engineer", "Infrastructure Engineer", "Infrastructure Security Engineer", "Cloud Infrastructure Engineer", "IT Systems Administrator"] as const;
export const SUFRONE_EXPERIENCE = {
 id: "sufrone-independent-development", company: "Sufrone", position: "Founder & Chief Systems Architect (Part-time)", location: "Nairobi, Kenya",
 start_date: "", end_date: null, is_current: true, description: SUFRONE_DESCRIPTION,
 responsibilities: ["Manage independent hosting and business-system work; develop the foundation for secure infrastructure and managed services.", "Apply systems integration experience to operational reliability, access control and deployment."],
 achievements: ["Built Sufrone Education, an active hosted demonstration using fictional school data.", "Operate Sufrone's self-hosted mail infrastructure."],
 technologies: ["Linux", "Docker", "DNS", "Rspamd", "ERPNext", "Frappe"], display_order: 0, created_at: "", updated_at: "",
};
export function withSufroneExperience<T extends { company: string }>(rows: T[]) {
 const existing = rows.find(row => row.company.trim().toLowerCase() === "sufrone");
 const founder = existing ? {...existing, position: SUFRONE_EXPERIENCE.position, description: SUFRONE_DESCRIPTION, responsibilities: SUFRONE_EXPERIENCE.responsibilities, achievements: SUFRONE_EXPERIENCE.achievements, technologies: SUFRONE_EXPERIENCE.technologies} : SUFRONE_EXPERIENCE;
 return [founder, ...rows.filter(row => row.company.trim().toLowerCase() !== "sufrone")];
}
