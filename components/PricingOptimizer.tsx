import React, { useState } from 'react';
import { PricingRecommendation, SkuData } from '../types';
import { Sparkles, TrendingUp, ArrowRight, CheckCircle, RefreshCw } from 'lucide-react';
import { analyzePricing } from '../services/geminiService';

interface PricingProps {
  recommendations: PricingRecommendation[];
  skus: SkuData[];
}

const PricingOptimizer: React.FC<PricingProps> = ({ recommendations, skus }) => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<Record<string, string>>({});

  const handleDeepAnalyze = async (rec: PricingRecommendation) => {
    if (analyzingId) return;
    setAnalyzingId(rec.skuId);
    
    // Simulate context gathering from ERP
    const sku = skus.find(s => s.id === rec.skuId);
    const context = `Product: ${sku?.name}, Current Price: $${rec.currentPrice}, Competitor Price: $${rec.competitorPrice}, AI Suggested: $${rec.recommendedPrice}. Stock Level: ${sku?.stockLevel}. Demand Forecast: ${sku?.predictedDemand} units.`;
    
    const analysis = await analyzePricing(context);
    setAiAnalysis(prev => ({...prev, [rec.skuId]: analysis}));
    setAnalyzingId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-indigo-900/50 to-luxury-900 border border-indigo-500/30 rounded-xl p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <Sparkles size={120} />
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-white mb-2">Dynamic Pricing Engine (AI-2)</h2>
          <p className="text-indigo-200 max-w-2xl mx-auto">
            Optimizes margins using real-time competitor data, demand elasticity, and inventory velocity.
            Powered by Vertex AI Regression Models.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recommendations.map((rec) => {
            const sku = skus.find(s => s.id === rec.skuId);
            const isAnalyzed = !!aiAnalysis[rec.skuId];
            
            return (
            <div key={rec.skuId} className="bg-luxury-800 border border-luxury-700 rounded-xl p-6 shadow-xl flex flex-col relative group">
                <div className="absolute top-4 right-4 text-xs font-mono text-slate-500">
                    ID: {rec.skuId}
                </div>
                
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-white">{sku?.name || 'Unknown SKU'}</h3>
                    <p className="text-sm text-slate-400">{sku?.variant}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-900/50 p-3 rounded-lg border border-luxury-700/50">
                        <span className="block text-xs text-slate-500 uppercase">Current Price</span>
                        <span className="text-lg font-mono text-slate-300">${rec.currentPrice.toFixed(2)}</span>
                    </div>
                    <div className="bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/30 relative overflow-hidden">
                        <div className="absolute inset-0 bg-indigo-500/10 animate-pulse"></div>
                        <span className="block text-xs text-indigo-300 uppercase relative z-10">AI Optimized</span>
                        <span className="text-lg font-mono text-indigo-300 font-bold relative z-10">${rec.recommendedPrice.toFixed(2)}</span>
                    </div>
                </div>

                <div className="space-y-3 mb-6 flex-1">
                    <div className="flex items-start gap-3">
                        <TrendingUp size={16} className="text-emerald-400 mt-1 shrink-0" />
                        <p className="text-sm text-slate-300">{rec.reasoning}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                        <p className="text-xs text-slate-400">Competitor Average: <span className="text-slate-200">${rec.competitorPrice}</span></p>
                    </div>
                </div>

                {isAnalyzed && (
                    <div className="mb-4 p-3 bg-indigo-950/40 border border-indigo-500/20 rounded text-xs text-indigo-200 italic animate-fade-in">
                        " {aiAnalysis[rec.skuId]} "
                    </div>
                )}

                <div className="flex gap-3 mt-auto">
                    <button 
                        onClick={() => handleDeepAnalyze(rec)}
                        disabled={analyzingId === rec.skuId}
                        className="flex-1 py-2.5 px-4 rounded-lg border border-luxury-700 hover:bg-luxury-700 text-slate-300 text-sm font-medium transition-colors flex justify-center items-center gap-2"
                    >
                        {analyzingId === rec.skuId ? <RefreshCw className="animate-spin" size={16} /> : <Sparkles size={16} />}
                        {isAnalyzed ? 'Re-Analyze' : 'Deep Analysis'}
                    </button>
                    <button className="flex-1 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors shadow-lg shadow-emerald-900/20 flex justify-center items-center gap-2">
                        <CheckCircle size={16} />
                        Apply Price
                    </button>
                </div>
            </div>
            );
        })}
      </div>
    </div>
  );
};

export default PricingOptimizer;
