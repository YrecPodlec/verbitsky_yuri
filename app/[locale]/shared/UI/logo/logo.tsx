"use client";

import React from 'react';
import styles from './logo.module.scss';
import { useTranslations } from "next-intl";

const Logo = () => {
    const t = useTranslations("navbar");

    return (
        <a href="#top" className={styles.logo} aria-label={t("backToTop")}>
            <span className={styles.emblem} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges">
                    <rect x="1" y="1" width="22" height="22" fill="#090d24" stroke="#00FFFF" strokeWidth="1.5" />
                    {/* 4-pane cyber Win98 pixel prism */}
                    <rect x="4" y="4" width="6" height="6" fill="#FF0066" />
                    <rect x="12" y="4" width="6" height="6" fill="#00FF66" />
                    <rect x="4" y="12" width="6" height="6" fill="#0088FF" />
                    <rect x="12" y="12" width="6" height="6" fill="#FFD60A" />
                    {/* Pixel glint */}
                    <rect x="18" y="18" width="2" height="2" fill="#00FFFF" />
                </svg>
            </span>

            <span className={styles.wordmark}>
                <span className={styles.brandName}>VERBITSKY</span>
                <span className={styles.extBadge}>.DEV</span>
                <span className={styles.cursor} aria-hidden="true">_</span>
            </span>
        </a>
    );
};

export default Logo;
