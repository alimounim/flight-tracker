'use client';

import { useState } from 'react';
import styles from './KeyOnboarding.module.css';

interface KeyOnboardingProps {
    onComplete: (key: string) => void;
}

export default function KeyOnboarding({ onComplete }: KeyOnboardingProps) {
    const [key, setKey] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (key.trim()) {
            localStorage.setItem('aviation_stack_key', key.trim());
            onComplete(key.trim());
        }
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2 className={styles.title}>Welcome to SkyTrack</h2>
                <p className={styles.description}>
                    To get started, please provide your Aviation Stack Access Key.
                    This ensures you have your own quota for flight lookups.
                    <br /><br />
                    Don't have one?{' '}
                    <a
                        href="https://aviationstack.com/signup/free"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        Get a Free Key here
                    </a>
                </p>

                <form onSubmit={handleSubmit} className={styles.inputGroup}>
                    <input
                        type="password"
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="Paste your Access Key here"
                        className={styles.input}
                        required
                    />
                    <button type="submit" className={styles.button} disabled={!key.trim()}>
                        Save & Continue
                    </button>
                </form>
            </div>
        </div>
    );
}
