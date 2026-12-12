"use client";

import React, { useMemo, useState } from 'react';
import { dataLanguage, Flag } from "@/app/[locale]/shared";
import { ContinentKey } from "@/app/[locale]/shared/data/languages";
import { AppLocale } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { motion } from "motion/react";
import styles from './languages.module.scss';

interface LanguagesProps {
    onSelect?: () => void;
}

type ContinentFilter = "all" | ContinentKey;

const Languages = ({ onSelect }: LanguagesProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [activeContinent, setActiveContinent] = useState<ContinentFilter>("all");
    const currentLocale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const t = useTranslations("languageModal");

    const totalRegions = useMemo(
        () => dataLanguage.reduce((acc, c) => acc + c.countries.length, 0),
        []
    );

    const query = searchTerm.trim().toLowerCase();

    const filteredData = useMemo(() => {
        return dataLanguage
            .filter((section) => activeContinent === "all" || section.key === activeContinent)
            .map((section) => ({
                ...section,
                countries: section.countries.filter((country) => {
                    if (!query) return true;
                    return (
                        country.label.toLowerCase().includes(query) ||
                        country.country.toLowerCase().includes(query) ||
                        country.englishName.toLowerCase().includes(query) ||
                        country.locale.toLowerCase().includes(query) ||
                        country.keywords.some((kw) => kw.includes(query))
                    );
                }),
            }))
            .filter((section) => section.countries.length > 0);
    }, [activeContinent, query]);

    const handleSwitchLocale = (targetLocale: AppLocale) => {
        onSelect?.();
        if (targetLocale !== currentLocale) {
            router.replace(pathname, { locale: targetLocale });
        }
    };

    const resetFilters = () => {
        setSearchTerm("");
        setActiveContinent("all");
    };

    return (
        <section className={styles.section}>
            <div className={styles.toolbar}>
                <div className={styles.continentTabs} role="tablist" aria-label={t("allContinents")}>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeContinent === "all"}
                        className={`${styles.tabBtn} ${activeContinent === "all" ? styles.tabBtnActive : ""}`}
                        onClick={() => setActiveContinent("all")}
                    >
                        <span>{t("allContinents")}</span>
                        <span className={styles.tabCount}>{totalRegions}</span>
                    </button>

                    {dataLanguage.map((continent) => {
                        const isSelected = activeContinent === continent.key;
                        return (
                            <button
                                key={continent.key}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                className={`${styles.tabBtn} ${isSelected ? styles.tabBtnActive : ""}`}
                                onClick={() => setActiveContinent(continent.key)}
                            >
                                <span className={styles.continentCode}>{continent.code}</span>
                                <span>{t(`continents.${continent.key}`)}</span>
                                <span className={styles.tabCount}>{continent.countries.length}</span>
                            </button>
                        );
                    })}
                </div>

                <div className={styles.searchWrap}>
                    <span className={styles.searchIcon} aria-hidden="true">⌕</span>
                    <input
                        type="search"
                        className={styles.searchInput}
                        placeholder={t("searchPlaceholder")}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label={t("searchPlaceholder")}
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            className={styles.clearBtn}
                            onClick={() => setSearchTerm("")}
                            aria-label={t("clearSearch")}
                        >
                            ×
                        </button>
                    )}
                </div>
            </div>

            <div className={styles.bodyArea}>
                {filteredData.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={styles.emptyState}
                    >
                        <p>{t("empty")}</p>
                        <button type="button" onClick={resetFilters}>
                            {t("resetFilters")}
                        </button>
                    </motion.div>
                ) : (
                    filteredData.map((continent) => (
                        <motion.div
                            key={continent.key}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22 }}
                            className={styles.continentBlock}
                        >
                            <div className={styles.continentHeader}>
                                <span className={styles.headerCode}>{continent.code}</span>
                                <h3 className={styles.continentTitle}>
                                    {t(`continents.${continent.key}`)}
                                </h3>
                                <span className={styles.headerLine} aria-hidden="true" />
                                <span className={styles.headerCount}>{continent.countries.length}</span>
                            </div>

                            <div className={styles.listCountries}>
                                {continent.countries.map((item, idx) => {
                                    const isActive = item.locale === currentLocale;
                                    return (
                                        <motion.button
                                            type="button"
                                            key={item.id}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.18, delay: Math.min(idx * 0.025, 0.2) }}
                                            whileHover={{ y: -3 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`${styles.country} ${isActive ? styles.activeCountry : ""}`}
                                            onClick={() => handleSwitchLocale(item.locale)}
                                            aria-current={isActive ? "true" : undefined}
                                        >
                                            <Flag src={item.flag} alt={item.country} />

                                            <div className={styles.names}>
                                                <span className={styles.countryName}>{item.country}</span>
                                                <span className={styles.langLabel}>
                                                    {item.label}
                                                    {item.label !== item.englishName ? ` · ${item.englishName}` : ""}
                                                </span>
                                            </div>

                                            <div className={styles.rightMeta}>
                                                <span className={styles.isoPill}>
                                                    {item.locale.toUpperCase()}
                                                </span>
                                                {isActive && (
                                                    <span className={styles.activeTag}>
                                                        <span className={styles.activeDot} aria-hidden="true" />
                                                        {t("active")}
                                                    </span>
                                                )}
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </section>
    );
};

export default Languages;
