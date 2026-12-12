"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { Title, Window } from "@/app/[locale]/shared";
import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from './projects.module.scss';
import { Pagination } from "@/app/[locale]/features";
import { dataProjects, ProjectItem } from "@/app/[locale]/shared/data/projects";
import { motion } from "motion/react";

interface ProjectCardProps {
    project: ProjectItem;
    index: number;
    title: string;
    category: string;
    viewDetailsLabel: string;
    openLiveLabel: string;
    currentSiteLabel: string;
    onSelect: (project: ProjectItem) => void;
}

const AnimatedProjectCard = ({
    project,
    index,
    title,
    category,
    viewDetailsLabel,
    openLiveLabel,
    currentSiteLabel,
    onSelect,
}: ProjectCardProps) => {
    const displayUrl = project.href.replace(/^https?:\/\//, "").replace(/\/$/, "");

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.32,
                delay: index * 0.08,
                ease: "easeOut",
            }}
            whileHover={{ y: -7 }}
            className={styles.boxInner}
        >
            <Window title={title}>
                <div className={styles.addressBar} aria-hidden="true">
                    <span className={styles.addressLabel}>URL</span>
                    <span className={styles.addressValue}>{displayUrl}</span>
                </div>

                <button
                    type="button"
                    className={styles.previewTrigger}
                    onClick={() => onSelect(project)}
                    aria-label={`${title} — ${viewDetailsLabel}`}
                >
                    <div className={styles.image}>
                        <Image
                            src={project.photo}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 92vw, 44vw"
                            style={{ objectFit: "cover" }}
                        />
                        <div className={styles.imageSheen} aria-hidden="true" />
                        <span className={styles.categoryBadge}>{category}</span>
                    </div>
                </button>

                <div className={styles.cardFooter}>
                    <div className={styles.stackRow}>
                        {project.stack.slice(0, 3).map((tech) => (
                            <span key={tech} className={styles.techTag}>
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className={styles.cardActions}>
                        <button
                            type="button"
                            className={styles.actionBtn}
                            onClick={() => onSelect(project)}
                        >
                            {viewDetailsLabel}
                        </button>
                        {project.isCurrentSite ? (
                            <span className={styles.currentPill}>{currentSiteLabel}</span>
                        ) : (
                            <a
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`win98-btn ${styles.actionBtn}`}
                            >
                                {openLiveLabel} ↗
                            </a>
                        )}
                    </div>
                </div>
            </Window>
        </motion.article>
    );
};

const Projects = () => {
    const tNav = useTranslations('navbar');
    const t = useTranslations('projects');
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const selectedProject = selectedIndex !== null ? dataProjects[selectedIndex] : null;

    const openProject = (project: ProjectItem) => {
        const idx = dataProjects.findIndex((p) => p.id === project.id);
        setSelectedIndex(idx >= 0 ? idx : 0);
    };

    const showPrev = useCallback(() => {
        setSelectedIndex((prev) =>
            prev === null ? null : (prev - 1 + dataProjects.length) % dataProjects.length
        );
    }, []);

    const showNext = useCallback(() => {
        setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % dataProjects.length
        );
    }, []);

    useEffect(() => {
        if (selectedIndex === null) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedIndex(null);
            } else if (e.key === "ArrowLeft") {
                showPrev();
            } else if (e.key === "ArrowRight") {
                showNext();
            }
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedIndex, showNext, showPrev]);

    return (
        <section className={styles.section} id="projects">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4 }}
            >
                <Title title={tNav('projects')} windowTitle={t('windowTitle')} />
            </motion.div>

            <p className={styles.p}>{t('subtitle')}</p>

            <div className={styles.content}>
                <Pagination
                    data={dataProjects}
                    itemsPerPage={2}
                    prevLabel={t('prevPage')}
                    nextLabel={t('nextPage')}
                    pageLabel={t('pageLabel')}
                    renderItems={(items, currentPage) => (
                        <div key={currentPage} className={styles.windowsContainer}>
                            {items.map((project, index) => (
                                <AnimatedProjectCard
                                    key={project.id}
                                    project={project}
                                    index={index}
                                    title={t(`items.${project.id}.title`)}
                                    category={t(`items.${project.id}.category`)}
                                    viewDetailsLabel={t('viewDetails')}
                                    openLiveLabel={t('openLive')}
                                    currentSiteLabel={t('currentSite')}
                                    onSelect={openProject}
                                />
                            ))}
                        </div>
                    )}
                />
            </div>

            {selectedProject && selectedIndex !== null && (
                <div
                    className={styles.modalOverlay}
                    onClick={() => setSelectedIndex(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={t(`items.${selectedProject.id}.title`)}
                >
                    <div
                        className={`${styles.modalWindow} window`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="title-bar">
                            <div className="title-bar-text">
                                {t(`items.${selectedProject.id}.title`)} ({selectedIndex + 1}/{dataProjects.length})
                            </div>
                            <div className="title-bar-controls">
                                <button
                                    type="button"
                                    aria-label="Close"
                                    onClick={() => setSelectedIndex(null)}
                                />
                            </div>
                        </div>

                        <div className={`${styles.modalBody} window-body`}>
                            <div className={styles.modalImage}>
                                <Image
                                    src={selectedProject.photo}
                                    alt={t(`items.${selectedProject.id}.title`)}
                                    fill
                                    sizes="(max-width: 768px) 92vw, 720px"
                                    style={{ objectFit: "cover" }}
                                />
                            </div>

                            <div className={styles.modalMeta}>
                                <span className={styles.modalCategory}>
                                    {t(`items.${selectedProject.id}.category`)}
                                </span>
                                <h3 className={styles.modalTitle}>
                                    {t(`items.${selectedProject.id}.title`)}
                                </h3>
                                <p className={styles.modalDescription}>
                                    {t(`items.${selectedProject.id}.description`)}
                                </p>

                                <div className={styles.modalStackBlock}>
                                    <span className={styles.modalStackLabel}>{t('techStack')}:</span>
                                    <div className={styles.stackRow}>
                                        {selectedProject.stack.map((tech) => (
                                            <span key={tech} className={styles.techTag}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.modalActions}>
                                    <div className={styles.modalNavBtns}>
                                        <button
                                            type="button"
                                            onClick={showPrev}
                                            aria-label={t('prevProject')}
                                        >
                                            ◄
                                        </button>
                                        <button
                                            type="button"
                                            onClick={showNext}
                                            aria-label={t('nextProject')}
                                        >
                                            ►
                                        </button>
                                    </div>

                                    <div className={styles.modalRightBtns}>
                                        {selectedProject.isCurrentSite ? (
                                            <span className={styles.currentPill}>
                                                {t('currentSite')}
                                            </span>
                                        ) : (
                                            <a
                                                href={selectedProject.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`win98-btn ${styles.primaryModalBtn}`}
                                            >
                                                {t('openLive')} ↗
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setSelectedIndex(null)}
                                        >
                                            {t('close')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
