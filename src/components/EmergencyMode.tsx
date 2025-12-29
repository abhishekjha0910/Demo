
import { AlertCircle, Zap, PhoneCall } from 'lucide-react';
import { useEmergencyStore } from '@/store/emergencyStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

export const EmergencyBar = () => {
    const { isEmergency, setEmergency } = useEmergencyStore();

    return (
        <AnimatePresence>
            {isEmergency && (
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="bg-[#D32F2F] text-white border-b-2 border-white/20 sticky top-0 z-[60]"
                >
                    <div className="container-custom py-3 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3 animate-pulse">
                            <AlertCircle className="w-6 h-6 fill-white text-red-600" />
                            <span className="font-bold uppercase tracking-widest text-sm md:text-base">
                                EMERGENCY MODE ACTIVE • HIGH PRIORITY DISPATCH
                            </span>
                        </div>

                        <div className="flex gap-4 items-center">
                            <a href="tel:+971555555555" className="flex items-center gap-2 font-bold bg-white text-red-600 px-4 py-1.5 rounded-full hover:bg-white/90">
                                <PhoneCall className="w-4 h-4" />
                                24/7 HOTLINE
                            </a>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setEmergency(false)}
                                className="text-white hover:bg-white/20 h-8"
                            >
                                Deactivate
                            </Button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export const EmergencyToggle = () => {
    const { isEmergency, toggleEmergency } = useEmergencyStore();

    return (
        <button
            onClick={toggleEmergency}
            className={`fixed top-24 right-0 z-40 transition-all duration-300 rounded-l-xl p-2 shadow-xl border-l border-y border-white/10 ${isEmergency ? 'bg-red-600 translate-x-full' : 'bg-card/30 backdrop-blur-md hover:bg-red-900/50'
                }`}
            title="Toggle Emergency AOG Mode"
        >
            <div className="flex flex-col items-center gap-1">
                <div className={`p-2 rounded-full ${isEmergency ? 'bg-white text-red-600' : 'bg-red-600 text-white animate-pulse'}`}>
                    <Zap className="w-5 h-5" fill="currentColor" />
                </div>
                <span className="writing-vertical text-[10px] font-bold tracking-widest uppercase py-2 text-white/80">
                    AOG / Urgent
                </span>
            </div>
        </button>
    );
};
