'use client';

import { useState, useEffect } from 'react';
import { Newspaper, Satellite, ExternalLink } from 'lucide-react';

interface NewsItem {
    title: string;
    url: string; // Image URL or Video URL
    media_type?: string;
    date: string;
    explanation: string;
    source_url?: string; // Optional custom source link (for fallback items)
}

const NewsPanel = () => {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchNews() {
            try {
                // Fetch NASA APOD (Astronomy Picture of the Day)
                // Calculate dates for the last 3 days
                const today = new Date();
                const startDate = new Date();
                startDate.setDate(today.getDate() - 7);

                const formatDate = (date: Date) => date.toISOString().split('T')[0];

                const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&start_date=${formatDate(startDate)}&end_date=${formatDate(today)}`);

                // If DEMO_KEY is over rate limit or other error, throw to trigger fallback
                if (!res.ok) {
                    console.warn(`NASA API Error: ${res.statusText}. Switching to fallback feed.`);
                    throw new Error("API_ERROR");
                }

                const data = await res.json();
                let validData: NewsItem[] = [];

                if (Array.isArray(data)) {
                    validData = data;
                } else if (data && typeof data === 'object' && 'url' in data && 'title' in data) {
                    // Handle single item response (fallback or specific query)
                    validData = [data as unknown as NewsItem];
                } else {
                    // If we get an empty object or invalid format, throw to trigger fallback
                    throw new Error("Invalid API response format");
                }

                // API returns array sorted by date asc, reverse to show newest first
                setNews(validData.reverse());
            } catch (error) {
                // Determine if it's a known fallback trigger or a real crash
                const isFallback = error instanceof Error && (error.message === "API_ERROR" || error.message === "Invalid API response format");

                if (isFallback) {
                    console.warn("Switching to Fallback News Feed (NASA API Limit/Error).");
                } else {
                    console.error("Failed to fetch NASA news:", error);
                }

                setNews([
                    {
                        title: "James Webb Telescope Data",
                        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
                        media_type: "image",
                        date: "2026-02-09",
                        explanation: "New telemetry from deep field sensors indicates anomalous star formation.",
                        source_url: "https://webbtelescope.org/contents/news-releases/2024/news-2024-105"
                    },
                    {
                        title: "Mars Colony Progress",
                        url: "https://images-assets.nasa.gov/image/PIA25626/PIA25626~orig.jpg", // Valid NASA image of Mars
                        media_type: "image",
                        date: "2026-02-08",
                        explanation: "Habitat construction in Cydonia region reaches 40% completion.",
                        source_url: "https://mars.nasa.gov/mars2020/mission/status/"
                    },
                    {
                        title: "Lunar Gateway Station",
                        url: "https://images.unsplash.com/photo-1541873676-a18131494184?q=80&w=1000&auto=format&fit=crop",
                        media_type: "image",
                        date: "2026-02-07",
                        explanation: "Assembly of the HALO module completed in lunar orbit.",
                        source_url: "https://www.nasa.gov/mission/gateway/halo/"
                    },
                    {
                        title: "Solar Flare Warning",
                        url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop",
                        media_type: "image",
                        date: "2026-02-06",
                        explanation: "Class X flare detected. Potential disruption to high-latitude comms.",
                        source_url: "https://www.swpc.noaa.gov/products/alerts-watches-and-warnings"
                    },
                    {
                        title: "Asteroid Mining Test",
                        url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1000&auto=format&fit=crop",
                        media_type: "image",
                        date: "2026-02-05",
                        explanation: "OSIRIS-REx 2 successfully anchors to asteroid Bennu-B.",
                        source_url: "https://www.asteroidmission.org/mission/"
                    }
                ]);
            } finally {
                setLoading(false);
            }
        }
        fetchNews();
    }, []);

    return (
        <div className="absolute left-4 top-24 w-80 h-[80vh] glass-panel hud-border p-4 overflow-hidden flex flex-col pointer-events-auto z-10">
            <div className="flex items-center justify-between mb-4 border-b border-[rgba(0,243,255,0.2)] pb-2">
                <h2 className="text-xl font-rajdhani font-bold neon-text text-neon-blue tracking-wider flex items-center gap-2">
                    <Satellite size={18} />
                    NASA LIVE FEED
                </h2>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar">
                {loading ? (
                    <div className="text-xs text-neon-blue animate-pulse font-mono">
                        ESTABLISHING SECURE UPLINK...
                    </div>
                ) : (
                    news.map((item, idx) => (
                        <div key={idx} className="group relative border border-[rgba(0,243,255,0.1)] bg-[rgba(0,0,0,0.4)] hover:bg-[rgba(0,243,255,0.05)] transition-all rounded overflow-hidden">
                            <div className="h-32 w-full overflow-hidden bg-black flex items-center justify-center">
                                {item.media_type === 'video' ? (
                                    <div className="text-neon-blue flex flex-col items-center">
                                        <div className="w-12 h-12 border-2 border-neon-blue rounded-full flex items-center justify-center mb-2">
                                            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-neon-blue border-b-[8px] border-b-transparent ml-1"></div>
                                        </div>
                                        <span className="text-[10px] font-mono">VIDEO SOURCE</span>
                                    </div>
                                ) : (
                                    <img
                                        src={item.url}
                                        alt={item.title}
                                        className="w-full h-full object-cover opacity-100 hover:scale-110 transition-transform duration-500"
                                    />
                                )}
                            </div>
                            <div className="p-3">
                                <h3 className="text-sm font-bold text-white mb-1 font-rajdhani leading-tight uppercase">
                                    {item.title}
                                </h3>
                                <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono mb-2">
                                    <span>{item.date}</span>
                                    <a
                                        href={item.source_url || `https://apod.nasa.gov/apod/ap${item.date.slice(2).replace(/-/g, '')}.html`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-neon-blue hover:text-white transition-colors flex items-center gap-1 cursor-pointer z-20 pointer-events-auto"
                                    >
                                        SOURCE <ExternalLink size={10} />
                                    </a>
                                </div>
                                <p className="text-[10px] text-gray-300 line-clamp-3 font-mono leading-relaxed">
                                    {item.explanation}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-2 pt-2 border-t border-[rgba(0,243,255,0.2)] text-[10px] text-gray-500 font-mono flex justify-between">
                <span>SOURCE: NASA APOD API</span>
                <span className="animate-pulse text-data-green">● REC</span>
            </div>
        </div>
    );
};

export default NewsPanel;
