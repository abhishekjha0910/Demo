
import { motion } from 'framer-motion';
import { useState } from 'react';

interface Hub {
    id: string;
    name: string;
    x: number;
    y: number;
    status: string;
}

const hubs: Hub[] = [
    { id: 'dubai', name: 'Dubai HQ', x: 620, y: 220, status: 'Active • 24/7 Support' },
    { id: 'rotterdam', name: 'Rotterdam Hub', x: 530, y: 160, status: 'Dispatching • 08:00 UTC' },
    { id: 'singapore', name: 'Singapore Hub', x: 780, y: 270, status: 'Active • High Volume' },
    { id: 'houston', name: 'Houston Branch', x: 250, y: 200, status: 'Online • 14:00 CST' },
    { id: 'shanghai', name: 'Shanghai Partner', x: 820, y: 200, status: 'Active • 16:00 CST' },
];

export const GlobalMap = () => {
    const [activeHub, setActiveHub] = useState<string | null>(null);

    return (
        <div className="relative w-full aspect-[2/1] bg-[#050a14] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* World Map Image Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg"
                    alt="World Map"
                    className="w-full h-full object-cover opacity-20 invert hue-rotate-180"
                />
                <div className="absolute inset-0 bg-[#050a14]/60 mix-blend-color" />
            </div>

            {/* Since drawing a full world map path is huge, I'll use a conceptual dot approach + the hubs */}
            {/* We can place the hubs using % or absolute coordinates on the viewBox */}

            {hubs.map((hub) => (
                <div
                    key={hub.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${(hub.x / 1000) * 100}%`, top: `${(hub.y / 500) * 100}%` }}
                    onMouseEnter={() => setActiveHub(hub.id)}
                    onMouseLeave={() => setActiveHub(null)}
                >
                    {/* Beacon Effect */}
                    <div className="relative flex items-center justify-center w-8 h-8 group cursor-pointer">
                        <motion.div
                            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute w-full h-full bg-accent/30 rounded-full"
                        />
                        <div className="w-3 h-3 bg-accent rounded-full shadow-[0_0_15px_2px_rgba(var(--accent),0.6)]" />

                        {/* Tooltip */}
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.9 }}
                            animate={{
                                opacity: activeHub === hub.id ? 1 : 0,
                                y: activeHub === hub.id ? -40 : 10,
                                scale: activeHub === hub.id ? 1 : 0.9,
                                pointerEvents: activeHub === hub.id ? 'auto' : 'none'
                            }}
                            className="absolute bottom-full mb-2 bg-card/90 backdrop-blur-md border border-accent/20 px-4 py-2 rounded-lg shadow-xl whitespace-nowrap z-20 min-w-[150px]"
                        >
                            <h4 className="font-bold text-accent text-sm">{hub.name}</h4>
                            <p className="text-xs text-muted-foreground">{hub.status}</p>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-8 border-transparent border-t-card/90" />
                        </motion.div>
                    </div>
                </div>
            ))}

            {/* Connection Lines (Conceptual) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <motion.path
                    d="M530,160 Q620,130 620,220 T780,270"
                    fill="none"
                    stroke="url(#lineGrid)"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 3, ease: 'easeInOut' }}
                />
                <linearGradient id="lineGrid" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="50%" stopColor="#cda434" />
                    <stop offset="100%" stopColor="transparent" />
                </linearGradient>
            </svg>
        </div>
    );
};
