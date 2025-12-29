
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const EngineeringHUD = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    // Generate random data streams
    // Generate random data streams
    const dataStreams = Array.from({ length: 6 }).map((_, i) => (
        <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2 + Math.random(), repeat: Infinity }}
            className="font-mono text-sm font-bold text-accent absolute z-10"
            style={{
                top: `${20 + Math.random() * 60}%`,
                right: `${10 + Math.random() * 20}%`,
                textShadow: '0 0 10px rgba(var(--accent), 0.5)'
            }}
        >
            <div>SYS_CHK_{i}: OK</div>
            <div>PRES: {100 + Math.floor(Math.random() * 50)} BAR</div>
            <div>TEMP: {60 + Math.floor(Math.random() * 20)} C</div>
        </motion.div>
    ));

    return (
        <motion.div
            ref={containerRef}
            style={{ opacity }}
            className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        >
            {/* Grid Floor - Increased Opacity */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            {/* Rotating Rings - Increased Opacity & Thickness */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-2 border-accent/20 rounded-full opacity-50" />
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border-2 border-dashed border-accent/30 rounded-full opacity-60"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/20 rounded-full opacity-50 px-4"
            >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-accent rounded-full shadow-[0_0_15px_rgba(var(--accent),1)]" />
            </motion.div>

            {/* Crosshairs - Increased Visibility */}
            <div className="absolute top-10 left-10 w-24 h-24 border-l-4 border-t-4 border-accent/60" />
            <div className="absolute top-10 right-10 w-24 h-24 border-r-4 border-t-4 border-accent/60" />
            <div className="absolute bottom-10 left-10 w-24 h-24 border-l-4 border-bottom-4 border-accent/60" />
            <div className="absolute bottom-10 right-10 w-24 h-24 border-r-4 border-bottom-4 border-accent/60" />

            {/* Data Streams */}
            {dataStreams}

            {/* Central Horizon Line */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        </motion.div>
    );
};
