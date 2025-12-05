/**
 * @fileoverview Portfolio data hook for VIDDHANA platform
 * @description Manages user portfolio data including holdings, valuations, and real-time updates
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAccount } from 'wagmi';
import { useUserStore } from '../stores/userStore';
import { useMarketStore } from '../stores/marketStore';
import { calculatePortfolioValue } from '../utils/calculations';

/**
 * Represents a single holding in the user's portfolio
 */
export interface Holding {
  /** Token or asset address */
  address: string;
  /** Token symbol */
  symbol: string;
  /** Token name */
  name: string;
  /** User's balance */
  balance: bigint;
  /** Formatted balance with decimals */
  formattedBalance: string;
  /** Current price in USD */
  priceUSD: number;
  /** Total value in USD */
  valueUSD: number;
  /** 24h price change percentage */
  change24h: number;
  /** Asset type (token, rwa, staked) */
  type: 'token' | 'rwa' | 'staked';
  /** Token decimals */
  decimals: number;
  /** Asset logo URL */
  logoUrl?: string;
}

/**
 * Portfolio allocation by category
 */
export interface PortfolioAllocation {
  /** Category name */
  category: string;
  /** Total value in category */
  value: number;
  /** Percentage of total portfolio */
  percentage: number;
  /** Color for visualization */
  color: string;
}

/**
 * Portfolio performance data point
 */
export interface PerformanceDataPoint {
  /** Timestamp */
  timestamp: number;
  /** Portfolio value at this point */
  value: number;
}

/**
 * Return type for usePortfolio hook
 */
export interface UsePortfolioReturn {
  /** List of user holdings */
  holdings: Holding[];
  /** Total portfolio value in USD */
  totalValue: number;
  /** Portfolio allocations by category */
  allocations: PortfolioAllocation[];
  /** 24h change in value */
  change24h: number;
  /** 24h change percentage */
  change24hPercent: number;
  /** Historical performance data */
  performanceHistory: PerformanceDataPoint[];
  /** Whether data is loading */
  isLoading: boolean;
  /** Error if any */
  error: Error | null;
  /** Refresh portfolio data */
  refresh: () => Promise<void>;
  /** Last update timestamp */
  lastUpdated: number | null;
}

/** Polling interval for real-time updates (30 seconds) */
const POLLING_INTERVAL = 30000;

/**
 * Hook for managing user portfolio data
 * 
 * @description Fetches and manages user holdings, calculates total value,
 * allocation percentages, and provides real-time updates via polling.
 * 
 * @example
 * ```tsx
 * const { holdings, totalValue, allocations, isLoading } = usePortfolio();
 * 
 * if (isLoading) return <Spinner />;
 * 
 * return (
 *   <div>
 *     <h2>Total Value: ${totalValue.toFixed(2)}</h2>
 *     {holdings.map(h => <HoldingCard key={h.address} holding={h} />)}
 *   </div>
 * );
 * ```
 * 
 * @returns {UsePortfolioReturn} Portfolio data and utilities
 */
export function usePortfolio(): UsePortfolioReturn {
  const { address, isConnected } = useAccount();
  const { kycTier } = useUserStore();
  const { prices } = useMarketStore();
  
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [performanceHistory, setPerformanceHistory] = useState<PerformanceDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  /**
   * Fetches user holdings from the API/blockchain
   */
  const fetchHoldings = useCallback(async (): Promise<Holding[]> => {
    if (!address) return [];

    try {
      // In production, this would call the actual API
      // const response = await fetch(`/api/portfolio/${address}`);
      // return response.json();

      // Mock data for development
      const mockHoldings: Holding[] = [
        {
          address: '0x1234...VDH',
          symbol: 'VDH',
          name: 'Viddhana Token',
          balance: BigInt('1000000000000000000000'),
          formattedBalance: '1,000',
          priceUSD: prices['VDH'] || 2.45,
          valueUSD: 2450,
          change24h: 5.2,
          type: 'token',
          decimals: 18,
          logoUrl: '/tokens/vdh.svg',
        },
        {
          address: '0x5678...RWA1',
          symbol: 'RWA-RE',
          name: 'Real Estate Token',
          balance: BigInt('50000000000000000000'),
          formattedBalance: '50',
          priceUSD: prices['RWA-RE'] || 100,
          valueUSD: 5000,
          change24h: 0.5,
          type: 'rwa',
          decimals: 18,
          logoUrl: '/tokens/rwa-re.svg',
        },
        {
          address: '0x9abc...STAKED',
          symbol: 'sVDH',
          name: 'Staked VDH',
          balance: BigInt('500000000000000000000'),
          formattedBalance: '500',
          priceUSD: prices['VDH'] || 2.45,
          valueUSD: 1225,
          change24h: 5.2,
          type: 'staked',
          decimals: 18,
          logoUrl: '/tokens/svdh.svg',
        },
      ];

      return mockHoldings;
    } catch (err) {
      throw new Error('Failed to fetch holdings');
    }
  }, [address, prices]);

  /**
   * Fetches historical performance data
   */
  const fetchPerformanceHistory = useCallback(async (): Promise<PerformanceDataPoint[]> => {
    if (!address) return [];

    try {
      // Mock 30-day history
      const now = Date.now();
      const history: PerformanceDataPoint[] = [];
      
      for (let i = 30; i >= 0; i--) {
        const timestamp = now - i * 24 * 60 * 60 * 1000;
        const baseValue = 8000;
        const variation = Math.sin(i / 5) * 500 + Math.random() * 200;
        history.push({
          timestamp,
          value: baseValue + variation + (30 - i) * 30,
        });
      }
      
      return history;
    } catch {
      return [];
    }
  }, [address]);

  /**
   * Refreshes all portfolio data
   */
  const refresh = useCallback(async (): Promise<void> => {
    if (!isConnected || !address) {
      setHoldings([]);
      setPerformanceHistory([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const [newHoldings, newHistory] = await Promise.all([
        fetchHoldings(),
        fetchPerformanceHistory(),
      ]);

      setHoldings(newHoldings);
      setPerformanceHistory(newHistory);
      setLastUpdated(Date.now());
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [isConnected, address, fetchHoldings, fetchPerformanceHistory]);

  // Initial fetch and polling setup
  useEffect(() => {
    refresh();

    const interval = setInterval(refresh, POLLING_INTERVAL);
    return () => clearInterval(interval);
  }, [refresh]);

  /**
   * Calculate total portfolio value
   */
  const totalValue = useMemo(() => {
    return calculatePortfolioValue(holdings);
  }, [holdings]);

  /**
   * Calculate 24h change
   */
  const { change24h, change24hPercent } = useMemo(() => {
    if (performanceHistory.length < 2) {
      return { change24h: 0, change24hPercent: 0 };
    }

    const currentValue = totalValue;
    const previousValue = performanceHistory[performanceHistory.length - 2]?.value || currentValue;
    const change = currentValue - previousValue;
    const percent = previousValue > 0 ? (change / previousValue) * 100 : 0;

    return { change24h: change, change24hPercent: percent };
  }, [totalValue, performanceHistory]);

  /**
   * Calculate portfolio allocations
   */
  const allocations = useMemo((): PortfolioAllocation[] => {
    if (totalValue === 0 || holdings.length === 0) {
      return [];
    }

    const categoryMap: Record<string, { value: number; color: string }> = {
      token: { value: 0, color: '#6366f1' },
      rwa: { value: 0, color: '#22c55e' },
      staked: { value: 0, color: '#f59e0b' },
    };

    holdings.forEach((holding) => {
      if (categoryMap[holding.type]) {
        categoryMap[holding.type].value += holding.valueUSD;
      }
    });

    return Object.entries(categoryMap)
      .filter(([, data]) => data.value > 0)
      .map(([category, data]) => ({
        category: category.charAt(0).toUpperCase() + category.slice(1),
        value: data.value,
        percentage: (data.value / totalValue) * 100,
        color: data.color,
      }));
  }, [holdings, totalValue]);

  return {
    holdings,
    totalValue,
    allocations,
    change24h,
    change24hPercent,
    performanceHistory,
    isLoading,
    error,
    refresh,
    lastUpdated,
  };
}

export default usePortfolio;
