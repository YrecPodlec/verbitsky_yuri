"use client";

import React, { useEffect, useState } from 'react';
import styles from './contacts.module.scss';
import { CONTACT_INFO, SOCIAL_LINKS, Title } from "@/app/[locale]/shared";
import Image from "next/image";
import { useTranslations } from 'next-intl';
import { motion } from "motion/react";

const NAME_REGEX = /^[\p{L}\s'-]{2,50}$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_REGEX = /^(?=.{10,1000}$)(?!.*<[^>]+>)[\s\S]*$/;

type ModalState =
    | { kind: "closed" }
    | { kind: "error" }
    | { kind: "success"; delivered: boolean; mailtoUrl: string };

const Contacts = () => {
    const t = useTranslations('contacts');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [touched, setTouched] = useState({ name: false, email: false, message: false });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [copied, setCopied] = useState(false);
    const [modal, setModal] = useState<ModalState>({ kind: "closed" });

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const nameOk = NAME_REGEX.test(trimmedName);
    const emailOk = EMAIL_REGEX.test(trimmedEmail);
    const messageOk = MESSAGE_REGEX.test(trimmedMessage);

    const showNameError = touched.name && !nameOk;
    const showEmailError = touched.email && !emailOk;
    const showMessageError = touched.message && !messageOk;
    const hasVisibleError = showNameError || showEmailError || showMessageError;

    const statusBarText = isSubmitting
        ? t('statusSending')
        : hasVisibleError
            ? t('statusCheck')
            : t('statusReady');

    useEffect(() => {
        if (modal.kind === "closed") return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setModal({ kind: "closed" });
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [modal.kind]);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_INFO.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = CONTACT_INFO.mailtoHref;
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setTouched({ name: true, email: true, message: true });

        if (!nameOk || !emailOk || !messageOk) {
            setModal({ kind: "error" });
            return;
        }

        const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
        const body = encodeURIComponent(
            `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
        );
        const mailtoUrl = `${CONTACT_INFO.mailtoHref}?subject=${subject}&body=${body}`;

        setIsSubmitting(true);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    message: trimmedMessage,
                }),
            });

            if (!response.ok) {
                setModal({ kind: "error" });
                return;
            }

            const data = (await response.json()) as { ok?: boolean; delivered?: boolean };
            setModal({
                kind: "success",
                delivered: Boolean(data.delivered),
                mailtoUrl,
            });
            setName('');
            setEmail('');
            setMessage('');
            setTouched({ name: false, email: false, message: false });
        } catch {
            setModal({
                kind: "success",
                delivered: false,
                mailtoUrl,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={styles.section} id="contacts">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4 }}
            >
                <Title title={t('title')} windowTitle={t('windowTitle')} />
            </motion.div>

            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
            >
                <div className={`window ${styles.composerWindow}`}>
                    <div className="title-bar">
                        <div className="title-bar-text">{t('formWindowTitle')}</div>
                        <div className="title-bar-controls" aria-hidden="true">
                            <button type="button" tabIndex={-1} aria-label="Minimize" />
                            <button type="button" tabIndex={-1} aria-label="Maximize" />
                            <button type="button" tabIndex={-1} aria-label="Close" />
                        </div>
                    </div>

                    <div className={`window-body ${styles.composerBody}`}>
                        <form className={styles.blockInputs} onSubmit={handleSubmit} noValidate>
                            <div
                                className={`${styles.inputBox} field-row-stacked ${showNameError ? styles.error : ''}`}
                            >
                                <label htmlFor="contact-name">{t('form.name')}</label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder={t('form.namePlaceholder')}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                                    aria-invalid={showNameError}
                                />
                                {showNameError && (
                                    <span className={styles.errorText} role="alert">
                                        {t('errors.name')}
                                    </span>
                                )}
                            </div>

                            <div
                                className={`${styles.inputBox} field-row-stacked ${showEmailError ? styles.error : ''}`}
                            >
                                <label htmlFor="contact-email">{t('form.email')}</label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder={t('form.emailPlaceholder')}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                                    aria-invalid={showEmailError}
                                />
                                {showEmailError && (
                                    <span className={styles.errorText} role="alert">
                                        {t('errors.email')}
                                    </span>
                                )}
                            </div>

                            <div
                                className={`${styles.inputBox} field-row-stacked ${showMessageError ? styles.error : ''}`}
                            >
                                <label htmlFor="contact-message">{t('form.message')}</label>
                                <textarea
                                    id="contact-message"
                                    placeholder={t('form.messagePlaceholder')}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                                    aria-invalid={showMessageError}
                                />
                                {showMessageError && (
                                    <span className={styles.errorText} role="alert">
                                        {t('errors.message')}
                                    </span>
                                )}
                            </div>

                            <div className={styles.btn}>
                                <button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? t('form.sending') : t('form.submit')}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="status-bar">
                        <p className="status-bar-field">{statusBarText}</p>
                        <p className="status-bar-field">UTF-8</p>
                    </div>
                </div>

                <div className={styles.blockText}>
                    <p>{t('alternative')}</p>
                    <p className={styles.socialPrompt}>{t('social')}</p>

                    <div className={styles.linksList}>
                        {SOCIAL_LINKS.map((social) => (
                            <motion.a
                                key={social.id}
                                href={social.href}
                                target={social.external ? "_blank" : undefined}
                                rel={social.external ? "noopener noreferrer" : undefined}
                                aria-label={social.label}
                                title={social.label}
                                className={`win98-btn ${styles.socialBtn}`}
                                whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0,255,255,0.75)" }}
                                whileTap={{ scale: 0.94 }}
                            >
                                <span className={styles.mediaBtn}>
                                    <Image src={social.icon} alt="" fill sizes="32px" />
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    <div className={styles.links}>
                        <div className={styles.emailRow}>
                            <a href={CONTACT_INFO.mailtoHref}>{CONTACT_INFO.email}</a>
                            <button
                                type="button"
                                className={styles.copyBtn}
                                onClick={handleCopyEmail}
                            >
                                {copied ? t('copied') : t('copyEmail')}
                            </button>
                        </div>
                        <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
                    </div>
                </div>
            </motion.div>

            {modal.kind !== "closed" && (
                <div
                    className={styles.errorModal}
                    onClick={() => setModal({ kind: "closed" })}
                    role="dialog"
                    aria-modal="true"
                    aria-label={
                        modal.kind === "error"
                            ? t('modal.errorTitle')
                            : t('modal.successTitle')
                    }
                >
                    <div
                        className={`${styles.windows} window`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="title-bar">
                            <div className="title-bar-text">
                                {modal.kind === "error"
                                    ? t('modal.errorTitle')
                                    : t('modal.successTitle')}
                            </div>
                            <div className="title-bar-controls">
                                <button
                                    type="button"
                                    aria-label="Close"
                                    onClick={() => setModal({ kind: "closed" })}
                                />
                            </div>
                        </div>
                        <div className={`${styles.windBody} window-body`}>
                            <p>
                                {modal.kind === "error"
                                    ? t('modal.errorMessage')
                                    : modal.delivered
                                        ? t('modal.successDelivered')
                                        : t('modal.successFallback')}
                            </p>
                            <div className={styles.modalButtons}>
                                {modal.kind === "success" && !modal.delivered && (
                                    <a
                                        href={modal.mailtoUrl}
                                        className="win98-btn"
                                    >
                                        {t('modal.openMailApp')} ↗
                                    </a>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setModal({ kind: "closed" })}
                                >
                                    {t('modal.ok')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Contacts;
