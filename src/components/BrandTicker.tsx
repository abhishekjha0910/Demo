
import { motion } from 'framer-motion';

const brands = [
    "ABB", "Siemens", "Wärtsilä", "Yanmar", "Kongsberg",
    "Schneider Electric", "Danfoss", "Alfa Laval", "Sperry Marine",
    "Furuno", "JRC", "Cummins"
];

export const BrandTicker = () => {
    return (
        <div className="py-10 bg-background border-y border-border overflow-hidden">
            <div className="container-custom mb-6 text-center">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Trusted by Industry Leaders & Supplying Genuine Spares For</p>
            </div>
            <div className="relative flex overflow-hidden mask-linear-gradient">
                <motion.div
                    className="flex gap-16 min-w-max px-16"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 40,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <div key={index} className="flex items-center justify-center">
                            <span className="text-2xl md:text-3xl font-display font-bold text-muted-foreground/40 hover:text-accent transition-colors cursor-default whitespace-nowrap">
                                {brand}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};
