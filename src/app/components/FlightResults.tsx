import { Flight } from '@/types/flight';
import styles from './FlightResults.module.css';

interface FlightResultsProps {
    flights: Flight[];
    hasSearched: boolean;
}

export default function FlightResults({ flights, hasSearched }: FlightResultsProps) {
    if (!hasSearched) return null;

    if (flights.length === 0) {
        return (
            <div className={styles.noResults}>
                <p className={styles.noResultsText}>No flights found matching your query.</p>
            </div>
        );
    }

    return (
        <div className={styles.resultsContainer}>
            {flights.map((flight, index) => (
                <div
                    key={`${flight.flightNumber}-${index}`}
                    className={styles.card}
                >
                    <div className={styles.cardHeader}>
                        <div>
                            <h3 className={styles.flightNumber}>{flight.flightNumber}</h3>
                            <p className={styles.flightLabel}>{flight.airline}</p>
                        </div>
                        <div className={styles.statusBadge}>
                            On Time
                        </div>
                    </div>

                    <div className={styles.detailsGrid}>
                        {/* Origin */}
                        <div className={styles.columnLeft}>
                            <span className={styles.label}>From</span>
                            <div className={styles.time}>
                                {new Date(flight.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <span className={styles.date}>
                                {new Date(flight.startTime).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                            <div className={styles.timezone}>{flight.timeZones.origin}</div>
                            <div className={styles.location}>{flight.origin.airport}</div>
                            <div className={styles.airportCode}>{flight.origin.iata}</div>
                        </div>

                        {/* Flight Path Visual */}
                        <div className={styles.columnCenter}>
                            <div className={styles.pathLine}>
                                <div className={styles.planeIcon}></div>
                            </div>
                            <span className={styles.pathLabel}>Direct Flight</span>
                        </div>

                        {/* Destination */}
                        <div className={styles.columnRight}>
                            <span className={styles.label}>To</span>
                            <div className={styles.time}>
                                {new Date(flight.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <span className={styles.date}>
                                {new Date(flight.endTime).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                            <div className={styles.timezone}>{flight.timeZones.destination}</div>
                            <div className={styles.location}>{flight.destination.airport}</div>
                            <div className={styles.airportCode}>{flight.destination.iata}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
