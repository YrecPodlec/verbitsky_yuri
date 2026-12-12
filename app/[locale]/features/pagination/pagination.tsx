"use client";

import React, { useState } from 'react';
import styles from './pagination.module.scss';

interface PaginationProps<T> {
    data: T[];
    itemsPerPage: number;
    renderItems: (items: T[], currentPage: number) => React.ReactNode;
    prevLabel?: string;
    nextLabel?: string;
    pageLabel?: string;
}

function Pagination<T>({
    data,
    itemsPerPage,
    renderItems,
    prevLabel = "Previous page",
    nextLabel = "Next page",
    pageLabel = "Page",
}: PaginationProps<T>) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(data.length / itemsPerPage);
    const safePage = Math.min(currentPage, Math.max(totalPages, 1));
    const startIndex = (safePage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = data.slice(startIndex, endIndex);

    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className={styles.section}>
            <div className={styles.pageContent}>
                {renderItems(currentItems, safePage)}
            </div>

            {totalPages > 1 && (
                <nav className={styles.paginationControls} aria-label="Pagination">
                    <button
                        type="button"
                        onClick={() => goToPage(safePage - 1)}
                        disabled={safePage === 1}
                        className={styles.arrow}
                        aria-label={prevLabel}
                    >
                        ◄
                    </button>

                    <div className={styles.btnList}>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                type="button"
                                key={page}
                                onClick={() => goToPage(page)}
                                className={safePage === page ? styles.active : styles.pageBtn}
                                aria-label={`${pageLabel} ${page}`}
                                aria-current={safePage === page ? "page" : undefined}
                            >
                                {page}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => goToPage(safePage + 1)}
                        disabled={safePage === totalPages}
                        className={styles.arrow}
                        aria-label={nextLabel}
                    >
                        ►
                    </button>
                </nav>
            )}
        </div>
    );
}

export default Pagination;
