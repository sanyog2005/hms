import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, Syringe, Monitor, AlertTriangle, 
  Search, Plus, ArrowRight, TrendingDown, 
  Clock, BarChart3, Pill, Boxes 
} from 'lucide-react';

// --- Mock Data ---
const CATEGORIES = [
  { 
    id: 'meds', 
    title: 'Pharmacy & Drugs', 
    count: '12,450', 
    subtext: 'Generics, Schedule H, Narcotics', 
    icon: Pill, 
    color: 'bg-blue-500', 
    alert: 12 // items low stock
  },
  { 
    id: 'consumables', 
    title: 'Medical Consumables', 
    count: '3,800', 
    subtext: 'Gloves, Syringes, PPE Kits', 
    icon: Syringe, 
    color: 'bg-emerald-500', 
    alert: 0 
  },
  { 
    id: 'assets', 
    title: 'Fixed Assets', 
    count: '450', 
    subtext: 'Ventilators, Beds, MRI', 
    icon: Monitor, 
    color: 'bg-purple-500', 
    alert: 3 // AMC expiring
  },
  { 
    id: 'general', 
    title: 'General Store', 
    count: '1,200', 
    subtext: 'Stationery, Housekeeping', 
    icon: Boxes, 
    color: 'bg-orange-500', 
    alert: 5 
  },
];

const ALERTS = [
  { id: 1, name: 'Paracetamol IV 100ml', type: 'Stockout', msg: 'Stock below 10 units', severity: 'high' },
  { id: 2, name: 'MRI Machine (Siemens)', type: 'AMC', msg: 'Maintenance contract expires in 5 days', severity: 'medium' },
  { id: 3, name: 'Surgical Gloves (L)', type: 'Expiry', msg: 'Batch #882 expires next week', severity: 'high' },
];

// --- Sub-Components ---

const StatCard = ({ label, value, icon: Icon, trend }) => (
  <div className="bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between shadow-sm">
    <div>
      <p className="text-xs text-gray-500 font-medium uppercase">{label}</p>
      <h4 className="text-2xl font-bold text-gray-900 mt-1">{value}</h4>
      <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1 font-medium">
        <TrendingDown size={12} className="rotate-180" /> {trend}
      </p>
    </div>
    <div className="bg-gray-50 p-3 rounded-lg text-gray-400">
      <Icon size={20} />
    </div>
  </div>
);

const InventoryMaster = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Package className="text-indigo-600" /> Inventory Command Center
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Centralized management for Pharmacy, Assets, and Hospital Supplies.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search SKU, Batch, or Item..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 text-sm font-medium">
            <Plus size={18} /> Add Item
          </button>
        </div>
      </div>

      {/* --- KPI STATS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Valuation" value="₹ 4.2 Cr" icon={BarChart3} trend="+12% vs last month" />
        <StatCard label="Low Stock Items" value="24" icon={AlertTriangle} trend="Needs Attention" />
        <StatCard label="Expiring (30 Days)" value="15" icon={Clock} trend="Action Required" />
        <StatCard label="Active POs" value="8" icon={Package} trend="In Transit" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- MAIN MODULES GRID --- */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredCard(cat.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all cursor-pointer group relative overflow-hidden"
            >
              {/* Decorative Background Blob */}
              <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 transition-transform duration-500 group-hover:scale-150 ${cat.color}`} />

              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${cat.color} bg-opacity-10 text-opacity-100 mb-4`}>
                  <cat.icon size={24} className={cat.color.replace('bg-', 'text-')} />
                </div>
                {cat.alert > 0 && (
                  <span className="bg-red-50 text-red-600 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 animate-pulse">
                    <AlertTriangle size={10} /> {cat.alert} Alerts
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
                {cat.title}
              </h3>
              <p className="text-sm text-gray-500 mb-6 h-10">{cat.subtext}</p>

              <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                <div>
                  <p className="text-2xl font-bold text-gray-800">{cat.count}</p>
                  <p className="text-xs text-gray-400 font-medium uppercase">Total SKUs</p>
                </div>
                <button className="p-2 rounded-full bg-gray-50 text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- RIGHT SIDEBAR: CRITICAL ALERTS --- */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-500" /> Critical Attention
            </h3>
            <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-600">3 New</span>
          </div>

          <div className="space-y-4">
            {ALERTS.map((alert) => (
              <div key={alert.id} className="p-3 rounded-lg border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase
                    ${alert.type === 'Stockout' ? 'bg-red-100 text-red-700' : 
                      alert.type === 'AMC' ? 'bg-purple-100 text-purple-700' : 'bg-amber-100 text-amber-700'}
                  `}>
                    {alert.type}
                  </span>
                  <span className="text-gray-300 hover:text-gray-500"><ArrowRight size={14}/></span>
                </div>
                <h4 className="text-sm font-bold text-gray-800 mb-1">{alert.name}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{alert.msg}</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:text-indigo-600 hover:border-indigo-300 transition-colors">
            View All Stock Alerts
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default InventoryMaster;