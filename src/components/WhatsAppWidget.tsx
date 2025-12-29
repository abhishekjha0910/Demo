
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const WhatsAppWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    // Auto-open after some time to encourage interaction
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!hasInteracted) {
                setIsOpen(true);
            }
        }, 10000); // 10 seconds delay
        return () => clearTimeout(timer);
    }, [hasInteracted]);

    const handleOpen = () => {
        setIsOpen(true);
        setHasInteracted(true);
    };

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsOpen(false);
        setHasInteracted(true); // Don't auto-open again
    };

    const handleSend = () => {
        // Open WhatsApp Web with a pre-filled message
        window.open('https://wa.me/1234567890?text=Hi,%20I%20am%20interested%20in%20marine%20parts.', '_blank');
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="bg-card border border-border rounded-2xl shadow-2xl p-4 w-72 pointer-events-auto origin-bottom-right"
                    >
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                        <MessageCircle className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-card rounded-full"></span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">Support Team</h4>
                                    <p className="text-xs text-muted-foreground">Typically replies instantly</p>
                                </div>
                            </div>
                            <button onClick={handleClose} className="text-muted-foreground hover:text-foreground">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="bg-muted/50 p-3 rounded-lg text-sm text-foreground/80 mb-4">
                            Hello! 👋 How can we help you with marine spares today?
                        </div>

                        <Button onClick={handleSend} className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white">
                            Start Chat on WhatsApp
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => isOpen ? setIsOpen(false) : handleOpen()}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-xl flex items-center justify-center pointer-events-auto transition-colors relative"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}

                {!isOpen && !hasInteracted && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                )}
            </motion.button>
        </div>
    );
};
