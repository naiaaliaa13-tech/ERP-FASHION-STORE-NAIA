import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import AiAgent from './components/AiAgent';
import PricingOptimizer from './components/PricingOptimizer';
import { Module } from './types';
import { MOCK_SALES_DATA, MOCK_SKU_DATA, MOCK_PRICING_RECS } from './constants';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module>(Module.DASHBOARD);

  const renderModule = () => {
    switch (activeModule) {
      case Module.DASHBOARD:
        return <Dashboard salesData={MOCK_SALES_DATA} />;
      case Module.INVENTORY:
        return <Inventory skuData={MOCK_SKU_DATA} />;
      case Module.PRICING:
        return <PricingOptimizer recommendations={MOCK_PRICING_RECS} skus={MOCK_SKU_DATA} />;
      case Module.ACCOUNTING_AI:
        return <AiAgent />;
      default:
        return <Dashboard salesData={MOCK_SALES_DATA} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans selection:bg-luxury-gold selection:text-luxury-900">
      <Sidebar activeModule={activeModule} onNavigate={setActiveModule} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar for Mobile/General Context can go here */}
        <div className="h-16 border-b border-luxury-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
            <h1 className="text-xl font-semibold text-white tracking-tight">
              {activeModule === Module.DASHBOARD && 'Dashboard'}
              {activeModule === Module.INVENTORY && 'Inventory Management'}
              {activeModule === Module.PRICING && 'Pricing Intelligence'}
              {activeModule === Module.ACCOUNTING_AI && 'Accounting Agent'}
            </h1>
            <div className="flex items-center gap-4">
               <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                 <span className="text-xs font-medium text-emerald-400">System Operational</span>
               </div>
               <div className="w-8 h-8 rounded-full bg-luxury-gold/20 border border-luxury-gold/50 flex items-center justify-center text-luxury-gold font-bold text-xs">
                 JD
               </div>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 relative">
          {renderModule()}
        </div>
      </main>
    </div>
  );
};

export default App;
