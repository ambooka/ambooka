# Career changeover — content phase

Public positioning: Founder & Chief Systems Architect — Sufrone. Employed title remains IT Administrator. Enterprise infrastructure and cybersecurity are the professional direction; prior software work is evidence, not the leading identity. Planned qualifications and OT work are not represented as achieved.

## Phase 1
- Align headline, summary, founder experience, focus areas, featured work, metadata and public machine-readable context.
- Replace the Nexus navigation with a concise Engineering Direction page. Keep legacy URL and files for historical access.
- Retain verified previous work and remove the outdated ERPNext-tailored CV call to action until a new CV is reviewed.
- Source content overrides stale database build-area copy and existing Sufrone experience for the branch preview. No live Supabase writes.

## Phase 2 — UI review
- Rework homepage into a founder-led introduction with Sufrone as venture, infrastructure and security as focus, and selected operational evidence before legacy software.
- Retain the current palette initially; reduce dashboard clutter, repeated title, GitHub activity emphasis and stacked badges. Keep contact and credible résumé easily reachable.
- Design responsive founder experience, review accessibility, update social preview image and generate a new reviewed infrastructure CV. Test desktop/mobile, build, lint and check database-backed surfaces.

## Release boundary
Do not merge, change DNS or production Supabase data, or deploy production functions without approval. Review database content, assistant function and résumé variants before production. The public direction excludes private financial targets and internal study schedules. Existing legacy routes remain available. Verify official domain/canonical configuration separately.

## Founder UI implementation
- Founder-first homepage, dedicated Sufrone venture page, infrastructure-led work page and refined engineering direction.
- Shared editorial navigation/footer, responsive menu and inline résumé printing; dashboard overlays and repository statistics are removed from the primary public experience.
- Existing brand palette and portrait retained; historical application projects remain in the work archive. No database changes or production merge.
- Build and browser checks remain required before production.

## Design continuity revision
Following review, restore the main branch dashboard composition, animated navigation, profile drawer, original spacing, visual depth and shared utility controls. The new founder venture panel and security-first proof use the incumbent design system rather than an editorial replacement. Restore interactive work browsing, while giving infrastructure cases priority. Earlier content changes and Sufrone/direction routes remain intact. No production merge.

## Founder-first information architecture
Reference patterns studied: https://piet.page/ (ventures and current work), https://rauchg.com/ (writing as a first-class surface), https://patrickcollison.com/ (personal intellectual direction), https://brianlovin.com/writing (organized writing). These are structural inspirations, not copied visual assets or biographies. New overview uses the existing glass/bento system, founder portrait, real Sufrone initiatives, strategic principles, current published writing and a contact pathway. Education and work history move to About; /resume is retained. /direction is a public vision rather than dated study plan. Existing case studies and interactive work archive remain available. No fake testimonials, funding, team size or business metrics.

## Preserve software engineering breadth
Keep the approved founder overview layout. Integrate software into the founder story and existing experience card with three evidence links. About explains the progression from application development to infrastructure and security. Ventures uses a single filterable curated project grid, replacing duplicate project cards, and retains the searchable public repository archive. Merge missing reviewed release records into partial CMS results for projects and case studies. No live database changes.

## Final showcase pass
Reviewed metadata for 27 public personal repositories, READMEs and source paths for substantive projects. Added source-backed showcase cards for MiniDB, Ziada, Storyline, Shopping/MPOS, Skytracks, Intellicam (simulation), Code Reel, Insight, Teleboard, Bridge of Hope and Art & Hearts. Forks, empty repositories and unclear work remain in the repository archive, not claimed as original products. Existing completed projects and case-study routes remain. Showcases distinguish prototype/development from production, use actual MiniDB screenshot and clearly labeled decorative assets elsewhere. Repository pagination no longer defaults to a 100-repo cap. No live DB or production changes.

### Case-study finalization
Replaced generic templates for seven reviewed projects with distinct problem, architecture, implementation, evidence limitations, results and next steps. Sufrone Education retains its existing specific write-up. Source narratives override stale generic CMS entries only for known reviewed slugs. New builds are presented as showcases without invented case studies. Future canonical-domain switching and database/assistant deployment remain release tasks, not applied to production.

### Company product routing
Primary Education product links go to Sufrone's /marketplace/sufrone-education page (verified in company source), with the existing hosted demo and portfolio case study as secondary actions. Infrastructure and mail link to /managed-technology rather than a personal portfolio anchor. Ziada links to the company homepage pending a verified dedicated public product route. Other original projects retain their source links; no undocumented product URLs are invented. Live company routes were not independently reachable during review.

## Chatbot release
Updated the portfolio-chat Edge Function's public knowledge and instructions to reflect the founder narrative, reviewed projects, product destinations and evidence limits. Dynamic context now reads only published article metadata using the anon key; it does not ingest stale private/unreviewed CMS data. Deploy separately from Vercel using `supabase functions deploy portfolio-chat --project-ref <project-ref>` (preserve the existing function JWT configuration). Existing Gemini environment secrets remain unchanged. No database mutation.
