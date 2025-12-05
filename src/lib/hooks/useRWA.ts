/**
 * @fileoverview RWA (Real World Assets) hook for VIDDHANA platform
 * @description Manages RWA asset data, filtering, and price information
 */

import { useState, useCallback, useMemo } from 'react';
import type { RWAAsset, AssetCategory } from '../types/rwa';

type RiskLevel = RWAAsset['riskLevel'];

/**
 * Asset filter options
 */
export interface RWAFilters {
  category?: AssetCategory | 'all';
  riskLevel?: RiskLevel | 'all';
  minYield?: number;
  maxYield?: number;
  minInvestment?: number;
  maxInvestment?: number;
  searchQuery?: string;
  sortBy?: 'yield' | 'marketCap' | 'price' | 'name' | 'holders';
  sortDirection?: 'asc' | 'desc';
}

export interface AssetPriceData {
  priceUSD: number;
  change24h: number;
  change7d: number;
  change30d: number;
  volume24h: number;
  marketCap: number;
  priceHistory: { timestamp: number; price: number }[];
}

export interface UseRWAReturn {
  assets: RWAAsset[];
  filteredAssets: RWAAsset[];
  isLoading: boolean;
  error: Error | null;
  filters: RWAFilters;
  setFilters: (filters: RWAFilters) => void;
  refreshAssets: () => Promise<void>;
  getAssetById: (id: string) => RWAAsset | undefined;
  getAssetPrice: (assetId: string) => AssetPriceData | undefined;
  searchAssets: (query: string) => RWAAsset[];
}

// Empty initial state
const EMPTY_ASSETS: RWAAsset[] = [];

export function useRWA(initialFilters?: RWAFilters): UseRWAReturn {
  const [assets, setAssets] = useState<RWAAsset[]>(EMPTY_ASSETS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [filters, setFilters] = useState<RWAFilters>(initialFilters || {});
  const [priceData] = useState<Record<string, AssetPriceData>>({});

  const filteredAssets = useMemo(() => {
    let result = [...assets];

    if (filters.category && filters.category !== 'all') {
      result = result.filter(a => a.category === filters.category);
    }

    if (filters.riskLevel && filters.riskLevel !== 'all') {
      result = result.filter(a => a.riskLevel === filters.riskLevel);
    }

    if (filters.minYield !== undefined) {
      result = result.filter(a => a.apy >= (filters.minYield || 0));
    }

    if (filters.maxYield !== undefined) {
      result = result.filter(a => a.apy <= (filters.maxYield || Infinity));
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        a => a.name.toLowerCase().includes(query) || 
             a.symbol.toLowerCase().includes(query)
      );
    }

    if (filters.sortBy) {
      result.sort((a, b) => {
        let aVal: number, bVal: number;
        switch (filters.sortBy) {
          case 'yield':
            aVal = a.apy;
            bVal = b.apy;
            break;
          case 'marketCap':
            aVal = a.marketCap;
            bVal = b.marketCap;
            break;
          case 'price':
            aVal = a.price;
            bVal = b.price;
            break;
          default:
            return 0;
        }
        return filters.sortDirection === 'desc' ? bVal - aVal : aVal - bVal;
      });
    }

    return result;
  }, [assets, filters]);

  const refreshAssets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // In a real app, this would fetch from an API
      setAssets(EMPTY_ASSETS);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch assets'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getAssetById = useCallback(
    (id: string) => assets.find(a => a.id === id),
    [assets]
  );

  const getAssetPrice = useCallback(
    (assetId: string) => priceData[assetId],
    [priceData]
  );

  const searchAssets = useCallback(
    (query: string) => {
      const q = query.toLowerCase();
      return assets.filter(
        a => a.name.toLowerCase().includes(q) || a.symbol.toLowerCase().includes(q)
      );
    },
    [assets]
  );

  return {
    assets,
    filteredAssets,
    isLoading,
    error,
    filters,
    setFilters,
    refreshAssets,
    getAssetById,
    getAssetPrice,
    searchAssets,
  };
}

export default useRWA;
