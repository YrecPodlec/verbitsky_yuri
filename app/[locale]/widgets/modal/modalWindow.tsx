"use client";

import React, { ReactNode, useEffect } from 'react';
import Image from "next/image";
import styles from './modalWindow.module.scss';
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";

interface ModalWindowProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    content: ReactNode;
}

const ModalWindow = ({ isOpen, onClose, title, content }: ModalWindowProps) => {
    const t = useTranslations("languageModal");
    const locale = useLocale();

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={styles.windowMain}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label={title ?? t("title")}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                >
                    <motion.div
                        className={`${styles.windowContentMain} window`}
                        onClick={(event) => event.stopPropagation()}
                        initial={{ opacity: 0, scale: 0.93, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    >
                        <div className={`title-bar ${styles.titleBar}`}>
                            <div className={styles.titleLeft}>
                                <span className={styles.globeIcon} aria-hidden="true">
                                    <Image src="/ico/World.svg" alt="" fill sizes="18px" />
                                </span>
                                <span className="title-bar-text">{title ?? t("title")}</span>
                            </div>
                            <div className="title-bar-controls">
                                <button type="button" aria-label="Close" onClick={onClose} />
                            </div>
                        </div>

                        <div className={styles.cyberHeader}>
                            <span className={styles.cyberSubtitle}>{t("subtitle")}</span>
                            <span className={styles.currentChip}>
                                <span className={styles.currentLed} aria-hidden="true" />
                                {locale.toUpperCase()}
                            </span>
                        </div>

                        <div className={styles.windowsBodyContent}>
                            {content}
                        </div>

                        <div className="status-bar">
                            <p className="status-bar-field">{t("statusReady")}</p>
                            <p className="status-bar-field">{t("statusLocales")}</p>
                            <p className="status-bar-field">{t("statusEsc")}</p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ModalWindow;
