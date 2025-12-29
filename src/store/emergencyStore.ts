
import { create } from 'zustand';

interface EmergencyStore {
    isEmergency: boolean;
    toggleEmergency: () => void;
    setEmergency: (value: boolean) => void;
}

export const useEmergencyStore = create<EmergencyStore>((set) => ({
    isEmergency: false,
    toggleEmergency: () => set((state) => ({ isEmergency: !state.isEmergency })),
    setEmergency: (value) => set({ isEmergency: value }),
}));
