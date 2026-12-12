"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import styles from "./crtToggle.module.scss";

const CRT_STORAGE_KEY = "yv_crt_mode";

export default function CrtToggle() {
    const t = useTranslations("navbar");
    const [enabled, setEnabled] = useState(true);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(CRT_STORAGE_KEY);
            const initial = saved === null ? true : saved === "on";
            setEnabled(initial);
            document.documentElement.dataset.crt = initial ? "on" : "off";
        } catch {
            document.documentElement.dataset.crt = "on";
        }
    }, []);

    const toggle = () => {
        setEnabled((prev) => {
            const next = !prev;
            document.documentElement.dataset.crt = next ? "on" : "off";
            try {
                localStorage.setItem(CRT_STORAGE_KEY, next ? "on" : "off");
            } catch {
                // ignore storage errors
            }
            return next;
        });
    };

    return (
        <button
            type="button"
            className={`${styles.crtBtn} ${enabled ? styles.crtOn : ""}`}
            onClick={toggle}
            aria-pressed={enabled}
            title={t("crtTitle")}
        >
            <span className={`${styles.led} ${enabled ? styles.ledOn : ""}`} aria-hidden="true" />
            <span>{t("crtLabel")}</span>
        </button>
    );
}
