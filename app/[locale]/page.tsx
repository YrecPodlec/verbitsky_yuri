import { Contacts, Projects, Skills, WaveBlock, Welcome } from "@/app/[locale]/widgets";
import styles from './justText.module.scss';
import { useTranslations } from "next-intl";

export default function Home() {
    const t = useTranslations('textAdd');
    return (
        <main>
            <Welcome />
            <WaveBlock />
            <Projects />
            <section className={styles.justText} aria-label={t('tag')}>
                <span className={styles.quoteTag}>{t('tag')}</span>
                <p className={styles.quoteBody}>«{t('text')}»</p>
            </section>
            <Skills />
            <Contacts />
        </main>
    );
}
