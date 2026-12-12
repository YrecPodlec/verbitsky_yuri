"use client";

import React, { useEffect, useRef } from 'react';
import Image from "next/image";
import styles from './back.module.scss';

interface IProps {
    img: string;
}

const Background = ({ img }: IProps) => {
    const spotlightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = spotlightRef.current;
        if (!el) return;

        const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const mediaCoarse = window.matchMedia("(pointer: coarse)");
        if (mediaReduced.matches || mediaCoarse.matches) return;

        let rafId = 0;
        let targetX = window.innerWidth * 0.5;
        let targetY = window.innerHeight * 0.35;
        let currentX = targetX;
        let currentY = targetY;

        const onPointerMove = (e: PointerEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
            if (!rafId) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        const tick = () => {
            currentX += (targetX - currentX) * 0.16;
            currentY += (targetY - currentY) * 0.16;
            el.style.setProperty("--mx", `${currentX}px`);
            el.style.setProperty("--my", `${currentY}px`);

            if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
                rafId = window.requestAnimationFrame(tick);
            } else {
                rafId = 0;
            }
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onPointerMove);
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <>
            <div className={styles.back} aria-hidden="true">
                <Image src={img} alt="" fill sizes="100vw" priority className={styles.gridImg} />
                <div className={styles.ambientOrbs} />
                <div ref={spotlightRef} className={styles.spotlight}>
                    <div className={styles.neonGrid} />
                </div>
            </div>
            <div className={styles.crtOverlay} aria-hidden="true" />
        </>
    );
};

export default Background;
