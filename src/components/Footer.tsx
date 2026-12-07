import Link from "next/link";
import { ArrowUpRight, ArrowUp, Github, Linkedin, Mail, MapPin } from "lucide-react";
import styles from "./footer.module.css";

const explore = [
  { label: "Overview", href: "/" },
  { label: "Sufrone", href: "/sufrone" },
  { label: "Ventures", href: "/portfolio" },
  { label: "Perspectives", href: "/blog" },
];
const background = [
  { label: "About", href: "/about" },
  { label: "Engineering direction", href: "/direction" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

interface FooterProfile {
  full_name?: string;
  title?: string;
  email?: string;
  about_text?: string | null;
  github_url?: string | null;
  linkedin_url?: string | null;
}

export default function Footer({ profile }: { profile?: FooterProfile | null }) {
  const socialLinks = [
    { label: "GitHub", href: profile?.github_url || "https://github.com/ambooka", Icon: Github },
    { label: "LinkedIn", href: profile?.linkedin_url || "https://www.linkedin.com/in/abdulrahman-ambooka/", Icon: Linkedin },
    { label: "Email", href: `mailto:${profile?.email || "abdulrahmanambooka@gmail.com"}`, Icon: Mail },
  ];

  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={styles.panel}>
        <div className={styles.main}>
          <div className={styles.identity}>
            <Link href="/" className={styles.brand} aria-label="Ambooka — home">ambooka<span>.</span></Link>
            <p className={styles.role}>Founder &amp; Chief Systems Architect</p>
            <p className={styles.description}>Building dependable software, infrastructure and secure enterprise systems through Sufrone.</p>
            <div className={styles.socials}>
              {socialLinks.map(({label,href,Icon}) => (
                <a key={label} href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} aria-label={label} title={label} className={styles.social}>
                  <Icon size={18} aria-hidden="true"/>
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer navigation" className={styles.navigation}>
            <div className={styles.linkGroup}>
              <h2>Explore</h2>
              {explore.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            </div>
            <div className={styles.linkGroup}>
              <h2>More</h2>
              {background.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            </div>
          </nav>
          <div className={styles.venture}>
            <p className={styles.ventureLabel}>THE VENTURE</p>
            <a href="https://sufrone.com" target="_blank" rel="noopener noreferrer" className={styles.wordmark}>SUFRONE<span>.</span><ArrowUpRight size={16} aria-hidden="true"/></a>
            <p>Enterprise technology, engineered to endure.</p>
            <Link href="/contact" className={styles.contact}>Let's connect <ArrowUpRight size={15} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {profile?.full_name || "Abdulrahman Ambooka Msah"}</span>
          <div className={styles.bottomLinks}>
            <span className={styles.location}><MapPin size={14} aria-hidden="true"/> Nairobi, Kenya</span>
            <a href="#main-content" className={styles.top}>Back to top <ArrowUp size={14} aria-hidden="true"/></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
