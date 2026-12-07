import type { CaseStudy } from "@/types/portfolio";
import { projects } from "@/data/professional-projects";

type Narrative = Pick<CaseStudy,"architecture"|"keyDecisions"|"implementation"|"quality"|"results"|"futureImprovements">;
const narratives: Record<string,Narrative> = {
 "ambooka-dev-portfolio-platform":{
  architecture:["Next.js and React provide the public experience and administrative interfaces.","Supabase and PostgreSQL hold structured professional content; GitHub supplies public repository information."],
  keyDecisions:["Separate structured project records from their visual presentation so the portfolio can evolve.","Keep a curated professional collection distinct from live repository browsing."],
  implementation:["Built an administrative CMS, résumé views, structured project records and GitHub integration.","Added responsive interfaces and Playwright end-to-end test coverage."],
  quality:["The public repository contains source, database migrations and test infrastructure. Test files are evidence of coverage intent, not a guarantee that every revision passes."],
  results:["A database-backed publishing platform replaces a static résumé page and supports ongoing content updates."],
  futureImprovements:["Continue accessibility, browser and deployment checks; review content consistency as the project grows."]
 },
 "hebatullah-erpnext-implementation":{
  architecture:["ERPNext provides the underlying records for accounts, inventory, purchasing and business processes.","The chart of accounts, item catalogue and procurement workflow form the initial configuration."],
  keyDecisions:["Use the existing ERP data model instead of inventing disconnected inventory and finance tools.","Establish consistent master data before relying on downstream transactions."],
  implementation:["Configured ERPNext from scratch, including accounting, inventory items and procurement.","Connected the initial business workflows around shared records."],
  quality:["Configuration and workflow evidence comes from the professional project record. Private financial records, deployment details and quantitative acceptance results are not published."],
  results:["Established a structured foundation for finance, procurement, inventory and HR operations."],
  futureImprovements:["Track adoption and reconciliation outcomes; publish anonymized workflow examples only with permission."]
 },
 "mpesa-payment-integration-library":{
  architecture:["Typed Node.js/TypeScript integration layer for the Safaricom Daraja API.","The documented stack includes PostgreSQL, Redis and BullMQ for data and asynchronous workflows."],
  keyDecisions:["Use typed response schemas to make integration contracts explicit.","Handle asynchronous callbacks, validation and retries rather than assuming a request implies successful settlement."],
  implementation:["Implemented STK Push, B2C and C2B payment flows.","Added retry logic and webhook validation to the integration layer."],
  quality:["Production use is recorded in the portfolio. Source, transaction records and independent test or reconciliation results are not public."],
  results:["Supported an e-commerce environment reported to process more than KES 1 million per month; this is payment volume, not revenue or personal earnings."],
  futureImprovements:["Document idempotency, reconciliation and failure recovery with anonymized test cases where disclosure is authorized."]
 },
 "computer-vision-surveillance-system":{
  architecture:["The academic project record describes an object-detection and video-processing pipeline, an inference API and automated alerting.","The documented research stack includes Python, YOLO, PyTorch, OpenCV and Flask."],
  keyDecisions:["Treat automated recognition as an aid to monitoring, not a replacement for human assessment.","Keep inference, video processing and presentation as distinct responsibilities."],
  implementation:["Developed an academic surveillance prototype with real-time inference and an alert pipeline.","The separate public Intellicam repository demonstrates simulated camera data and dashboard interfaces, not verified model performance."],
  quality:["Academic prototype only. No independent accuracy, latency or operational safety measurements are published."],
  results:["Demonstrated an automated threat-recognition concept in a final-year research setting; no production deployment is claimed."],
  futureImprovements:["Evaluate model accuracy, false alerts, privacy and operational limitations against a documented dataset."]
 },
 "hebatullah-cms-website-rebuild":{
  architecture:["A CMS-backed website replaces static HTML content updates.","Content editing is separated from implementation work so authorized non-developers can manage routine changes."],
  keyDecisions:["Prioritize maintainability and ownership of business content over a bespoke editing system."],
  implementation:["Rebuilt the company website around a content-management workflow."],
  quality:["The public website is linked as evidence of the project record; its current content and operational state may change."],
  results:["Reduced dependence on a developer for routine marketing updates."],
  futureImprovements:["Review accessibility, publishing workflow and page performance when further changes are authorized."]
 },
 "company-it-infrastructure-rollout":{
  architecture:["Office switching, cabling and wireless access provide the connectivity foundation.","VoIP desk phones extend the network to internal communications."],
  keyDecisions:["Establish dependable physical connectivity before commissioning endpoint services.","Treat network and voice installation as operational infrastructure rather than standalone devices."],
  implementation:["Installed and commissioned switches, access points, cabling and VoIP endpoints."],
  quality:["Operational deployment is described in the professional record. Private network topology, addressing and access details are intentionally excluded."],
  results:["Established the office connectivity and internal communication foundation."],
  futureImprovements:["Maintain authorized inventory, configuration backups and operational documentation."]
 },
 "mmust-lab-network-support":{
  architecture:["A campus lab workstation environment relies on shared network services including DHCP."],
  keyDecisions:["Distinguish endpoint configuration issues from shared network-service faults during troubleshooting."],
  implementation:["Configured more than 40 lab workstations.","Supported network administration and helped diagnose and resolve a DHCP conflict affecting campus devices."],
  quality:["Reported workstation and incident counts are from the professional record; raw campus logs are not published."],
  results:["Supported readiness ahead of semester start and helped restore connectivity for a network incident affecting more than 200 devices."],
  futureImprovements:["Document reproducible troubleshooting steps and DHCP service monitoring in a separate authorized lab."]
 }
};
export const caseStudies: CaseStudy[] = projects.filter(project=>project.status==="completed" && narratives[project.slug]).map(project=>({
 slug:project.slug,projectSlug:project.slug,title:project.title,subtitle:project.oneLine,summary:project.oneLine,problem:project.problem,...narratives[project.slug]
}));
