export interface Flight {
    flightNumber: string;
    airline: string;
    startTime: string;
    endTime: string;
    timeZones: {
        origin: string;
        destination: string;
    };
    origin: {
        airport: string;
        iata: string;
    };
    destination: {
        airport: string;
        iata: string;
    };
}
