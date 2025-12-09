import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { TrendingUp, AlertCircle, ShoppingBag, DollarSign, BrainCircuit } from 'lucide-react';
import { SalesMetric } from '../types';

interface DashboardProps {
  salesData: SalesMetric[];
}

const Dashboard: React.FC<DashboardProps> = ({ salesData }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white">Executive Overview</h2>
          <p className="text-slate-400 mt-1">Real-time insights powered by Vertex AI Forecasting</p>
        </div>
        <div className="text-right">
          <span className="text-sm text-slate-400">Last updated:</span>
          <p className="text-sm font-mono text-luxury-gold">Just now</p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard 
          title="Total Revenue (MTD)" 
          value="$1,245,890" 
          change="+12.5%" 
          trend="up" 
          icon={DollarSign} 
        />
        <KpiCard 
          title="Active SKUs" 
          value="4,392" 
          change="+84 New" 
          trend="neutral" 
          icon={ShoppingBag} 
        />
        <KpiCard 
          title="Avg. Order Value" 
          value="$185.40" 
          change="+4.2%" 
          trend="up" 
          icon={TrendingUp} 
        />
        <KpiCard 
          title="Low Stock Alerts" 
          value="12" 
          change="Action Required" 
          trend="down" 
          icon={AlertCircle} 
          isAlert 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-luxury-800 border border-luxury-700 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-400" />
            Revenue vs AI Forecast (FDF)
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }} 
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Area type="monotone" dataKey="revenue" name="Actual Revenue" stroke="#d4af37" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="forecast" name="AI Prediction" stroke="#0ea5e9" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart */}
        <div className="bg-luxury-800 border border-luxury-700 rounded-xl p-6 shadow-xl flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-2">Category Performance</h3>
          <p className="text-sm text-slate-400 mb-6">Top performing categories this week</p>
          <div className="flex-1 min-h-[250px]">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Dresses', val: 65 },
                { name: 'Outerwear', val: 45 },
                { name: 'Accessories', val: 30 },
                { name: 'Shoes', val: 55 },
              ]} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569' }} />
                <Bar dataKey="val" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 p-3 bg-slate-700/30 rounded border border-slate-700/50">
             <div className="flex items-center gap-2 mb-1">
                <BrainCircuit size={14} className="text-indigo-400" />
                <span className="text-xs font-semibold text-indigo-300">AI Insight</span>
             </div>
             <p className="text-xs text-slate-300 leading-relaxed">
               "Outerwear" demand is projected to spike +15% next week due to incoming cold front. Consider moving safety stock to regional hubs.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard = ({ title, value, change, trend, icon: Icon, isAlert = false }: any) => (
  <div className="bg-luxury-800 border border-luxury-700 rounded-xl p-5 shadow-lg relative overflow-hidden group hover:border-luxury-gold/30 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${isAlert ? 'bg-red-500/20 text-red-400' : 'bg-slate-700/50 text-slate-300'}`}>
        <Icon size={20} />
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
        isAlert ? 'bg-red-500/20 text-red-400' : 
        trend === 'up' ? 'bg-emerald-500/20 text-emerald-400' : 
        trend === 'down' ? 'bg-red-500/20 text-red-400' : 'bg-slate-600/30 text-slate-400'
      }`}>
        {change}
      </span>
      <span className="text-xs text-slate-500">vs last period</span>
    </div>
  </div>
);

export default Dashboard;