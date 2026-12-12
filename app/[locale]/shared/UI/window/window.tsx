import React from 'react';
import styles from './window.module.scss';

interface IProps {
    children: React.ReactNode;
    title: string;
    statusBar?: string;
}

const Window = ({ children, title, statusBar }: IProps) => {
    return (
        <div className={`${styles.contentWindow} window window-white`}>
            <div className="title-bar title-bar-white">
                <div className="title-bar-text">{title}</div>

                <div className="title-bar-controls" aria-hidden="true">
                    <button type="button" tabIndex={-1} aria-label="Minimize" />
                    <button type="button" tabIndex={-1} aria-label="Maximize" />
                    <button type="button" tabIndex={-1} aria-label="Close" />
                </div>
            </div>
            <div className={`${styles.bodyWindow} window-body window-body-white`}>
                {children}
            </div>
            {statusBar && (
                <div className="status-bar">
                    <p className="status-bar-field">{statusBar}</p>
                </div>
            )}
        </div>
    );
};

export default Window;
