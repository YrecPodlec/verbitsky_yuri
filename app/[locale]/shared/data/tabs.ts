export type SkillCategoryKey = "frontend" | "languages" | "tools";

export interface SkillEntry {
    label: string;
    ico: string;
    progress: string;
}

export interface SkillCategoryData {
    key: SkillCategoryKey;
    skills: SkillEntry[];
}

export const skillsData: SkillCategoryData[] = [
    {
        key: "frontend",
        skills: [
            {
                label: "Next.js",
                ico: "/tabs/next.svg",
                progress: "85%",
            },
            {
                label: "React",
                ico: "/ico/react.svg",
                progress: "90%",
            },
            {
                label: "Webpack",
                ico: "/tabs/webpack.svg",
                progress: "80%",
            },
            {
                label: "GitHub",
                ico: "/tabs/github.svg",
                progress: "95%",
            },
        ],
    },
    {
        key: "languages",
        skills: [
            {
                label: "TypeScript",
                ico: "/tabs/ts.svg",
                progress: "90%",
            },
            {
                label: "JavaScript",
                ico: "/tabs/js.svg",
                progress: "85%",
            },
            {
                label: "English",
                ico: "/tabs/world.svg",
                progress: "75%",
            },
        ],
    },
    {
        key: "tools",
        skills: [
            {
                label: "NestJS",
                ico: "/ico/nest.svg",
                progress: "75%",
            },
            {
                label: "Motion",
                ico: "/tabs/motion.svg",
                progress: "85%",
            },
            {
                label: "Zustand",
                ico: "/tabs/zustand.svg",
                progress: "85%",
            },
        ],
    },
];
