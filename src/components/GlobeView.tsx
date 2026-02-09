'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { GlobeMethods } from 'react-globe.gl';
import { NormalizedEvent } from '@/lib/nasa';

import * as THREE from 'three';

// Dynamically import Globe to avoid SSR issues
const Globe = dynamic(() => import('react-globe.gl'), {
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-screen text-neon-blue">Initializing Planetary Systems...</div>
});

interface GlobeViewProps {
    events: NormalizedEvent[];
    satellites?: any[];
    stations?: any[];
    weather?: any[];
    onEventSelect: (event: NormalizedEvent) => void;
    onStationSelect?: (station: any) => void;
}

const GlobeView = (props: GlobeViewProps) => {
    const { events, onEventSelect } = props;
    const globeEl = useRef<GlobeMethods | undefined>(undefined);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        // Auto-rotate
        if (globeEl.current) {
            globeEl.current.controls().autoRotate = true;
            globeEl.current.controls().autoRotateSpeed = 0.5;
            globeEl.current.controls().enableZoom = true;
        }
    }, []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 z-0 bg-black">
            <Globe
                ref={globeEl}
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
                atmosphereColor="#00f3ff"
                atmosphereAltitude={0.2}
                animateIn={true}
                // Data Visualization
                ringsData={events}
                ringColor={(d: any) => (t: any) => {
                    const id = String(d.id || '');
                    if (id.startsWith('SIM-FLOOD')) {
                        return `rgba(0,100,255,${1 - t})`; // Blue for floods
                    }
                    return `rgba(255,100,50,${1 - t})`; // Default Red/Orange
                }}
                ringMaxRadius={5}
                ringPropagationSpeed={2}
                ringRepeatPeriod={800}
                // Interactive Elements
                labelsData={events}
                labelLat={(d: any) => d.lat}
                labelLng={(d: any) => d.lng}
                labelText={(d: any) => d.title}
                labelSize={1.5}
                labelDotRadius={0.5}
                labelColor={() => 'rgba(255, 255, 255, 0.75)'}
                labelResolution={2}
                onLabelClick={(d: any) => onEventSelect(d)}
                // Satellites (3D Objects)
                objectsData={props.satellites}
                objectLat={(d: any) => d.lat}
                objectLng={(d: any) => d.lng}
                objectAltitude={(d: any) => d.alt}
                objectThreeObject={(d: any) => {
                    // Simple Sphere for now, can be replaced with models
                    const mesh = new THREE.Mesh(
                        new THREE.SphereGeometry(d.size || 0.5, 16, 16),
                        new THREE.MeshLambertMaterial({ color: d.color || 'white' })
                    );
                    return mesh;
                }}
                // Ground Stations (HTML Markers)
                htmlElementsData={[...(props.stations || []), ...(props.weather || [])]}
                htmlLat={(d: any) => d.lat}
                htmlLng={(d: any) => d.lng}
                htmlElement={(d: any) => {
                    const el = document.createElement('div');
                    el.style.transform = 'translate(-50%, -50%)';

                    if (d.type === 'weather') {
                        // Weather Widget Style
                        el.innerHTML = `
                            <div style="
                                display: flex; 
                                flex-direction: column; 
                                align-items: center; 
                                background: rgba(0, 20, 40, 0.7); 
                                border: 1px solid rgba(0, 243, 255, 0.3);
                                border-radius: 8px;
                                padding: 4px 8px;
                                backdrop-filter: blur(4px);
                                box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
                                cursor: pointer;
                                min-width: 60px;
                            ">
                                <div style="font-size: 16px; margin-bottom: 2px;">${d.icon}</div>
                                <div style="
                                    color: white; 
                                    font-size: 12px; 
                                    font-family: 'Rajdhani', sans-serif; 
                                    font-weight: 700;
                                ">${d.temp}</div>
                                <div style="
                                    color: #00f3ff; 
                                    font-size: 8px; 
                                    font-family: monospace;
                                    opacity: 0.8;
                                    text-transform: uppercase;
                                ">${d.name}</div>
                            </div>
                        `;
                    } else {
                        // Launch Station Style (Existing)
                        el.innerHTML = `
                            <div style="display: flex; flex-direction: column; align-items: center; cursor: pointer;">
                                <div style="width: 6px; height: 6px; background-color: ${d.color}; border-radius: 50%; box-shadow: 0 0 8px ${d.color}, 0 0 15px ${d.color}; margin-bottom: 4px;"></div>
                                <div style="
                                    color: ${d.color}; 
                                    font-size: 10px; 
                                    font-family: 'Rajdhani', sans-serif; 
                                    font-weight: 700; 
                                    letter-spacing: 1px;
                                    text-transform: uppercase;
                                    text-shadow: 0 0 5px black; 
                                    background: rgba(0, 10, 20, 0.6); 
                                    padding: 2px 6px; 
                                    border: 1px solid ${d.color}40;
                                    border-radius: 4px; 
                                    white-space: nowrap;
                                    backdrop-filter: blur(2px);
                                ">
                                    ${d.icon} ${d.name}
                                </div>
                            </div>
                        `;
                    }

                    el.onclick = () => {
                        if (d.type === 'weather') {
                            // No specific action for weather yet, maybe just a console log or minor effect
                            console.log(`Weather at ${d.name}: ${d.temp}`);
                        } else {
                            props.onStationSelect && props.onStationSelect(d);
                        }
                    };
                    return el;
                }}
            />
        </div>
    );
};

export default GlobeView;
