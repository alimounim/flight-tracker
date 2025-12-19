export interface AviationStackPagination {
    limit: number;
    offset: number;
    count: number;
    total: number;
}

export interface AviationStackFlight {
    flight_date: string;
    flight_status: string;
    departure: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal: string | null;
        gate: string | null;
        delay: number | null;
        scheduled: string;
        estimated: string;
        actual: string | null;
        estimated_runway: string | null;
        actual_runway: string | null;
    };
    arrival: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal: string | null;
        gate: string | null;
        baggage: string | null;
        delay: number | null;
        scheduled: string;
        estimated: string;
        actual: string | null;
        estimated_runway: string | null;
        actual_runway: string | null;
    };
    airline: {
        name: string;
        iata: string;
        icao: string;
    };
    flight: {
        number: string;
        iata: string;
        icao: string;
        codeshared: unknown | null;
    };
    aircraft: {
        registration: string | null;
        iata: string | null;
        icao: string | null;
        icao24: string | null;
    } | null;
    live: unknown | null;
}

export interface AviationStackResponse {
    pagination: AviationStackPagination;
    data: AviationStackFlight[];
}
