
import { X, Trash2, Send, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useQuoteStore } from '@/store/quoteStore';
import { useEffect, useState } from 'react';
import { useToast } from "@/hooks/use-toast";

export const QuoteSheet = () => {
    const { items, isOpen, toggleOpen, removeItem, updateQuantity } = useQuoteStore();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Prevent scrolling when sheet is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            toggleOpen();
            toast({
                title: "Quote Request Sent",
                description: "We'll get back to you within 24 hours.",
            });
            // In a real app, clearQuote() would be called here upon success
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleOpen}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Sheet */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full sm:w-[500px] bg-background border-l border-border z-50 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-border">
                            <h2 className="text-xl font-display font-bold flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-accent" />
                                Quote Request
                                <span className="text-sm font-sans font-normal text-muted-foreground ml-2">
                                    ({items.length} items)
                                </span>
                            </h2>
                            <Button variant="ghost" size="icon" onClick={toggleOpen}>
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                                        <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium">Your quote list is empty</h3>
                                        <p className="text-muted-foreground">Browse our catalog to add products.</p>
                                    </div>
                                    <Button variant="outline" onClick={toggleOpen}>
                                        Continue Browsing
                                    </Button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4 p-4 bg-muted/40 rounded-xl border border-border/50">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-lg bg-background"
                                        />
                                        <div className="flex-1 space-y-2">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-medium line-clamp-1">{item.name}</h4>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-muted-foreground hover:text-destructive transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-1 bg-background rounded-lg border border-border">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:bg-muted transition-colors"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:bg-muted transition-colors"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer / Form */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-border bg-muted/20">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-4">
                                        <h3 className="font-medium">Contact Details</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input placeholder="Full Name" required className="bg-background" />
                                            <Input placeholder="Company (Optional)" className="bg-background" />
                                        </div>
                                        <Input placeholder="Work Email" type="email" required className="bg-background" />
                                        <Input placeholder="Phone Number" type="tel" className="bg-background" />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-lg"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            "Sending Request..."
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                Send Quote Request <Send className="w-4 h-4" />
                                            </span>
                                        )}
                                    </Button>
                                    <p className="text-xs text-center text-muted-foreground">
                                        Our team will review your list and provide pricing within 24 hours.
                                    </p>
                                </form>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
