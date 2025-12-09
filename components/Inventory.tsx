import React, { useState } from 'react';
import { SkuData } from '../types';
import { Search, Filter, Download, BrainCircuit, ArrowRight } from 'lucide-react';

interface InventoryProps {
  skuData: SkuData[];
}

const Inventory: React.FC<InventoryProps> = ({ skuData }) => {
  const [filter, setFilter] = useState('');

  const filteredData = skuData.filter(sku => 
    sku.name.toLowerCase().includes(filter.toLowerCase()) || 
    sku.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Fashion Inventory (FIM)</h2>
          <p className="text-slate-400 mt-1">Real-time stock ledger & SKU management</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-luxury-800 text-slate-300 px-4 py-2 rounded-lg border border-luxury-700 hover:bg-luxury-700 transition-colors">
            <Filter size={18} />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 bg-luxury-gold text-luxury-900 font-semibold px-4 py-2 rounded-lg hover:bg-yellow-500 transition-colors shadow-lg shadow-yellow-500/20">
            <Download size={18} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      <div className="bg-luxury-800 border border-luxury-700 rounded-xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-luxury-700 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by SKU name, ID or Category..."
              className="w-full bg-slate-900/50 border border-luxury-700 text-slate-200 pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-luxury-gold transition-colors"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-medium uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4">SKU Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Unit Cost</th>
                <th className="px-6 py-4 text-right">Retail Price</th>
                <th className="px-6 py-4 text-center">Stock Level</th>
                <th className="px-6 py-4 text-center">AI Demand (30d)</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-700">
              {filteredData.map((sku) => (
                <tr key={sku.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-white">{sku.name}</span>
                      <span className="text-xs text-slate-500">{sku.variant} • {sku.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-700 text-slate-300 border border-slate-600">
                      {sku.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-400">${sku.unitCost}</td>
                  <td className="px-6 py-4 text-right text-white font-medium">${sku.currentPrice}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-mono text-slate-200">{sku.stockLevel}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                     <div className="flex items-center justify-center gap-1.5">
                       <BrainCircuit size={14} className="text-indigo-400" />
                       <span className="text-indigo-300 font-semibold">{sku.predictedDemand}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={sku.status} />
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-luxury-gold hover:text-white transition-colors text-xs font-medium flex items-center gap-1">
                      Manage <ArrowRight size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    'Healthy': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'Low Stock': 'bg-red-500/10 text-red-400 border-red-500/20',
    'Overstock': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  };
  const currentStyle = styles[status as keyof typeof styles] || styles['Healthy'];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${currentStyle}`}>
      {status}
    </span>
  );
};

export default Inventory;
