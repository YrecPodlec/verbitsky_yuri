export interface SocialLinkItem {
    id: "telegram" | "whatsapp" | "mail";
    label: string;
    href: string;
    icon: string;
    external: boolean;
}

export const CONTACT_INFO = {
    email: "VerbYuri@gmail.com",
    phoneDisplay: "+7 999 943-58-77",
    phoneHref: "tel:+79999435877",
    // Replace with https://t.me/<your_username> if you prefer a public Telegram handle
    telegramHref: "https://t.me/+79999435877",
    whatsappHref: "https://wa.me/79999435877",
    mailtoHref: "mailto:VerbYuri@gmail.com",
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
    {
        id: "telegram",
        label: "Telegram",
        href: CONTACT_INFO.telegramHref,
        icon: "/telegram.svg",
        external: true,
    },
    {
        id: "whatsapp",
        label: "WhatsApp",
        href: CONTACT_INFO.whatsappHref,
        icon: "/whatsapp.svg",
        external: true,
    },
    {
        id: "mail",
        label: "Email",
        href: CONTACT_INFO.mailtoHref,
        icon: "/mail.svg",
        external: false,
    },
];
