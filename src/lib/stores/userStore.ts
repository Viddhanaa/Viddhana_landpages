import { create } from 'zustand';

interface UserState {
  user: {
    address?: string;
    kycTier: number;
    reputationScore: number;
    totalInvested: number;
    totalReturns: number;
  } | null;
  isConnected: boolean;
  kycTier: number;
  setUser: (user: UserState['user']) => void;
  setConnected: (connected: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isConnected: false,
  kycTier: 0,
  setUser: (user) => set({ user, kycTier: user?.kycTier || 0 }),
  setConnected: (isConnected) => set({ isConnected }),
}));
