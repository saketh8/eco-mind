'use client';

import { useState, useEffect } from 'react';

const TimeZoneBar = () => {
    const [time, setTime] = useState<Date | null>(null);

    useEffect(() => {
        setTime(new Date());
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (!time) return null;

    const zones = [
        // UTC Moved to fixed right side
        { label: 'NYC', timeZone: 'America/New_York' },
        { label: 'LAX', timeZone: 'America/Los_Angeles' },
        { label: 'LDN', timeZone: 'Europe/London' },
        { label: 'BER', timeZone: 'Europe/Berlin' },
        { label: 'MOS', timeZone: 'Europe/Moscow' },
        { label: 'DXB', timeZone: 'Asia/Dubai' },
        { label: 'BOM', timeZone: 'Asia/Kolkata' },
        { label: 'SIN', timeZone: 'Asia/Singapore' },
        { label: 'TOK', timeZone: 'Asia/Tokyo' },
        { label: 'SYD', timeZone: 'Australia/Sydney' },
    ];

    const formatTime = (date: Date, timeZone: string) => {
        return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            // second: '2-digit', // Keep it clean?
            hour12: false,
            timeZone: timeZone
        }).format(date);
    };

    return (
        <div className="absolute top-0 left-0 w-full h-12 bg-[rgba(0,10,20,0.9)] border-b border-[rgba(0,243,255,0.3)] z-50 flex items-center justify-between px-6 backdrop-blur-md pointer-events-none">

            {/* Branding */}
            <div className="flex flex-col">
                <div className="text-xl font-rajdhani font-bold text-neon-blue tracking-widest leading-none">
                    ECO-MIND
                </div>
                <div className="text-[10px] font-mono text-gray-400 tracking-[0.2em] leading-none">
                    PLANETARY INTELLIGENCE
                </div>
            </div>

            {/* Ticker Animation Container (Centered) */}
            <div className="flex-1 mx-12 overflow-hidden h-full flex items-center relative mask-image-gradient">
                <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
                    {/* Duplicate the list to ensure seamless loop if needed, but for now just one satisfying list */}
                    {zones.map((z, i) => (
                        <div key={i} className="flex items-center gap-2 font-mono text-xs">
                            <span className="text-gray-500 font-bold">{z.label}</span>
                            <span className="text-neon-blue">{formatTime(time, z.timeZone)}</span>
                        </div>
                    ))}
                    {/* Second loop for infinite scroll effect */}
                    {zones.map((z, i) => (
                        <div key={`dup-${i}`} className="flex items-center gap-2 font-mono text-xs opacity-50">
                            <span className="text-gray-500 font-bold">{z.label}</span>
                            <span className="text-neon-blue">{formatTime(time, z.timeZone)}</span>
                        </div>
                    ))}
                </div>

                {/* Overlay Gradients to fade edges of ticker only */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[rgba(0,10,20,0.9)] to-transparent pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[rgba(0,10,20,0.9)] to-transparent pointer-events-none"></div>
            </div>

            {/* UTC Clock (Fixed) */}
            <div className="flex flex-col items-end">
                <div className="text-lg font-mono font-bold text-white leading-none">
                    {formatTime(time, 'UTC')}
                </div>
                <div className="text-[10px] font-mono text-neon-blue tracking-widest">
                    UTC ZOOM
                </div>
            </div>
        </div>
    );
};

export default TimeZoneBar;
