// RWA Asset Types for VIDDHANA Platform

export enum AssetCategory {
  SOLAR = "Solar",
  REAL_ESTATE = "Real Estate",
  FIVE_G = "5G",
  EV_CHARGING = "EV Charging",
  AGRICULTURAL = "Agricultural",
  DATA_CENTERS = "Data Centers",
}

export interface DePINStatus {
  locationVerified: boolean;
  locationDetails: string;
  performanceScore: number; // 0-100
  performanceMetrics: {
    uptime: number; // percentage
    efficiency: number; // percentage
    lastOutput: string;
  };
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
  insuranceCoverage: number; // USD value
  insuranceProvider: string;
  insuranceExpiryDate: string;
  lastAuditDate: string;
  auditor: string;
}

export interface PriceHistory {
  timestamp: number;
  price: number;
  volume: number;
}

export interface RWAAsset {
  id: string;
  name: string;
  symbol: string;
  category: AssetCategory;
  description: string;
  longDescription: string;
  
  // Location
  location: {
    country: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  
  // Financials
  price: number; // Current price in USD
  previousPrice: number; // 24h ago price
  priceChange24h: number; // percentage
  marketCap: number;
  volume24h: number;
  totalSupply: number;
  circulatingSupply: number;
  
  // Yield
  apy: number; // Annual Percentage Yield
  projectedYield: number; // Annual yield in USD
  yieldFrequency: "daily" | "weekly" | "monthly" | "quarterly";
  lastYieldDistribution: string;
  
  // Investment
  minInvestment: number;
  maxInvestment: number | null;
  totalInvestors: number;
  
  // Risk
  riskLevel: "Low" | "Medium" | "Medium-High" | "High";
  riskScore: number; // 1-10
  
  // DePIN Verification
  depinStatus: DePINStatus;
  
  // Media
  imageUrl: string;
  thumbnailUrl: string;
  galleryUrls: string[];
  
  // Documents
  documents: {
    whitepaper: string;
    legalAgreement: string;
    auditReport: string;
    technicalSpecs: string;
  };
  
  // Asset Specific Details
  assetDetails: {
    capacity?: string; // e.g., "50 MW", "500 sqm"
    yearBuilt?: number;
    operationalSince?: string;
    expectedLifespan?: number; // years
    operator?: string;
    manufacturer?: string;
  };
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  verified: boolean;
  status: "active" | "pending" | "sold_out" | "maintenance";
}

export interface TradeOrder {
  id: string;
  assetId: string;
  userId: string;
  type: "buy" | "sell";
  orderType: "market" | "limit";
  amount: number; // Number of tokens
  pricePerToken: number;
  totalValue: number;
  fee: number;
  feePercentage: number;
  status: "pending" | "completed" | "cancelled" | "failed";
  createdAt: string;
  completedAt?: string;
  txHash?: string;
}

export interface AssetFilter {
  category?: AssetCategory | "all";
  minYield?: number;
  maxYield?: number;
  riskLevel?: RWAAsset["riskLevel"][];
  minInvestment?: number;
  maxInvestment?: number;
  location?: string;
  verified?: boolean;
  status?: RWAAsset["status"];
}

export interface SortOption {
  field: "apy" | "price" | "volume24h" | "createdAt" | "marketCap";
  direction: "asc" | "desc";
  label: string;
}

export type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";
