"use client";

import React from 'react';
import styles from './language.module.scss';
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

interface LanguageProps {
    onClick?: () => void;
    ariaExpanded?: boolean;
}

const Language = ({ onClick, ariaExpanded }: LanguageProps) => {
    const t = useTranslations("navbar");
    const locale = useLocale();

    return (
        <button
            type="button"
            className={styles.select}
            onClick={onClick}
            aria-haspopup="dialog"
            aria-expanded={ariaExpanded}
        >
            <span className={styles.ico}>
                <Image
                    src="/ico/World.svg"
                    alt=""
                    fill
                    sizes="20px"
                    style={{ objectFit: "contain" }}
                />
            </span>
            <span className={styles.label}>{t("language")}</span>
            <span className={styles.badge}>{locale.toUpperCase()}</span>
        </button>
    );
};

export default Language;
