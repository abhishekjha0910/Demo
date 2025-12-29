
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Plus, X } from 'lucide-react';

interface Hotspot {
    id: number;
    x: number; // percentage
    y: number; // percentage
    title: string;
    description: string;
    partNumber: string;
}

// Mock hotspots for demonstration
const defaultHotspots: Hotspot[] = [
    {
        id: 1,
        x: 30,
        y: 40,
        title: 'Control Unit',
        description: 'Main processor module with redundant power supply.',
        partNumber: 'CU-2024-X'
    },
    {
        id: 2,
        x: 65,
        y: 35,
        title: 'Hydraulic Actuator',
        description: 'High-pressure servo actuator for precise control.',
        partNumber: 'HA-5500'
    },
    {
        id: 3,
        x: 50,
        y: 75,
        title: 'Sensor Array',
        description: 'Multi-point temperature and pressure monitoring.',
        partNumber: 'SN-991'
    },
];

interface ProductSchematicProps {
    image: string;
}

export const ProductSchematic = ({ image }: ProductSchematicProps) => {
    const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

    return (
        <div className="relative rounded-2xl overflow-hidden bg-muted border border-border shadow-2xl">
            <div className="absolute top-4 left-4 z-10 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-border flex items-center gap-2">
                <Info className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold uppercase tracking-wider">Interactive Schematic</span>
            </div>

            <div className="relative aspect-[4/3] w-full cursor-crosshair" onClick={() => setActiveHotspot(null)}>
                <img src={image} alt="Schematic" className="w-full h-full object-cover opacity-80" />

                {/* Grid Overlay for "Blueprint" feel */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                {/* Hotspots */}
                {defaultHotspots.map((hotspot) => (
                    <div
                        key={hotspot.id}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                    >
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveHotspot(activeHotspot?.id === hotspot.id ? null : hotspot);
                            }}
                            className="relative group w-8 h-8 flex items-center justify-center"
                        >
                            <div className="absolute w-full h-full bg-accent rounded-full animate-ping opacity-75" />
                            <div className="relative w-4 h-4 bg-accent rounded-full shadow-[0_0_15px_rgba(var(--accent),0.6)] flex items-center justify-center border border-white">
                                <Plus className={`w-3 h-3 text-accent-foreground transition-transform duration-300 ${activeHotspot?.id === hotspot.id ? 'rotate-45' : ''}`} />
                            </div>
                        </button>
                    </div>
                ))}

                {/* Info Card Overlay */}
                <AnimatePresence>
                    {activeHotspot && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            className="absolute w-64 bg-card/95 backdrop-blur-xl border border-accent/30 rounded-xl p-4 shadow-2xl z-20"
                            style={{
                                left: `${Math.min(Math.max(activeHotspot.x, 10), 60)}%`,
                                top: `${Math.min(activeHotspot.y + 10, 80)}%`
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-accent">{activeHotspot.title}</h4>
                                <button onClick={() => setActiveHotspot(null)} className="text-muted-foreground hover:text-foreground">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                                {activeHotspot.description}
                            </p>
                            <div className="inline-block bg-accent/10 px-2 py-1 rounded text-xs font-mono text-accent border border-accent/20">
                                PN: {activeHotspot.partNumber}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
