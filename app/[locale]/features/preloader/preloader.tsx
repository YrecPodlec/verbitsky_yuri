"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from "./preloader.module.scss";

const STORAGE_KEY = "yv_win98_boot_seen";

export default function Win98Preloader() {
    const t = useTranslations("preloader");
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [isFading, setIsFading] = useState(false);

    const dismiss = useCallback(() => {
        setIsFading(true);
        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
            // ignore storage errors in restricted contexts
        }
        window.setTimeout(() => {
            setIsVisible(false);
        }, 220);
    }, []);

    useEffect(() => {
        try {
            const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
            const prefersReduced =
                typeof window !== "undefined" &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            if (alreadySeen || prefersReduced) {
                return;
            }
        } catch {
            return;
        }

        setIsVisible(true);

        const timer = window.setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    window.clearInterval(timer);
                    window.setTimeout(dismiss, 140);
                    return 100;
                }
                return Math.min(prev + 4, 100);
            });
        }, 28);

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                window.clearInterval(timer);
                dismiss();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.clearInterval(timer);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [dismiss]);

    if (!isVisible) return null;

    const currentYear = new Date().getFullYear();

    return (
        <div
            className={`${styles.preloader} ${isFading ? styles.fading : ""}`}
            onClick={dismiss}
            role="status"
            aria-live="polite"
        >
            <div className={styles.logo}>
                <Image
                    src="/ico/win98.svg"
                    alt="Windows 98"
                    width={112}
                    height={112}
                    priority
                />
            </div>

            <div className={styles.text}>
                <p className={styles.title}>{t("title")}</p>
                <p className={styles.subtitle}>{t("subtitle")}</p>
            </div>

            <div className={styles.progressContainer}>
                <div
                    className={styles.progressBar}
                    style={{ width: `${progress}%` }}
                />
            </div>

            <p className={styles.skipHint}>{t("skip")}</p>
            <p className={styles.copyright}>© Yuri Verbitsky 2025–{currentYear}</p>
        </div>
    );
}
