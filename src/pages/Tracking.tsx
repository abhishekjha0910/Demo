
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Calendar, CheckCircle, Truck, Anchor, Ship } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

interface TrackingStep {
    title: string;
    date: string;
    status: 'completed' | 'current' | 'upcoming';
    icon: any;
}

export const Tracking = () => {
    const [poNumber, setPoNumber] = useState('');
    const [trackingData, setTrackingData] = useState<TrackingStep[] | null>(null);
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSearching(true);

        // Simulate API delay
        setTimeout(() => {
            setTrackingData([
                { title: 'Order Received', date: 'Oct 24, 09:30 UTC', status: 'completed', icon: Package },
                { title: 'Dispatched from Rotterdam', date: 'Oct 25, 14:00 UTC', status: 'completed', icon: Truck },
                { title: 'In Transit (Vessel: MAERSK SEALAND)', date: 'Oct 28, 11:45 UTC', status: 'current', icon: Ship },
                { title: 'Customs Clearance', date: 'Estimated: Nov 02', status: 'upcoming', icon: CheckCircle },
                { title: 'Out for Delivery by Launch', date: 'Estimated: Nov 03', status: 'upcoming', icon: Anchor },
            ]);
            setIsSearching(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            <main className="pt-32 pb-24">
                <div className="container-custom max-w-4xl">
                    <div className="text-center mb-16">
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Track Your Shipment</h1>
                        <p className="text-xl text-muted-foreground">
                            Real-time logistics visibility for your critical marine spares.
                        </p>
                    </div>

                    <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-2xl mb-12">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={poNumber}
                                    onChange={(e) => setPoNumber(e.target.value)}
                                    placeholder="Enter PO Number (e.g., PO-8821)"
                                    className="pl-12 h-14 text-lg bg-background/50 border-input font-mono uppercase"
                                />
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                className="h-14 px-8 text-lg bg-accent text-accent-foreground hover:bg-accent/90"
                                disabled={isSearching || !poNumber}
                            >
                                {isSearching ? 'Tracking...' : 'Track Order'}
                            </Button>
                        </form>

                        {trackingData && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-8"
                            >
                                <div className="flex justify-between items-center pb-6 border-b border-border">
                                    <div>
                                        <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Status</div>
                                        <div className="text-2xl font-bold text-accent flex items-center gap-2">
                                            <Ship className="animate-pulse" /> In Transit
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">ETA</div>
                                        <div className="text-2xl font-bold">Nov 03, 2025</div>
                                    </div>
                                </div>

                                <div className="relative">
                                    {/* Line */}
                                    <div className="absolute left-8 top-0 bottom-0 w-px bg-border md:left-1/2" />

                                    <div className="space-y-12">
                                        {trackingData.map((step, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                                            >
                                                {/* Date for Desktop */}
                                                <div className="hidden md:block w-1/2 px-12 py-2 text-right">
                                                    {index % 2 !== 0 && (
                                                        <>
                                                            <div className="text-lg font-bold">{step.date}</div>
                                                            <div className="text-sm text-muted-foreground">Loc: UTC</div>
                                                        </>
                                                    )}
                                                </div>

                                                {/* Icon Center */}
                                                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border-4 border-card flex items-center justify-center z-10">
                                                    <div className={`w-full h-full rounded-full ${step.status === 'completed' ? 'bg-accent' :
                                                            step.status === 'current' ? 'bg-white animate-pulse' : 'bg-muted-foreground/30'
                                                        }`} />
                                                </div>

                                                {/* Content */}
                                                <div className="pl-16 md:pl-0 md:w-1/2 md:px-12">
                                                    <div className={`bg-muted/30 p-6 rounded-xl border border-border/50 hover:border-accent/30 transition-colors ${step.status === 'current' ? 'shadow-[0_0_20px_rgba(var(--accent),0.1)] border-accent' : ''
                                                        }`}>
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <step.icon className={`w-5 h-5 ${step.status === 'completed' || step.status === 'current' ? 'text-accent' : 'text-muted-foreground'}`} />
                                                            <h3 className={`font-bold ${step.status === 'upcoming' ? 'text-muted-foreground' : 'text-foreground'}`}>
                                                                {step.title}
                                                            </h3>
                                                        </div>

                                                        {/* Mobile Date */}
                                                        <div className="md:hidden text-sm text-muted-foreground mt-2">
                                                            <Calendar className="w-4 h-4 inline mr-1" /> {step.date}
                                                        </div>

                                                        {index % 2 === 0 && (
                                                            <div className="hidden md:block text-sm text-muted-foreground mt-2 text-right">
                                                                {step.date}
                                                            </div>
                                                        )}

                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Tracking;
