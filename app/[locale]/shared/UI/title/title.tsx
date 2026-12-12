import React from 'react';
import styles from './title.module.scss';

interface TitleProps {
    title: string;
    windowTitle?: string;
}

const Title = ({ title, windowTitle = "section.exe" }: TitleProps) => {
    return (
        <div className={`${styles.windowTitle} window`}>
            <div className="title-bar">
                <div className="title-bar-text">{windowTitle}</div>
            </div>
            <div className={`${styles.h2} window-body`}>
                <h2>{title}</h2>
            </div>
        </div>
    );
};

export default Title;
