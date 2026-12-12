"use client";

import styles from "./tabs.module.scss";
import React, { useState } from 'react';

interface TabPanel {
    id: string;
    title: string;
    content: React.ReactNode;
}

interface TabsProps {
    panels: TabPanel[];
}

const Tabs: React.FC<TabsProps> = ({ panels }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activePanel = panels[activeIndex] ?? panels[0];

    return (
        <div className={styles.section}>
            <div className={styles.btnList} role="tablist">
                {panels.map((panel, index) => {
                    const isSelected = activeIndex === index;
                    return (
                        <button
                            type="button"
                            role="tab"
                            key={panel.id}
                            id={`tab-${panel.id}`}
                            aria-selected={isSelected}
                            aria-controls={`tabpanel-${panel.id}`}
                            onClick={() => setActiveIndex(index)}
                            className={isSelected ? styles.active : styles.pageBtn}
                        >
                            {panel.title}
                        </button>
                    );
                })}
            </div>
            <div
                key={activePanel.id}
                role="tabpanel"
                id={`tabpanel-${activePanel.id}`}
                aria-labelledby={`tab-${activePanel.id}`}
            >
                {activePanel.content}
            </div>
        </div>
    );
};

export default Tabs;
