import React from 'react';
import { Module } from '../types';
import { LayoutDashboard, Shirt, Tag, BrainCircuit, LogOut, Settings } from 'lucide-react';

interface SidebarProps {
  activeModule: Module;
  onNavigate: (module: Module) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, onNavigate }) => {
  const navItems = [
    { id: Module.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: Module.INVENTORY, label: 'Inventory (FIM)', icon: Shirt },
    { id: Module.PRICING, label: 'Pricing AI', icon: Tag },
    { id: Module.ACCOUNTING_AI, label: 'Accounting Agent', icon: BrainCircuit },
  ];

  return (
    <aside className="w-64 bg-luxury-900 border-r border-luxury-800 flex flex-col h-full shrink-0 transition-all duration-300">
      <div className="p-6 border-b border-luxury-800 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-luxury-gold to-yellow-600 rounded-full flex items-center justify-center font-bold text-luxury-900">
          F
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">FESYEN PRO</h1>
          <p className="text-xs text-slate-400">Enterprise ERP</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-luxury-800 text-luxury-gold shadow-lg shadow-black/20'
                  : 'text-slate-400 hover:bg-luxury-800/50 hover:text-slate-100'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-luxury-gold' : 'text-slate-500 group-hover:text-slate-300'} />
              <span className="font-medium">{item.label}</span>
              {item.id === Module.ACCOUNTING_AI && (
                <span className="ml-auto text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/30">
                  AI
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-luxury-800 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-slate-100 transition-colors">
          <Settings size={18} />
          <span className="text-sm">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 transition-colors">
          <LogOut size={18} />
          <span className="text-sm">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
