'use client';

import { useState, useEffect } from 'react';
import GlobeView from './GlobeView';
import NewsPanel from './NewsPanel';
import TimeZoneBar from './TimeZoneBar';

import IntelPanel from './IntelPanel';
import { fetchEonetEvents, NormalizedEvent } from '@/lib/nasa';

export default function Dashboard() {
    const [events, setEvents] = useState<NormalizedEvent[]>([]);
    const [selectedEvent, setSelectedEvent] = useState<NormalizedEvent | null>(null);
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [currentTime, setCurrentTime] = useState<string>('INITIALIZING...');

    useEffect(() => {
        setCurrentTime(new Date().toISOString().slice(0, 19).replace('T', ' '));
        const timer = setInterval(() => {
            setCurrentTime(new Date().toISOString().slice(0, 19).replace('T', ' '));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        async function loadData() {
            const data = await fetchEonetEvents();
            // Filter invalid coordinates
            setEvents(data.filter(e => e.lat !== undefined && e.lng !== undefined));
        }
        loadData();
    }, []);

    useEffect(() => {
        if (!selectedEvent) {
            setAnalysis(null);
            return;
        }

        async function fetchAnalysis() {
            setIsAnalyzing(true);
            setAnalysis(null);
            try {
                const res = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        event_id: selectedEvent?.id,
                        description: selectedEvent?.title
                    })
                });
                const data = await res.json();
                setAnalysis(data.summary);
            } catch (error) {
                console.error(error);
                setAnalysis("COMMUNICATION ERROR: BACKEND OFFLINE OR UNREACHABLE.");
            } finally {
                setIsAnalyzing(false);
            }
        }

        fetchAnalysis();
    }, [selectedEvent]);



    // Space Assets Data
    const satellites = [
        { id: 'ISS', lat: 10, lng: -20, alt: 0.1, size: 0.1, color: 'cyan', name: 'ISS (Zarya)' },
        { id: 'HUBBLE', lat: 0, lng: 150, alt: 0.15, size: 0.08, color: 'violet', name: 'Hubble Telescope' },
        { id: 'TIANGONG', lat: 35, lng: 100, alt: 0.12, size: 0.09, color: 'gold', name: 'Tiangong Station' },
        { id: 'STARLINK-GROUP', lat: -40, lng: -60, alt: 0.08, size: 0.03, color: 'lime', name: 'Starlink Cluster' }
    ];

    const stations = [
        // USA
        { id: 'KSC', lat: 28.5728, lng: -80.6490, name: 'Cape Canaveral / KSC (NASA/SpaceX)', icon: '🚀', color: '#00f3ff' },
        { id: 'VANDENBERG', lat: 34.7420, lng: -120.5724, name: 'Vandenberg SFB (Polar)', icon: '⚓', color: '#ff9900' },
        { id: 'WALLOPS', lat: 37.9386, lng: -75.4573, name: 'Wallops Flight Facility', icon: '🛫', color: '#00f3ff' },
        { id: 'STARBASE', lat: 25.9972, lng: -97.1560, name: 'Starbase (SpaceX)', icon: '⭐', color: '#ff003c' },
        { id: 'PACIFIC', lat: 57.4353, lng: -152.3398, name: 'Pacific Spaceport (Alaska)', icon: '❄️', color: '#ffffff' },

        // China
        { id: 'JIUQUAN', lat: 40.9605, lng: 100.2983, name: 'Jiuquan (Crewed Missions)', icon: '🇨🇳', color: '#ff0000' },
        { id: 'WENCHANG', lat: 19.6143, lng: 110.9510, name: 'Wenchang (Heavy Lift)', icon: '🏝️', color: '#ff0000' },
        { id: 'XICHANG', lat: 28.2460, lng: 102.0282, name: 'Xichang Launch Center', icon: '📡', color: '#ff0000' },
        { id: 'TAIYUAN', lat: 38.8475, lng: 111.6080, name: 'Taiyuan Satellite Center', icon: '🛰️', color: '#ff0000' },

        // Russia / Kazakhstan
        { id: 'BAIKONUR', lat: 45.9646, lng: 63.3052, name: 'Baikonur Cosmodrome', icon: '🛑', color: '#ff003c' },
        { id: 'PLESETSK', lat: 62.9271, lng: 40.5776, name: 'Plesetsk Cosmodrome', icon: '❄️', color: '#ff003c' },
        { id: 'VOSTOCHNY', lat: 51.8844, lng: 128.3340, name: 'Vostochny Cosmodrome', icon: '🏗️', color: '#ff003c' },

        // International
        { id: 'GUIANA', lat: 5.2360, lng: -52.7754, name: 'Kourou (ESA)', icon: '🇪🇺', color: '#00ff88' },
        { id: 'SRIHARIKOTA', lat: 13.7199, lng: 80.2304, name: 'Satish Dhawan (ISRO)', icon: '🇮🇳', color: '#ff9933' },
        { id: 'TANEGASHIMA', lat: 30.4004, lng: 130.9756, name: 'Tanegashima (JAXA)', icon: '🇯🇵', color: '#ffffff' },
        { id: 'ROCKETLAB', lat: -39.2602, lng: 177.8656, name: 'Rocket Lab (NZ)', icon: '🇳🇿', color: '#000000' },
        { id: 'ALCANTARA', lat: -2.3731, lng: -44.3965, name: 'Alcântara (Brazil)', icon: '🇧🇷', color: '#009c3b' },
        { id: 'ANDOYA', lat: 69.2943, lng: 16.0208, name: 'Andøya Space (Norway)', icon: '🇳🇴', color: '#ba0c2f' },
    ];

    const weatherData = [
        { id: 'NYC-W', type: 'weather', lat: 40.7128, lng: -74.0060, name: 'New York', temp: '42°F', icon: '☁️' },
        { id: 'LDN-W', type: 'weather', lat: 51.5074, lng: -0.1278, name: 'London', temp: '50°F', icon: '🌧️' },
        { id: 'TOK-W', type: 'weather', lat: 35.6762, lng: 139.6503, name: 'Tokyo', temp: '55°F', icon: '🌤️' },
        { id: 'SYD-W', type: 'weather', lat: -33.8688, lng: 151.2093, name: 'Sydney', temp: '78°F', icon: '☀️' },
        { id: 'CAI-W', type: 'weather', lat: 30.0444, lng: 31.2357, name: 'Cairo', temp: '85°F', icon: '☀️' },
        { id: 'MOS-W', type: 'weather', lat: 55.7558, lng: 37.6173, name: 'Moscow', temp: '20°F', icon: '❄️' },
        { id: 'RIO-W', type: 'weather', lat: -22.9068, lng: -43.1729, name: 'Rio', temp: '82°F', icon: '⛈️' }
    ];



    const [inputValue, setInputValue] = useState('');

    // ... (keep existing effects)

    // Derived state for layer visibility
    // Hide weather/stations if we have an active analysis (Focus Mode)
    const showLayers = !analysis;

    // ...

    return (
        <main className="relative w-full h-screen overflow-hidden">
            <TimeZoneBar />
            {/* Background Globe Layer */}
            <GlobeView
                events={events}
                satellites={satellites}
                stations={showLayers ? stations : []}
                weather={showLayers ? weatherData : []}
                onEventSelect={setSelectedEvent}
                onStationSelect={(d: any) => {
                    setSelectedEvent({
                        id: d.id,
                        title: d.name,
                        category: 'Space Infrastructure',
                        date: new Date().toISOString(),
                        lat: d.lat,
                        lng: d.lng
                    });
                }}
            />

            {/* Foreground UI Layer */}
            <div className="absolute inset-0 pointer-events-none z-20 p-6 flex flex-col justify-between">

                {/* Header ... */}

                {/* Side Panels */}
                <div className="pointer-events-auto">
                    {/* Left: NASA News Feed */}
                    <NewsPanel />

                    {/* Right: Intel Panel */}
                    <IntelPanel selectedEvent={selectedEvent} analysis={analysis} isAnalyzing={isAnalyzing} />
                </div>

                {/* Bottom Bar / Chat Input Placeholder */}
                <div className="w-full max-w-2xl mx-auto pointer-events-auto mb-8 flex gap-4">
                    <div className="glass-panel p-1 flex items-center flex-1">
                        <div className="bg-[rgba(0,243,255,0.1)] px-3 py-2 rounded text-neon-blue font-mono text-xs">
                            COMMAND_INPUT
                        </div>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => {
                                const val = e.target.value;
                                setInputValue(val);
                                if (val === '') {
                                    // "When we clear, it should be visible back"
                                    setAnalysis(null);
                                    setSelectedEvent(null);
                                }
                            }}
                            placeholder="Type command (e.g., 'STATUS REPORT')..."
                            className="bg-transparent border-none outline-none text-white px-4 py-2 w-full font-mono placeholder-gray-500 focus:ring-0"
                            onKeyDown={async (e) => {
                                if (e.key === 'Enter') {
                                    const query = inputValue;
                                    // Do NOT clear input automatically, let user clear it to reset state
                                    // e.currentTarget.value = ''; 

                                    // SPECIAL COMMAND: SEA LEVEL SIMULATION
                                    if (query.toUpperCase().includes("SEA LEVEL")) {
                                        const floodEvents: NormalizedEvent[] = [
                                            { id: 'SIM-FLOOD-GLOBAL', title: 'SIMULATION: GLOBAL SEA LEVEL RISE (+2M)', category: 'Planetary Alert', date: '2027-01-01', lat: 0, lng: 20 },
                                            { id: 'SIM-FLOOD-1', title: 'SIMULATION: Flood Warning - NYC', category: 'Sea Level Rise', date: '2027-01-01', lat: 40.7128, lng: -74.0060 },
                                            { id: 'SIM-FLOOD-2', title: 'SIMULATION: Flood Warning - London', category: 'Sea Level Rise', date: '2027-01-01', lat: 51.5074, lng: -0.1278 },
                                            { id: 'SIM-FLOOD-3', title: 'SIMULATION: Flood Warning - Tokyo', category: 'Sea Level Rise', date: '2027-01-01', lat: 35.6762, lng: 139.6503 },
                                            { id: 'SIM-FLOOD-4', title: 'SIMULATION: Flood Warning - Miami', category: 'Sea Level Rise', date: '2027-01-01', lat: 25.7617, lng: -80.1918 },
                                            { id: 'SIM-FLOOD-5', title: 'SIMULATION: Flood Warning - Shanghai', category: 'Sea Level Rise', date: '2027-01-01', lat: 31.2304, lng: 121.4737 },
                                            { id: 'SIM-FLOOD-6', title: 'SIMULATION: Flood Warning - Mumbai', category: 'Sea Level Rise', date: '2027-01-01', lat: 19.0760, lng: 72.8777 }
                                        ];
                                        setEvents(prev => [...prev, ...floodEvents]);
                                        setSelectedEvent(floodEvents[0]); // Triggers backend analysis via useEffect
                                        setInputValue(''); // Clear input to show full UI
                                        return;
                                    }

                                    // SPECIAL COMMAND: WILDFIRE SIMULATION
                                    if (query.toUpperCase().includes("WILDFIRE") || query.toUpperCase().includes("FIRE")) {
                                        const fireEvents: NormalizedEvent[] = [
                                            { id: 'SIM-FIRE-GLOBAL', title: 'SIMULATION: GLOBAL WILDFIRE OUTBREAK', category: 'Planetary Alert', date: '2027-06-15', lat: 0, lng: -60 },
                                            { id: 'SIM-FIRE-1', title: 'SIMULATION: Firestorm - Amazon Rainforest', category: 'Wildfire', date: '2027-06-15', lat: -3.4653, lng: -62.2159 },
                                            { id: 'SIM-FIRE-2', title: 'SIMULATION: Firestorm - California', category: 'Wildfire', date: '2027-06-15', lat: 36.7783, lng: -119.4179 },
                                            { id: 'SIM-FIRE-3', title: 'SIMULATION: Firestorm - New South Wales', category: 'Wildfire', date: '2027-06-15', lat: -31.8402, lng: 145.6128 },
                                            { id: 'SIM-FIRE-4', title: 'SIMULATION: Firestorm - Siberia', category: 'Wildfire', date: '2027-06-15', lat: 61.5240, lng: 105.3188 },
                                            { id: 'SIM-FIRE-5', title: 'SIMULATION: Firestorm - Congo Basin', category: 'Wildfire', date: '2027-06-15', lat: -0.2280, lng: 15.8277 }
                                        ];
                                        setEvents(prev => [...prev, ...fireEvents]);
                                        setSelectedEvent(fireEvents[0]); // Triggers backend analysis via useEffect
                                        setInputValue(''); // Clear input to show full UI
                                        return;
                                    }

                                    // Create a dummy "System Event" to show the result
                                    const sysEvent: NormalizedEvent = {
                                        id: 'SYS-CMD-' + Date.now(),
                                        title: '> ' + query.toUpperCase(),
                                        category: 'System Command',
                                        date: new Date().toISOString(),
                                        lat: 0,
                                        lng: 0
                                    };
                                    setSelectedEvent(sysEvent);
                                    setAnalysis("PROCESSING COMMAND...");
                                    setIsAnalyzing(true);

                                    try {
                                        const res = await fetch('/api/chat', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ query })
                                        });
                                        const data = await res.json();
                                        setAnalysis(data.response);
                                    } catch (err) {
                                        setAnalysis("COMMAND FAILED: UPLINK OFFLINE.");
                                    } finally {
                                        setIsAnalyzing(false);
                                    }
                                }
                            }}
                        />
                    </div>

                    <button
                        onClick={() => {
                            const simEvent: NormalizedEvent = {
                                id: 'SIM-2050-OMEGA',
                                title: 'SIMULATION: Hyper-Hurricane Omega (Category 6)',
                                category: 'Climate Catastrophe',
                                date: '2050-08-15',
                                lat: 25.7617, // Miami
                                lng: -80.1918
                            };
                            setEvents(prev => [...prev, simEvent]);
                            setSelectedEvent(simEvent);
                        }}
                        className="glass-panel px-6 py-2 text-alert-red font-bold font-mono hover:bg-[rgba(255,0,60,0.1)] transition-colors border-alert-red animate-pulse"
                    >
                        RUN SIMULATION
                    </button>
                </div>
            </div>

            {/* Decorative Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </main >
    );
}
