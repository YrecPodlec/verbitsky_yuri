"use client";

import React, { useRef } from 'react';
import Image from "next/image";
import styles from './waveBlock.module.scss';
import { Title } from "@/app/[locale]/shared";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "motion/react";

const WaveDivider = ({ flip = false }: { flip?: boolean }) => (
    <svg
        className={`${styles.waveSvg} ${flip ? styles.waveBottom : styles.waveTop}`}
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
    >
        <path
            d="M0,48 C60,48 90,14 144,14 C198,14 234,48 288,48 C342,48 378,14 432,14 C486,14 522,48 576,48 C630,48 666,14 720,14 C774,14 810,48 864,48 C918,48 954,14 1008,14 C1062,14 1098,48 1152,48 C1206,48 1242,14 1296,14 C1350,14 1386,48 1440,48 L1440,0 L0,0 Z"
            fill="#090910"
        />
        <path
            d="M0,48 C60,48 90,14 144,14 C198,14 234,48 288,48 C342,48 378,14 432,14 C486,14 522,48 576,48 C630,48 666,14 720,14 C774,14 810,48 864,48 C918,48 954,14 1008,14 C1062,14 1098,48 1152,48 C1206,48 1242,14 1296,14 C1350,14 1386,48 1440,48"
            fill="none"
            stroke="#FF0066"
            strokeWidth="12"
        />
    </svg>
);

const WaveBlock = () => {
    const t = useTranslations('navbar');
    const text = useTranslations('aboutText');

    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const pcY = useTransform(scrollYProgress, [0, 1], [36, -36]);
    const pcRotate = useTransform(scrollYProgress, [0, 1], [-18, -8]);
    const floppyY = useTransform(scrollYProgress, [0, 1], [-28, 38]);
    const floppyRotate = useTransform(scrollYProgress, [0, 1], [10, 26]);

    return (
        <motion.section
            ref={sectionRef}
            className={styles.section}
            id="about"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
        >
            <WaveDivider />

            <div className={styles.decorLayer} aria-hidden="true">
                <motion.div
                    className={styles.decorPc}
                    style={{ y: pcY, rotate: pcRotate }}
                >
                    <Image
                        src="/about-pc.png"
                        alt=""
                        fill
                        sizes="240px"
                    />
                </motion.div>
                <motion.div
                    className={styles.decorFloppy}
                    style={{ y: floppyY, rotate: floppyRotate }}
                >
                    <Image
                        src="/about-floppy.png"
                        alt=""
                        fill
                        sizes="130px"
                    />
                </motion.div>
            </div>

            <div className={styles.box}>
                <Title title={t('about')} windowTitle={text('windowTitle')} />

                <div className={styles.content}>
                    <motion.article
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.45 }}
                        className={`window window-white ${styles.notepadWindow}`}
                    >
                        <div className="title-bar title-bar-white">
                            <div className="title-bar-text">{text('cardOneTitle')}</div>
                            <div className="title-bar-controls" aria-hidden="true">
                                <button type="button" tabIndex={-1} aria-label="Minimize" />
                                <button type="button" tabIndex={-1} aria-label="Maximize" />
                                <button type="button" tabIndex={-1} aria-label="Close" />
                            </div>
                        </div>
                        <div className={`window-body window-body-white ${styles.notepadBody}`}>
                            <p>{text('first')}</p>
                            <p>{text('second')}</p>
                        </div>
                    </motion.article>

                    <motion.article
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className={`window window-white ${styles.notepadWindow} ${styles.notepadSecondary}`}
                    >
                        <div className="title-bar title-bar-white">
                            <div className="title-bar-text">{text('cardTwoTitle')}</div>
                            <div className="title-bar-controls" aria-hidden="true">
                                <button type="button" tabIndex={-1} aria-label="Minimize" />
                                <button type="button" tabIndex={-1} aria-label="Maximize" />
                                <button type="button" tabIndex={-1} aria-label="Close" />
                            </div>
                        </div>
                        <div className={`window-body window-body-white ${styles.notepadBody}`}>
                            <p className={styles.italicNote}>{text('third')}</p>
                        </div>
                    </motion.article>
                </div>
            </div>

            <WaveDivider flip />
        </motion.section>
    );
};

export default WaveBlock;
