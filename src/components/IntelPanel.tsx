'use client';

import { clsx } from 'clsx';
import { Activity, Radio, AlertTriangle } from 'lucide-react';
import { NormalizedEvent } from '@/lib/nasa';

interface IntelPanelProps {
    selectedEvent: NormalizedEvent | null;
    analysis: string | null;
    isAnalyzing: boolean;
}

const IntelPanel = ({ selectedEvent, analysis, isAnalyzing }: IntelPanelProps) => {
    return (
        <div className="absolute right-4 top-24 w-96 h-[80vh] glass-panel hud-border p-6 overflow-hidden flex flex-col pointer-events-auto z-10 transition-all duration-300">
            <div className="flex items-center justify-between mb-6 border-b border-[rgba(0,243,255,0.2)] pb-4">
                <h2 className="text-2xl font-rajdhani font-bold neon-text text-neon-blue tracking-wider">
                    PLANETARY INTEL
                </h2>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="text-xs text-red-400 font-mono">LIVE FEED</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
                {/* System Status - Always Visible */}
                <div className="p-4 bg-[rgba(0,243,255,0.05)] rounded border border-[rgba(0,243,255,0.1)]">
                    <div className="flex items-center gap-2 mb-2 text-neon-blue">
                        <Activity size={16} />
                        <span className="text-sm font-bold">SYSTEM STATUS</span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-mono">
                        EcoMind Neural Core: ONLINE
                        <br />
                        Satellite Uplink: STABLE (NASA EONET)
                        <br />
                        Gemini Reasoning Engine: STANDBY
                    </p>
                </div>

                {/* Dynamic Event Intel */}
                <div className={clsx(
                    "p-4 rounded border transition-colors duration-300",
                    selectedEvent
                        ? "bg-[rgba(255,0,60,0.1)] border-[rgba(255,0,60,0.4)]"
                        : "bg-[rgba(255,0,60,0.05)] border-[rgba(255,0,60,0.2)]"
                )}>
                    <div className="flex items-center gap-2 mb-2 text-alert-red">
                        <AlertTriangle size={16} />
                        <span className="text-sm font-bold">
                            {selectedEvent ? 'EVENT DETECTED' : 'SCANNING...'}
                        </span>
                    </div>
                    <div className="text-xs text-gray-300 leading-relaxed font-mono">
                        {selectedEvent ? (
                            <div className="space-y-2 animate-pulse-once">
                                <strong className="text-white block text-sm">{selectedEvent.title}</strong>

                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    <div>
                                        <span className="text-gray-500 block text-[10px]">CATEGORY</span>
                                        <span className="text-data-green">{selectedEvent.category}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500 block text-[10px]">DATE</span>
                                        <span className="text-white">{new Date(selectedEvent.date).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="mt-2 text-neon-blue border-t border-[rgba(0,243,255,0.2)] pt-2 min-h-[100px]">
                                    {isAnalyzing ? (
                                        <div className="flex flex-col gap-2">
                                            <span className="animate-pulse text-xs">ESTABLISHING NEURAL LINK...</span>
                                            <span className="animate-pulse delay-75 text-xs text-gray-500">ANALYZING TELEMETRY...</span>
                                            <span className="animate-pulse delay-150 text-xs text-gray-400">QUERYING GEMINI CORE...</span>
                                        </div>
                                    ) : analysis ? (
                                        <div className="prose prose-invert prose-xs max-w-none">
                                            <pre className="whitespace-pre-wrap font-mono text-xs text-gray-300 leading-relaxed">
                                                {analysis}
                                            </pre>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-gray-500">Awaiting analysis...</span>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <>
                                Scanning global telemetry for anomalies...
                                <br />
                                Waiting for event selection...
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[rgba(0,243,255,0.2)]">
                <div className="flex items-center gap-2 text-xs text-neon-blue font-mono">
                    <Radio size={12} className="animate-spin-slow" />
                    LISTENING TO GLOBAL FREQUENCIES
                </div>
            </div>
        </div>
    );
};

export default IntelPanel;
