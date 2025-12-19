import { NextResponse } from 'next/server';
import { AviationStackResponse, AviationStackFlight } from '@/types/aviation';
import { Flight } from '@/types/flight';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');

  // Prefer key from header, fallback to env variable
  const headerKey = request.headers.get('x-aviation-stack-key');
  const apiKey = headerKey || process.env.AVIATION_STACK_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  if (!query) {
    return NextResponse.json([]);
  }

  try {
    const response = await fetch(
      `http://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${query}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from Aviation Stack');
    }

    const data: AviationStackResponse = await response.json();

    // Map external API response to internal Flight interface
    const flights: Flight[] = data.data.map((flight: AviationStackFlight) => ({
      flightNumber: flight.flight.iata,
      airline: flight.airline.name,
      startTime: flight.departure.scheduled,
      endTime: flight.arrival.scheduled,
      timeZones: {
        origin: flight.departure.timezone,
        destination: flight.arrival.timezone,
      },
      origin: {
        airport: flight.departure.airport,
        iata: flight.departure.iata,
      },
      destination: {
        airport: flight.arrival.airport,
        iata: flight.arrival.iata,
      },
    }));

    // Deduplicate flights based on flight number and start time
    const uniqueFlights = flights.filter((flight, index, self) =>
      index === self.findIndex((t) => (
        t.flightNumber === flight.flightNumber &&
        t.startTime === flight.startTime
      ))
    );

    return NextResponse.json(uniqueFlights);
  } catch (error) {
    console.error('Error fetching flights:', error);
    return NextResponse.json({ error: 'Failed to fetch flight data' }, { status: 500 });
  }
}
