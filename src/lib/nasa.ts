export interface EonetEvent {
    id: string;
    title: string;
    description: string;
    link: string;
    categories: { id: string; title: string }[];
    sources: { id: string; url: string }[];
    geometries: { date: string; type: string; coordinates: [number, number] }[];
}

export interface NormalizedEvent {
    id: string;
    title: string;
    category: string;
    date: string;
    lat: number;
    lng: number;
}

const EONET_API = 'https://eonet.gsfc.nasa.gov/api/v3/events';

export async function fetchEonetEvents(limit = 20): Promise<NormalizedEvent[]> {
    try {
        const response = await fetch(`${EONET_API}?limit=${limit}&days=30`);
        if (!response.ok) throw new Error('Failed to fetch EONET data');

        const data = await response.json();

        return data.events
            .filter((event: EonetEvent) => event.geometries && event.geometries.length > 0)
            .map((event: EonetEvent) => {
                // Get the latest geometry (location)
                const latestGeometry = event.geometries[event.geometries.length - 1];

                return {
                    id: event.id,
                    title: event.title,
                    category: event.categories[0]?.title || 'Unknown',
                    date: latestGeometry.date,
                    // EONET returns [lng, lat], Globe expects lat/lng props
                    lat: latestGeometry.coordinates[1],
                    lng: latestGeometry.coordinates[0],
                };
            });
    } catch (error) {
        console.error('Error fetching EONET data:', error);
        return [];
    }
}
