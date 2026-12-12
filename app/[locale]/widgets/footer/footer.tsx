import React from 'react';
import styles from './footer.module.scss';
import { useTranslations } from "next-intl";
import { Logo } from "@/app/[locale]/shared";

const FOOTER_LINKS = [
    { href: "#about", key: "about" },
    { href: "#projects", key: "projects" },
    { href: "#skills", key: "skills" },
    { href: "#contacts", key: "contacts" },
] as const;

const Footer = () => {
    const tFooter = useTranslations('footer');
    const tNav = useTranslations('navbar');
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.blockText}>
                    <div className={styles.yuri}>
                        {tFooter('rights')} · 2025–{currentYear}
                    </div>
                    <div className={styles.logo}>
                        <Logo />
                    </div>
                    <div className={styles.footerDown}>
                        <div className={styles.credits}>
                            <p>{tFooter('developer')}</p>
                            <p>{tFooter('design')}</p>
                        </div>
                        <nav className={styles.footerNav} aria-label="Footer navigation">
                            {FOOTER_LINKS.map((item) => (
                                <a
                                    key={item.key}
                                    href={item.href}
                                    className={`win98-btn ${styles.footerBtn}`}
                                >
                                    {tNav(item.key)}
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
