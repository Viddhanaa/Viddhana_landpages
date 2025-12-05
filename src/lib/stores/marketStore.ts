import { create } from 'zustand';

interface MarketState {
  prices: Record<string, number>;
  lastUpdated: Date | null;
  isLoading: boolean;
  setPrices: (prices: Record<string, number>) => void;
  setLoading: (loading: boolean) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  prices: {},
  lastUpdated: null,
  isLoading: false,
  setPrices: (prices) => set({ prices, lastUpdated: new Date() }),
  setLoading: (isLoading) => set({ isLoading }),
}));
