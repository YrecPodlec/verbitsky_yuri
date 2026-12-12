import type { Metadata } from "next";
import "./globals.scss";
import { Footer, Navbar } from "@/app/[locale]/widgets";
import { AppLocale, routing, SUPPORTED_LOCALES } from "@/i18n/routing";
import { hasLocale } from "use-intl";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import React from "react";
import { Background } from "@/app/[locale]/shared";
import { Win98Preloader } from "@/app/[locale]/features";

const SITE_URL = "https://verbitsky-yuri.vercel.app";

const OG_LOCALE_MAP: Record<AppLocale, string> = {
    en: "en_US",
    ru: "ru_RU",
    uk: "uk_UA",
    pl: "pl_PL",
    sr: "sr_RS",
    de: "de_DE",
    fr: "fr_FR",
    es: "es_ES",
    it: "it_IT",
    pt: "pt_PT",
    lt: "lt_LT",
    lv: "lv_LV",
    tr: "tr_TR",
    kk: "kk_KZ",
    hi: "hi_IN",
    ja: "ja_JP",
    zh: "zh_CN",
    ko: "ko_KR",
    ar: "ar_AE",
};

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const validLocale: AppLocale = hasLocale(routing.locales, locale)
        ? locale
        : routing.defaultLocale;
    const t = await getTranslations({ locale: validLocale, namespace: "metadata" });

    const alternateLanguages = Object.fromEntries(
        SUPPORTED_LOCALES.map((loc) => [loc, `/${loc}`])
    );

    return {
        metadataBase: new URL(SITE_URL),
        title: t("title"),
        description: t("description"),
        alternates: {
            canonical: `/${validLocale}`,
            languages: alternateLanguages,
        },
        openGraph: {
            title: t("title"),
            description: t("description"),
            url: `${SITE_URL}/${validLocale}`,
            siteName: "Yuri Verbitsky Portfolio",
            locale: OG_LOCALE_MAP[validLocale],
            type: "website",
            images: [
                {
                    url: "/project1.png",
                    width: 1200,
                    height: 630,
                    alt: t("title"),
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: t("title"),
            description: t("description"),
            images: ["/project1.png"],
        },
    };
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    return (
        <html lang={locale}>
            <body id="top">
                <NextIntlClientProvider>
                    <Navbar />
                    <Win98Preloader />
                    {children}
                    <Footer />
                </NextIntlClientProvider>
                <Background img="/back.png" />
            </body>
        </html>
    );
}
