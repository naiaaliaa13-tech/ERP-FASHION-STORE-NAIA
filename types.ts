export enum Module {
  DASHBOARD = 'DASHBOARD',
  INVENTORY = 'INVENTORY',
  PRICING = 'PRICING',
  ACCOUNTING_AI = 'ACCOUNTING_AI',
}

export interface SkuData {
  id: string;
  name: string;
  category: string;
  variant: string;
  stockLevel: number;
  unitCost: number;
  currentPrice: number;
  predictedDemand: number; // 30-day forecast
  status: 'Healthy' | 'Low Stock' | 'Overstock';
}

export interface SalesMetric {
  date: string;
  revenue: number;
  forecast: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface PricingRecommendation {
  skuId: string;
  currentPrice: number;
  recommendedPrice: number;
  reasoning: string;
  competitorPrice: number;
}
