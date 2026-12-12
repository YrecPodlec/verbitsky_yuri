export type ProjectId =
    | "yuriPortfolio"
    | "irinaArt"
    | "fastApiOpencv"
    | "montagePortfolio"
    | "happyStudio"
    | "hotLook";

export interface ProjectItem {
    id: ProjectId;
    photo: string;
    href: string;
    stack: string[];
    isCurrentSite?: boolean;
}

export const dataProjects: ProjectItem[] = [
    {
        id: "yuriPortfolio",
        photo: "/project1.png",
        href: "https://verbitsky-yuri.vercel.app/en",
        stack: ["Next.js", "TypeScript", "next-intl", "SCSS", "Motion", "98.css"],
        isCurrentSite: true,
    },
    {
        id: "irinaArt",
        photo: "/project2.png",
        href: "https://www.verbitsky-art.com/ru",
        stack: ["Next.js", "React", "TypeScript", "i18n", "Responsive UI"],
    },
    {
        id: "fastApiOpencv",
        photo: "/project3.png",
        href: "https://image-kosyga.vercel.app/",
        stack: ["Next.js", "TypeScript", "FastAPI", "Python", "OpenCV"],
    },
    {
        id: "montagePortfolio",
        photo: "/project4.png",
        href: "https://portfolio-skipper.vercel.app/",
        stack: ["Next.js", "React", "Motion", "SCSS"],
    },
    // Kept commented out per local workspace change:
    // {
    //     title: "Product Designer Portfolio",
    //     photo: "/project5.png",
    //     href: "https://sofiana.vercel.app/"
    // },
    {
        id: "happyStudio",
        photo: "/project6.png",
        href: "https://happy-studio-verbitsky.vercel.app/",
        stack: ["Next.js", "TypeScript", "SCSS", "Responsive Design"],
    },
    {
        id: "hotLook",
        photo: "/project7.png",
        href: "https://hot-look-client.vercel.app/",
        stack: ["Next.js", "React", "TypeScript", "Zustand", "E-Commerce"],
    },
];
