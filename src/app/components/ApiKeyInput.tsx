'use client';

import { useState, useEffect } from 'react';
import styles from './ApiKeyInput.module.css';

interface ApiKeyInputProps {
    onKeyChange: (key: string | null) => void;
}

export default function ApiKeyInput({ onKeyChange }: ApiKeyInputProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [key, setKey] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const storedKey = localStorage.getItem('aviation_stack_key');
        if (storedKey) {
            setKey(storedKey);
            onKeyChange(storedKey);
        }
    }, [onKeyChange]);

    const handleSave = () => {
        if (key.trim()) {
            localStorage.setItem('aviation_stack_key', key.trim());
            onKeyChange(key.trim());
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } else {
            localStorage.removeItem('aviation_stack_key');
            onKeyChange(null);
        }
    };

    return (
        <div className={styles.container}>
            <button
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? 'Close Settings' : 'Settings: Use your own API Key'}
            </button>

            {isOpen && (
                <div className={styles.inputWrapper}>
                    <input
                        type="password"
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="Enter Aviation Stack Access Key"
                        className={styles.input}
                    />
                    <button onClick={handleSave} className={styles.saveButton}>
                        Save
                    </button>
                    {saved && <span className={styles.status}>Saved!</span>}
                </div>
            )}
        </div>
    );
}
