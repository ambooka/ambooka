"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Printer, Sun, X } from "lucide-react";
import ResumeBuilderPanel from "@/components/widgets/ResumeBuilderPanel";
import styles from "./founder/founder-shell.module.css";

type Theme = "premium-light" | "premium-dark";
interface PublicProfile {
  full_name: string;
  title: string;
  email: string;
  location: string | null;
  about_text: string | null;
  summary: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  website_url: string | null;
}
const nav = [
  { title: "Home", href: "/" },
  { title: "Sufrone", href: "/sufrone" },
  { title: "Work", href: "/portfolio" },
  { title: "Experience", href: "/resume" },
  { title: "Insights", href: "/blog" },
  { title: "Direction", href: "/direction" },
  { title: "Contact", href: "/contact" },
];

export default function PublicThemeContainer({ children, profile }: { children: React.ReactNode; profile?: PublicProfile | null }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("premium-light");
  const [ready, setReady] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "premium-dark" || saved === "premium-light") setTheme(saved);
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme, ready]);
  const active = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/") || (href === "/portfolio" && pathname.startsWith("/case-studies"));
  return <div className={styles.shell}>
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand} aria-label="Ambooka home">ambooka<span>.</span></Link>
        <nav aria-label="Primary navigation" className={styles.desktopNav}>
          {nav.slice(0,-1).map(item=><Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined}>{item.title}</Link>)}
        </nav>
        <div className={styles.headerActions}>
          <button type="button" className={styles.iconButton} onClick={()=>setTheme(theme === "premium-light" ? "premium-dark" : "premium-light")} aria-label={theme === "premium-dark" ? "Switch to light theme" : "Switch to dark theme"}>{theme === "premium-dark" ? <Sun size={19} aria-hidden="true"/> : <Moon size={19} aria-hidden="true"/>}</button>
          <Link href="/contact" className={styles.contactLink}>Contact <ArrowUpRight size={15} aria-hidden="true"/></Link>
          <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="founder-mobile-navigation" className={styles.menuButton} onClick={()=>setMenuPath(menuOpen ? null : pathname)}>{menuOpen ? <X size={23} aria-hidden="true"/> : <Menu size={23} aria-hidden="true"/>}</button>
        </div>
      </div>
      <nav id="founder-mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className={styles.mobileNav}>{nav.map(item=><Link key={item.href} href={item.href} onClick={()=>setMenuPath(null)} aria-current={active(item.href) ? "page" : undefined}>{item.title}<ArrowUpRight size={15} aria-hidden="true"/></Link>)}</nav>
    </header>
    <main id="main-content" className={styles.main}>
      {pathname === "/resume" && <div className={styles.resumeBar}><button type="button" className={styles.resumeButton} onClick={()=>window.dispatchEvent(new Event("open-resume-modal"))}><Printer size={17} aria-hidden="true"/> Print or save résumé</button><ResumeBuilderPanel hideButton/></div>}
      {children}
    </main>
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerIdentity}><Link className={styles.brand} href="/">ambooka<span>.</span></Link><p>Founder &amp; Chief Systems Architect, Sufrone.</p><p>Enterprise infrastructure · Cybersecurity · Systems engineering</p></div>
        <div className={styles.footerGroup}><h2>Explore</h2><Link href="/sufrone">Sufrone</Link><Link href="/portfolio">Selected work</Link><Link href="/resume">Experience</Link><Link href="/direction">Engineering direction</Link></div>
        <div className={styles.footerGroup}><h2>Connect</h2><Link href="/contact">Contact</Link><a href={profile?.linkedin_url || "https://www.linkedin.com/in/abdulrahman-ambooka/"} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true"/></a><a href={profile?.github_url || "https://github.com/ambooka"} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true"/></a><a href="https://sufrone.com" target="_blank" rel="noopener noreferrer">sufrone.com <ArrowUpRight size={13} aria-hidden="true"/></a></div>
        <div className={styles.footerBottom}><span>© {new Date().getFullYear()} {profile?.full_name || "Abdulrahman Ambooka Msah"}</span><span>Nairobi, Kenya</span></div>
      </div>
    </footer>
  </div>;
}
