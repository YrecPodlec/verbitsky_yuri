import { AppLocale } from "@/i18n/routing";

export type ContinentKey =
    | "europe"
    | "northAmerica"
    | "southAmerica"
    | "asia"
    | "oceania";

export interface LanguageOption {
    id: string;
    locale: AppLocale;
    country: string;
    label: string;
    englishName: string;
    flag: string;
    keywords: string[];
}

export interface LanguageContinent {
    key: ContinentKey;
    code: string;
    countries: LanguageOption[];
}

export const data: LanguageContinent[] = [
    {
        key: "europe",
        code: "EU",
        countries: [
            {
                id: "ru-ru",
                locale: "ru",
                country: "Россия",
                label: "Русский",
                englishName: "Russian",
                flag: "/ico/RU.svg",
                keywords: ["russian", "rus", "ru", "russia", "русский", "россия", "рф", "europe", "европа"],
            },
            {
                id: "by-ru",
                locale: "ru",
                country: "Беларусь",
                label: "Русский",
                englishName: "Russian",
                flag: "/ico/BY.svg",
                keywords: ["russian", "rus", "ru", "belarus", "by", "русский", "беларусь", "europe", "европа"],
            },
            {
                id: "ua-uk",
                locale: "uk",
                country: "Україна",
                label: "Українська",
                englishName: "Ukrainian",
                flag: "/ico/UA.svg",
                keywords: ["ukrainian", "ukraine", "uk", "ua", "украинский", "україна", "украина", "europe", "европа"],
            },
            {
                id: "pl-pl",
                locale: "pl",
                country: "Polska",
                label: "Polski",
                englishName: "Polish",
                flag: "/ico/PL.svg",
                keywords: ["polish", "poland", "polska", "pl", "польский", "польша", "europe", "европа"],
            },
            {
                id: "rs-sr",
                locale: "sr",
                country: "Србија",
                label: "Српски",
                englishName: "Serbian",
                flag: "/ico/RS.svg",
                keywords: ["serbian", "serbia", "sr", "rs", "srbija", "сербский", "сербия", "europe", "европа"],
            },
            {
                id: "gb-en",
                locale: "en",
                country: "United Kingdom",
                label: "English",
                englishName: "English",
                flag: "/ico/GB.svg",
                keywords: ["english", "английский", "en", "uk", "gb", "britain", "великобритания", "europe", "европа"],
            },
            {
                id: "de-de",
                locale: "de",
                country: "Deutschland",
                label: "Deutsch",
                englishName: "German",
                flag: "/ico/DE.svg",
                keywords: ["german", "deutsch", "de", "germany", "немецкий", "германия", "europe", "европа"],
            },
            {
                id: "at-de",
                locale: "de",
                country: "Österreich",
                label: "Deutsch",
                englishName: "German",
                flag: "/ico/AT.svg",
                keywords: ["german", "deutsch", "de", "austria", "at", "австрия", "немецкий", "europe", "европа"],
            },
            {
                id: "fr-fr",
                locale: "fr",
                country: "France",
                label: "Français",
                englishName: "French",
                flag: "/ico/FR.svg",
                keywords: ["french", "français", "francais", "fr", "france", "французский", "франция", "europe", "европа"],
            },
            {
                id: "es-es",
                locale: "es",
                country: "España",
                label: "Español",
                englishName: "Spanish",
                flag: "/ico/ES.svg",
                keywords: ["spanish", "español", "espanol", "es", "spain", "испанский", "испания", "europe", "европа"],
            },
            {
                id: "pt-pt",
                locale: "pt",
                country: "Portugal",
                label: "Português",
                englishName: "Portuguese",
                flag: "/ico/PT.svg",
                keywords: ["portuguese", "português", "portugal", "pt", "португальский", "португалия", "europe", "европа"],
            },
            {
                id: "it-it",
                locale: "it",
                country: "Italia",
                label: "Italiano",
                englishName: "Italian",
                flag: "/ico/IT.svg",
                keywords: ["italian", "italiano", "it", "italy", "итальянский", "италия", "europe", "европа"],
            },
            {
                id: "lt-lt",
                locale: "lt",
                country: "Lietuva",
                label: "Lietuvių",
                englishName: "Lithuanian",
                flag: "/ico/LT.svg",
                keywords: ["lithuanian", "lithuania", "lietuva", "lt", "baltic", "балтийский", "литовский", "литва", "europe", "европа"],
            },
            {
                id: "lv-lv",
                locale: "lv",
                country: "Latvija",
                label: "Latviešu",
                englishName: "Latvian",
                flag: "/ico/LV.svg",
                keywords: ["latvian", "latvia", "latvija", "lv", "baltic", "балтийский", "латышский", "латвия", "europe", "европа"],
            },
            {
                id: "tr-tr",
                locale: "tr",
                country: "Türkiye",
                label: "Türkçe",
                englishName: "Turkish",
                flag: "/ico/TR.svg",
                keywords: ["turkish", "türkçe", "turkce", "tr", "turkey", "турецкий", "турция", "europe", "европа"],
            },
        ],
    },
    {
        key: "northAmerica",
        code: "NA",
        countries: [
            {
                id: "us-en",
                locale: "en",
                country: "United States",
                label: "English",
                englishName: "English",
                flag: "/ico/US.svg",
                keywords: ["english", "английский", "en", "us", "usa", "america", "сша", "америка"],
            },
            {
                id: "ca-en",
                locale: "en",
                country: "Canada",
                label: "English",
                englishName: "English",
                flag: "/ico/CA.svg",
                keywords: ["english", "английский", "en", "ca", "canada", "канада"],
            },
            {
                id: "ca-fr",
                locale: "fr",
                country: "Canada",
                label: "Français",
                englishName: "French",
                flag: "/ico/CA.svg",
                keywords: ["french", "français", "fr", "ca", "canada", "канада", "французский"],
            },
            {
                id: "mx-es",
                locale: "es",
                country: "México",
                label: "Español",
                englishName: "Spanish",
                flag: "/ico/MX.svg",
                keywords: ["spanish", "español", "es", "mx", "mexico", "мексика", "испанский"],
            },
        ],
    },
    {
        key: "southAmerica",
        code: "SA",
        countries: [
            {
                id: "br-pt",
                locale: "pt",
                country: "Brasil",
                label: "Português",
                englishName: "Portuguese",
                flag: "/ico/BR.svg",
                keywords: ["portuguese", "português", "portugues", "pt", "br", "brazil", "brasil", "бразилия", "португальский"],
            },
            {
                id: "ar-es",
                locale: "es",
                country: "Argentina",
                label: "Español",
                englishName: "Spanish",
                flag: "/ico/AR.svg",
                keywords: ["spanish", "español", "es", "ar", "argentina", "аргентина", "испанский"],
            },
        ],
    },
    {
        key: "asia",
        code: "AS",
        countries: [
            {
                id: "kz-kk",
                locale: "kk",
                country: "Қазақстан",
                label: "Қазақша",
                englishName: "Kazakh",
                flag: "/ico/KZ.svg",
                keywords: ["kazakh", "kazakhstan", "kk", "kz", "қазақша", "казахский", "казахстан", "азия", "asia"],
            },
            {
                id: "in-hi",
                locale: "hi",
                country: "भारत",
                label: "हिन्दी",
                englishName: "Hindi",
                flag: "/ico/IN.svg",
                keywords: ["hindi", "india", "indian", "hi", "in", "индийский", "хинди", "индия", "азия", "asia"],
            },
            {
                id: "jp-ja",
                locale: "ja",
                country: "日本",
                label: "日本語",
                englishName: "Japanese",
                flag: "/ico/JP.svg",
                keywords: ["japanese", "nihongo", "ja", "jp", "japan", "японский", "япония", "азия", "asia"],
            },
            {
                id: "cn-zh",
                locale: "zh",
                country: "中国",
                label: "中文",
                englishName: "Chinese",
                flag: "/ico/CN.svg",
                keywords: ["chinese", "mandarin", "zh", "cn", "china", "китайский", "китай", "азия", "asia"],
            },
            {
                id: "kr-ko",
                locale: "ko",
                country: "대한민국",
                label: "한국어",
                englishName: "Korean",
                flag: "/ico/KR.svg",
                keywords: ["korean", "hangul", "ko", "kr", "korea", "корейский", "корея", "азия", "asia"],
            },
            {
                id: "ae-ar",
                locale: "ar",
                country: "الإمارات",
                label: "العربية",
                englishName: "Arabic",
                flag: "/ico/AE.svg",
                keywords: ["arabic", "arab", "ar", "ae", "uae", "emirates", "арабский", "оаэ", "азия", "asia"],
            },
        ],
    },
    {
        key: "oceania",
        code: "OC",
        countries: [
            {
                id: "au-en",
                locale: "en",
                country: "Australia",
                label: "English",
                englishName: "English",
                flag: "/ico/AU.svg",
                keywords: ["english", "en", "au", "australia", "австралия", "океания", "oceania", "английский"],
            },
        ],
    },
];
