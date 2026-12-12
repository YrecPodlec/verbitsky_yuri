"use client";

import React, { useEffect, useRef, useState } from 'react';
import styles from './welcome.module.scss';
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { SOCIAL_LINKS } from "@/app/[locale]/shared";
import { dataProjects } from "@/app/[locale]/shared/data/projects";

const TECH_ICONS = [
    { id: "next", label: "Next.js", src: "/ico/next.svg" },
    { id: "nest", label: "NestJS", src: "/ico/nest.svg" },
    { id: "react", label: "React", src: "/ico/react.svg" },
    { id: "ts", label: "TypeScript", src: "/ico/ts.svg" },
] as const;

const CountUpStat = ({
    target,
    suffix = "",
    label,
}: {
    target: number;
    suffix?: string;
    label: string;
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: "some" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReduced) {
            setCount(target);
            return;
        }

        const duration = 900;
        const start = performance.now();
        let rafId = 0;

        const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
                rafId = window.requestAnimationFrame(animate);
            }
        };

        rafId = window.requestAnimationFrame(animate);
        return () => window.cancelAnimationFrame(rafId);
    }, [isInView, target]);

    return (
        <div ref={ref} className={styles.boxOfBtns}>
            <div className={styles.circle}>
                <span className={styles.circleRing} aria-hidden="true" />
                <span className={styles.circleValue}>
                    {count}
                    {suffix}
                </span>
            </div>
            <span className={styles.statLabel}>{label}</span>
        </div>
    );
};

const Welcome = () => {
    const t = useTranslations('welcome');
    const btn = useTranslations('navbar');
    const line = useTranslations('fastLine');

    const [isMinimized, setIsMinimized] = useState(false);
    const [isMaximized, setIsMaximized] = useState(false);
    const [isClosed, setIsClosed] = useState(false);
    const [helpOpen, setHelpOpen] = useState(false);
    const [cpuUsage, setCpuUsage] = useState(14);

    // Scroll parallax for hero stage
    const heroStageRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroStageRef,
        offset: ["start start", "end start"],
    });
    const photoParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);
    const statsParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);

    // Smooth 3D tilt for hero portrait
    const rawRotateX = useMotionValue(0);
    const rawRotateY = useMotionValue(0);
    const tiltX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
    const tiltY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

    const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rawRotateY.set(px * 9);
        rawRotateX.set(-py * 7);
    };

    const handlePortraitLeave = () => {
        rawRotateX.set(0);
        rawRotateY.set(0);
    };

    // Subtle live CPU ticker in Win98 status bar
    useEffect(() => {
        const values = [12, 15, 11, 18, 14, 16, 13, 19];
        let idx = 0;
        const interval = window.setInterval(() => {
            idx = (idx + 1) % values.length;
            setCpuUsage(values[idx]);
        }, 2600);
        return () => window.clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "F1") {
                e.preventDefault();
                setHelpOpen((prev) => !prev);
            } else if (e.key === "Escape" && helpOpen) {
                setHelpOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [helpOpen]);

    const marqueeItems = [
        line('design'),
        line('wdev'),
        line('prog'),
        line('ai'),
        line('fuls'),
    ];

    return (
        <section className={styles.wrapper}>
            <section ref={heroStageRef} className={`${styles.section} ${styles.heroStage}`}>
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={styles.statusBanner}
                >
                    <span className={styles.statusLed} aria-hidden="true" />
                    <span>{t('statusBanner')}</span>
                </motion.div>

                <div className={styles.content}>
                    <motion.div
                        style={{ y: statsParallaxY }}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className={styles.btnsWithText}
                    >
                        <div className={styles.blockBtns}>
                            <CountUpStat target={dataProjects.length} suffix="+" label={t('projects')} />
                            <CountUpStat target={4} suffix="+" label={t('experience')} />
                        </div>
                        <a href="#contacts" className={`win98-btn ${styles.ctaBtn} ${styles.ctaPrimary}`}>
                            {btn('contacts')}
                        </a>
                    </motion.div>

                    <motion.div
                        style={{
                            y: photoParallaxY,
                            rotateX: tiltX,
                            rotateY: tiltY,
                            transformPerspective: 900,
                        }}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        onMouseMove={handlePortraitMove}
                        onMouseLeave={handlePortraitLeave}
                        className={styles.photo}
                    >
                        <div className={styles.photoAura} aria-hidden="true" />
                        <Image
                            src="/welcome.png"
                            alt={t('name')}
                            fill
                            sizes="(max-width: 768px) 95vw, 65vw"
                            priority
                        />
                    </motion.div>

                    <motion.div
                        style={{ y: statsParallaxY }}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className={styles.btnsWithText}
                    >
                        <div className={styles.blockBtns}>
                            <CountUpStat target={9} suffix="+" label={t('libs')} />
                            <CountUpStat target={2} suffix="+" label={t('frameworks')} />
                        </div>
                        <a href="#info" className={`win98-btn ${styles.ctaBtn}`}>
                            {btn('more')}
                        </a>
                    </motion.div>
                </div>
            </section>

            <div className={styles.sliderText} aria-label="Specializations">
                <div className={styles.marquee}>
                    <div className={styles.marqueeContent}>
                        {marqueeItems.map((item, idx) => (
                            <React.Fragment key={`a-${idx}`}>
                                <span className={styles.marqueeItem}>{item}</span>
                                <span className={styles.marqueeDiamond} aria-hidden="true">◆</span>
                            </React.Fragment>
                        ))}
                    </div>
                    <div className={styles.marqueeContent} aria-hidden="true">
                        {marqueeItems.map((item, idx) => (
                            <React.Fragment key={`b-${idx}`}>
                                <span className={styles.marqueeItem}>{item}</span>
                                <span className={styles.marqueeDiamond}>◆</span>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            <section className={styles.section} id="info">
                <div className={`${styles.contacts} ${isMaximized ? styles.contactsMaximized : ""}`}>
                    {isClosed ? (
                        <div className={styles.restoreBox}>
                            <button
                                type="button"
                                className={styles.restoreBtn}
                                onClick={() => {
                                    setIsClosed(false);
                                    setIsMinimized(false);
                                }}
                            >
                                {t('restoreWindow')}
                            </button>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            whileHover={isMaximized ? undefined : { y: -4 }}
                            className={`${styles.contentWindow} window window-white`}
                        >
                            <div className="title-bar title-bar-white">
                                <div className="title-bar-text">{t('windowTitle')}</div>
                                <div className="title-bar-controls">
                                    <button
                                        type="button"
                                        aria-label="Minimize"
                                        onClick={() => setIsMinimized((prev) => !prev)}
                                    />
                                    <button
                                        type="button"
                                        aria-label={isMaximized ? "Restore" : "Maximize"}
                                        onClick={() => {
                                            setIsMinimized(false);
                                            setIsMaximized((prev) => !prev);
                                        }}
                                    />
                                    <button
                                        type="button"
                                        aria-label="Close"
                                        onClick={() => {
                                            setIsMaximized(false);
                                            setIsClosed(true);
                                        }}
                                    />
                                </div>
                            </div>

                            {!isMinimized && (
                                <div className={`${styles.bodyWindow} window-body window-body-white`}>
                                    <p className={styles.leadText}>{t('windowBody')}</p>
                                    <p className={styles.roleText}>{t('role')}</p>
                                    <h1 className={styles.heroName}>{t('name')}</h1>
                                    <div className={styles.boxItems}>
                                        {TECH_ICONS.map((icon) => (
                                            <motion.div
                                                key={icon.id}
                                                whileHover={{ y: -4, scale: 1.08 }}
                                                transition={{ duration: 0.2 }}
                                                className={styles.techTile}
                                                title={icon.label}
                                            >
                                                <div className={styles.boxItemIco}>
                                                    <Image
                                                        src={icon.src}
                                                        alt={icon.label}
                                                        fill
                                                        sizes="52px"
                                                    />
                                                </div>
                                                <span className={styles.techTileLabel}>{icon.label}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="status-bar">
                                <button
                                    type="button"
                                    className={`status-bar-field ${styles.statusHelpBtn}`}
                                    onClick={() => setHelpOpen(true)}
                                >
                                    {t('statusHelp')}
                                </button>
                                <p className="status-bar-field">{t('statusSlide')}</p>
                                <p className="status-bar-field">
                                    {t('statusCpu')}: {cpuUsage}%
                                </p>
                            </div>
                        </motion.div>
                    )}

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.45, delay: 0.08 }}
                        className={styles.links}
                    >
                        <h2 className={styles.socialHeading}>{t('media')}</h2>
                        <div className={styles.linksList}>
                            {SOCIAL_LINKS.map((social) => (
                                <motion.a
                                    key={social.id}
                                    href={social.href}
                                    target={social.external ? "_blank" : undefined}
                                    rel={social.external ? "noopener noreferrer" : undefined}
                                    aria-label={social.label}
                                    title={social.label}
                                    className={`win98-btn ${styles.socialBtn}`}
                                    whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0,255,255,0.75)" }}
                                    whileTap={{ scale: 0.94 }}
                                >
                                    <span className={styles.mediaBtn}>
                                        <Image src={social.icon} alt="" fill sizes="32px" />
                                    </span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {helpOpen && (
                <div
                    className={styles.helpOverlay}
                    onClick={() => setHelpOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={t('helpTitle')}
                >
                    <div
                        className={`${styles.helpWindow} window`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="title-bar">
                            <div className="title-bar-text">{t('helpTitle')}</div>
                            <div className="title-bar-controls">
                                <button
                                    type="button"
                                    aria-label="Close"
                                    onClick={() => setHelpOpen(false)}
                                />
                            </div>
                        </div>
                        <div className={`${styles.helpBody} window-body`}>
                            <p className={styles.helpIntro}>{t('helpIntro')}</p>
                            <p className={styles.helpTips}>{t('helpTips')}</p>
                            <div className={styles.helpActions}>
                                <button type="button" onClick={() => setHelpOpen(false)}>
                                    {t('helpClose')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Welcome;
