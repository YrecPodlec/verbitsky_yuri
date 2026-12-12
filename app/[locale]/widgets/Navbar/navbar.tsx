"use client";

import React, { useEffect, useState } from 'react';
import styles from './navbar.module.scss';
import { Language, Logo } from "@/app/[locale]/shared";
import { CrtToggle } from "@/app/[locale]/features";
import { useTranslations } from "next-intl";
import { Languages, ModalWindow } from "@/app/[locale]/widgets";
import { motion, useScroll, useSpring } from "motion/react";

const NAV_ITEMS = [
    { id: "about", href: "#about", key: "about" },
    { id: "projects", href: "#projects", key: "projects" },
    { id: "skills", href: "#skills", key: "skills" },
    { id: "contacts", href: "#contacts", key: "contacts" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"] | "";

function formatClock(date: Date): string {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}

const Navbar = () => {
    const t = useTranslations('navbar');
    const [menuOpen, setMenuOpen] = useState(false);
    const [langModalOpen, setLangModalOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<SectionId>("");
    const [showBackTop, setShowBackTop] = useState(false);
    const [clock, setClock] = useState<string>("");

    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 28,
        restDelta: 0.001,
    });

    // Live OS tray clock
    useEffect(() => {
        const updateClock = () => setClock(formatClock(new Date()));
        updateClock();
        const interval = window.setInterval(updateClock, 15000);
        return () => window.clearInterval(interval);
    }, []);

    // Scrollspy & floating back-to-top visibility
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setShowBackTop(scrollY > 560);

            const probeY = scrollY + window.innerHeight * 0.34;
            let current: SectionId = "";

            for (const item of NAV_ITEMS) {
                const sectionEl = document.getElementById(item.id);
                if (!sectionEl) continue;
                const top = sectionEl.offsetTop;
                const bottom = top + sectionEl.offsetHeight;
                if (probeY >= top && probeY < bottom) {
                    current = item.id;
                    break;
                }
            }

            if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80) {
                current = "contacts";
            }

            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [menuOpen]);

    return (
        <>
            <header className={styles.header}>
                <div className={styles.leftGroup}>
                    <Logo />
                </div>

                <button
                    type="button"
                    className={`${styles.burgerBtn} ${menuOpen ? styles.burgerOpen : ""}`}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    <span className={styles.burgerIcon} />
                </button>

                {menuOpen && (
                    <div
                        className={styles.backdrop}
                        onClick={() => setMenuOpen(false)}
                        aria-hidden="true"
                    />
                )}

                <nav
                    id="main-navigation"
                    className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
                    aria-label="Main navigation"
                >
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <a
                                key={item.key}
                                href={item.href}
                                className={`win98-btn ${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                                aria-current={isActive ? "location" : undefined}
                                onClick={() => setMenuOpen(false)}
                            >
                                <span className={styles.navLabel}>{t(item.key)}</span>
                            </a>
                        );
                    })}
                </nav>

                <div className={styles.trayGroup}>
                    <CrtToggle />
                    <Language
                        onClick={() => {
                            setMenuOpen(false);
                            setLangModalOpen(true);
                        }}
                        ariaExpanded={langModalOpen}
                    />
                    <div
                        className={styles.trayClock}
                        title={t("onlineStatus")}
                        aria-label={t("onlineStatus")}
                    >
                        <span className={styles.onlinePulse} aria-hidden="true" />
                        <span>{clock || "--:--"}</span>
                    </div>
                </div>

                <div className={styles.progressTrack} aria-hidden="true">
                    <motion.div
                        className={styles.progressFill}
                        style={{ scaleX: smoothProgress }}
                    />
                </div>
            </header>

            <a
                href="#top"
                className={`win98-btn ${styles.backToTop} ${showBackTop ? styles.backToTopVisible : ""}`}
                aria-label={t("backToTop")}
                tabIndex={showBackTop ? 0 : -1}
            >
                ▲ {t("scrollTop")}
            </a>

            <ModalWindow
                isOpen={langModalOpen}
                onClose={() => setLangModalOpen(false)}
                content={<Languages onSelect={() => setLangModalOpen(false)} />}
            />
        </>
    );
};

export default Navbar;
