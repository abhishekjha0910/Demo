
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuoteItem {
    id: number;
    name: string;
    image: string;
    quantity: number;
}

interface QuoteStore {
    items: QuoteItem[];
    isOpen: boolean;
    addItem: (item: Omit<QuoteItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    toggleOpen: () => void;
    clearQuote: () => void;
}

export const useQuoteStore = create<QuoteStore>()(
    persist(
        (set) => ({
            items: [],
            isOpen: false,
            addItem: (item) =>
                set((state) => {
                    const existing = state.items.find((i) => i.id === item.id);
                    if (existing) {
                        return {
                            items: state.items.map((i) =>
                                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                            ),
                            isOpen: true, // Open cart when adding
                        };
                    }
                    return {
                        items: [...state.items, { ...item, quantity: 1 }],
                        isOpen: true
                    };
                }),
            removeItem: (id) =>
                set((state) => ({
                    items: state.items.filter((i) => i.id !== id),
                })),
            updateQuantity: (id, quantity) =>
                set((state) => ({
                    items: state.items.map((i) =>
                        i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
                    ),
                })),
            toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),
            clearQuote: () => set({ items: [] }),
        }),
        {
            name: 'quote-storage',
        }
    )
);
