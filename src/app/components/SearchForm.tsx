'use client';

import { useState } from 'react';
import styles from './SearchForm.module.css';

interface SearchFormProps {
    onSearch: (flightNumber: string) => void;
    isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <div className={styles.glow}></div>
            <div className={styles.inputWrapper}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter Flight Number (e.g., AA123)"
                    className={styles.input}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className={styles.button}
                >
                    {isLoading ? (
                        <div className={styles.spinner}></div>
                    ) : (
                        'Search'
                    )}
                </button>
            </div>
        </form>
    );
}
