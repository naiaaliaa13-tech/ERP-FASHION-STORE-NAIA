import { SalesMetric, SkuData, PricingRecommendation } from "./types";

export const MOCK_SALES_DATA: SalesMetric[] = [
  { date: 'Oct 01', revenue: 45000, forecast: 44000 },
  { date: 'Oct 05', revenue: 48000, forecast: 46000 },
  { date: 'Oct 10', revenue: 52000, forecast: 51000 },
  { date: 'Oct 15', revenue: 49000, forecast: 53000 },
  { date: 'Oct 20', revenue: 58000, forecast: 55000 },
  { date: 'Oct 25', revenue: 62000, forecast: 60000 },
  { date: 'Oct 30', revenue: 75000, forecast: 68000 },
];

export const MOCK_SKU_DATA: SkuData[] = [
  { id: 'SKU-001', name: 'Silk Evening Gown', category: 'Dresses', variant: 'Emerald / M', stockLevel: 12, unitCost: 180, currentPrice: 450, predictedDemand: 25, status: 'Low Stock' },
  { id: 'SKU-002', name: 'Italian Leather Tote', category: 'Accessories', variant: 'Tan', stockLevel: 45, unitCost: 120, currentPrice: 380, predictedDemand: 40, status: 'Healthy' },
  { id: 'SKU-003', name: 'Cashmere Scarf', category: 'Accessories', variant: 'Charcoal', stockLevel: 150, unitCost: 45, currentPrice: 120, predictedDemand: 30, status: 'Overstock' },
  { id: 'SKU-004', name: 'Velvet Blazer', category: 'Outerwear', variant: 'Navy / L', stockLevel: 28, unitCost: 150, currentPrice: 395, predictedDemand: 35, status: 'Healthy' },
  { id: 'SKU-005', name: 'Designer Sunglasses', category: 'Accessories', variant: 'Gold', stockLevel: 8, unitCost: 85, currentPrice: 220, predictedDemand: 15, status: 'Low Stock' },
];

export const MOCK_PRICING_RECS: PricingRecommendation[] = [
    {
        skuId: 'SKU-003',
        currentPrice: 120,
        recommendedPrice: 95,
        competitorPrice: 110,
        reasoning: 'Overstock detected. Competitor average is lower. Lower price to improve velocity (Inventory Turnover).'
    },
    {
        skuId: 'SKU-001',
        currentPrice: 450,
        recommendedPrice: 485,
        competitorPrice: 520,
        reasoning: 'High demand forecast (FDF) and limited stock. Market allows for premium pricing.'
    }
];
