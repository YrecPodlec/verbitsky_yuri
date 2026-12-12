"use client";

import React from 'react';
import { Title, Window } from "@/app/[locale]/shared";
import styles from './skills.module.scss';
import { Tabs } from "@/app/[locale]/features";
import { skillsData } from "@/app/[locale]/shared/data/tabs";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";

const Skills = () => {
    const tTabs = useTranslations('tabs');
    const tSkills = useTranslations('skills');

    const tabPanels = skillsData.map((tab) => {
        const categoryLabel = tSkills(`categories.${tab.key}`);
        return {
            id: tab.key,
            title: categoryLabel,
            content: (
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={styles.tabPanel}
                >
                    <h3 className={styles.categoryTitle}>
                        {categoryLabel.toUpperCase()}
                    </h3>

                    <div className={styles.skillList}>
                        {tab.skills.map((skill, index) => (
                            <motion.div
                                key={`${tab.key}-${skill.label}`}
                                initial={{ opacity: 0, x: -18 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.28, delay: index * 0.06 }}
                                className={styles.skillItem}
                            >
                                <div className={styles.skillHeader}>
                                    <div className={styles.imageBox}>
                                        <div className={styles.skillPhoto}>
                                            <Image
                                                src={skill.ico}
                                                alt={skill.label}
                                                fill
                                                sizes="56px"
                                                style={{ objectFit: "contain", padding: "6px" }}
                                            />
                                        </div>
                                        <span className={styles.skillText}>{skill.label}</span>
                                    </div>
                                    <span className={styles.progressProc}>{skill.progress}</span>
                                </div>

                                <div
                                    className={`${styles.contentBar} progress-indicator segmented`}
                                    role="progressbar"
                                    aria-label={skill.label}
                                    aria-valuenow={parseInt(skill.progress, 10)}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                >
                                    <motion.span
                                        className={`progress-indicator-bar ${styles.barFill}`}
                                        initial={{ width: "0%" }}
                                        animate={{ width: skill.progress }}
                                        transition={{ duration: 0.65, delay: 0.1 + index * 0.06, ease: "easeOut" }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className={styles.intoWindow}>
                        <Window title={categoryLabel} statusBar={tSkills('systemNote')}>
                            <div className={styles.descriptionText}>
                                {tTabs(tab.key).split('\n\n').map((paragraph, i) => (
                                    <p key={i}>{paragraph}</p>
                                ))}
                            </div>
                        </Window>
                    </div>
                </motion.div>
            ),
        };
    });

    return (
        <section className={styles.section} id="skills">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4 }}
            >
                <Title title={tSkills('title')} windowTitle={tSkills('windowTitle')} />
            </motion.div>

            <Tabs panels={tabPanels} />
        </section>
    );
};

export default Skills;
