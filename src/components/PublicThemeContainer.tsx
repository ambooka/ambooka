'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import UtilityBar from '@/components/UtilityBar'
import TopHeader from '@/components/TopHeader'
import MobileBottomNav from '@/components/MobileBottomNav'
import CodeRevealOverlay from '@/components/CodeRevealOverlay'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'

type Theme = 'premium-dark' | 'premium-light'

interface PublicProfile {
    full_name: string
    title: string
    email: string
    location: string | null
    about_text: string | null
    summary: string | null
    github_url: string | null
    linkedin_url: string | null
    website_url: string | null
}

export default function PublicThemeContainer({ children, profile }: { children: React.ReactNode; profile?: PublicProfile | null }) {
    const pathname = usePathname()
    const [theme, setTheme] = useState<Theme>('premium-light')
    const [isLoaded, setIsLoaded] = useState(false)
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const [resumeTrigger, setResumeTrigger] = useState(0)

    const handleOpenResume = () => {
        setResumeTrigger(prev => prev + 1)
    }

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as Theme
        if (savedTheme === 'premium-dark' || savedTheme === 'premium-light') {
            setTheme(savedTheme)
        }
        setIsLoaded(true)
    }, [])

    useEffect(() => {
        document.body.setAttribute('data-theme', theme)
        if (isLoaded) {
            localStorage.setItem('theme', theme)
        }
    }, [theme, isLoaded])

    useEffect(() => {
        if (!isProfileOpen) return
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => { document.body.style.overflow = previousOverflow }
    }, [isProfileOpen])

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const close = () => { if (mq.matches) setIsProfileOpen(false); };
        mq.addEventListener("change", close);
        return () => mq.removeEventListener("change", close);
    }, []);

    return (
        <div className={cn(
            "portfolio-refined w-full min-h-screen relative",
            "opacity-100",
            "transition-opacity duration-200"
        )}>
            <UtilityBar
                resumeTrigger={resumeTrigger}
            />

            <TopHeader profile={profile} onProfileClick={() => setIsProfileOpen(true)} dark={theme === "premium-dark"} onToggleTheme={() => setTheme(t => t === "premium-dark" ? "premium-light" : "premium-dark")} />

            <main id="main-content" className="w-full pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-12 pt-4 mb-8 px-3 sm:px-4 md:px-6 lg:px-8 flex justify-center">
                <div className="w-full max-w-[1440px]">
                    <AnimatePresence mode="wait" initial={false}>
                        <div key={pathname}>
                            {children}
                        </div>
                    </AnimatePresence>
                </div>
            </main>

            <Footer profile={profile} />

            <MobileBottomNav className="public-mobile-nav" />

            {/* Mobile Profile Modal Overlay */}
            <div className="lg:hidden">
                <Sidebar
                    isModal={true}
                    isOpen={isProfileOpen}
                    onClose={() => setIsProfileOpen(false)}
                    onOpenResume={handleOpenResume}
                />
            </div>

            <CodeRevealOverlay />
        </div>
    )
}
