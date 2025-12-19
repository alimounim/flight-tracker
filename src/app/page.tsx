'use client';

import { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import FlightResults from './components/FlightResults';
import ApiKeyInput from './components/ApiKeyInput';
import KeyOnboarding from './components/KeyOnboarding';
import { Flight } from '@/types/flight';
import styles from './Home.module.css';

export default function Home() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [customKey, setCustomKey] = useState<string | null>(null);
  const [isCheckingKey, setIsCheckingKey] = useState(true);

  useEffect(() => {
    // Check for saved key on mount
    const savedKey = localStorage.getItem('aviation_stack_key');
    if (savedKey) {
      setCustomKey(savedKey);
    }
    // Artificial small delay to prevent flash if needed, or just instant
    setIsCheckingKey(false);
  }, []);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const headers: HeadersInit = {};
      if (customKey) {
        headers['x-aviation-stack-key'] = customKey;
      }

      const res = await fetch(`/api/flights?query=${encodeURIComponent(query)}`, {
        headers
      });
      if (res.ok) {
        const data = await res.json();
        setFlights(data);
      } else {
        console.error('Failed to fetch flights');
        setFlights([]);
      }
    } catch (error) {
      console.error('Error fetching flights:', error);
      setFlights([]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingKey) {
    return null; // Or a loading spinner
  }

  if (!customKey) {
    return <KeyOnboarding onComplete={setCustomKey} />;
  }

  return (
    <main className={styles.main}>
      {/* Background Decor */}
      <div className={styles.backgroundDecor}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.heroSection}>
          <h1 className={styles.title}>
            Sky<span className="text-gradient">Track</span>
          </h1>
          <p className={styles.subtitle}>
            Real-time flight tracking reimagined. Experience the future of air travel monitoring with our premium flight lookup tool.
          </p>
        </div>

        <ApiKeyInput onKeyChange={setCustomKey} />

        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        <FlightResults flights={flights} hasSearched={hasSearched} />
      </div>
    </main>
  );
}
