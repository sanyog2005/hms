import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, Plus, Search, Filter, 
  AlertTriangle, Calendar, Tag, Database, 
  ArrowUpRight, History, Edit3, Trash2,
  ChevronRight, Box, ShieldAlert, BarChart3,
  X, CheckCircle2, Factory
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_INVENTORY = [
  { id: 'M101', name: 'Amoxicillin 500mg', category: 'Antibiotics', totalStock: 450, unit: 'Capsules', 
    batches: [
      { no: 'B-88201', qty: 200, mfg: '2025-01-10', exp: '2026-10-15', status: 'Active' },
      { no: 'B-88202', qty: 250, mfg: '2025-03-20', exp: '2027-03-20', status: 'Active' }
    ]
  },
  { id: 'M102', name: 'Paracetamol 650mg', category: 'Analgesics', totalStock: 1200, unit: 'Tablets', 
    batches: [
      { no: 'P-99012', qty: 1200, mfg: '2025-02-01', exp: '2026-04-12', status: 'Expiring Soon' }
    ]
  },
  { id: 'M103', name: 'Atorvastatin 40mg', category: 'Statins', totalStock: 80, unit: 'Tablets', 
    batches: [
      { no: 'AT-441', qty: 80, mfg: '2024-11-15', exp: '2026-03-20', status: 'Low Stock' }
    ]
  },
  { id: 'M104', name: 'Insulin Glargine', category: 'Antidiabetic', totalStock: 0, unit: 'Vials', 
    batches: [
      { no: 'INS-002', qty: 0, mfg: '2024-08-10', exp: '2026-02-01', status: 'Expired' }
    ]
  }
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  </div>
);

const ExpiryBadge = (expDate) => {
  const today = new Date();
  const expiry = new Date(expDate);
  const diffMonths = (expiry.getFullYear() - today.getFullYear()) * 12 + (expiry.getMonth() - today.getMonth());
  
  if (diffMonths <= 0) return { label: 'Expired', style: 'bg-rose-50 text-rose-700 border-rose-200' };
  if (diffMonths <= 3) return { label: 'Expiring Soon', style: 'bg-amber-50 text-amber-700 border-amber-200' };
  return { label: 'Safe', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
};

// --- Main Page Component ---

const MedicineInventory = () => {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'add'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMed, setSelectedMed] = useState(null);

  const filteredInventory = useMemo(() => 
    inventory.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase())), 
  [inventory, searchQuery]);

  const renderAddMedicine = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-4xl mx-auto"
    >
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2"><Plus className="text-indigo-600"/> Add New Inventory Item</h2>
        <button onClick={() => setViewMode('list')} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><X size={20}/></button>
      </div>
      <div className="p-8">
        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); setViewMode('list'); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Medicine Name *</label>
              <input type="text" placeholder="e.g., Metformin 500mg" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Category *</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none">
                <option>Antibiotics</option><option>Analgesics</option><option>Statins</option><option>Antidiabetics</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Storage Location</label>
              <input type="text" placeholder="e.g., Shelf A-12" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Minimum Stock Threshold</label>
              <input type="number" placeholder="50" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
            </div>
          </div>

          <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100">
             <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
               <Database size={14}/> Initial Batch Information
             </h4>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Batch Number</label>
                  <input type="text" placeholder="BN-001" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Mfg. Date</label>
                  <input type="date" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Expiry Date</label>
                  <input type="date" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm" />
                </div>
             </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={() => setViewMode('list')} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold">Cancel</button>
            <button type="submit" className="px-8 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700">Save to Inventory</button>
          </div>
        </form>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Medicine Inventory</h1>
          <p className="text-slate-500 text-sm mt-1">Track batches, manage stock levels, and monitor expiration dates.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50">
            <BarChart3 size={18} /> Reports
          </button>
          <button onClick={() => setViewMode('add')} className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 flex items-center gap-2 hover:bg-indigo-700">
            <Plus size={18} /> Add Medicine
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* KPI STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Items" value="2,480" subtitle="Across 42 categories" icon={Box} color="bg-blue-500" />
          <StatCard title="Expiring Soon" value="12" subtitle="Within 90 days" icon={Calendar} color="bg-amber-500" />
          <StatCard title="Out of Stock" value="4" subtitle="Requires procurement" icon={ShieldAlert} color="bg-rose-500" />
          <StatCard title="Monthly Usage" value="+15%" subtitle="Stock turnover rate" icon={ArrowUpRight} color="bg-emerald-500" />
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'list' ? (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Search & Filter Bar */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                <div className="relative w-full sm:w-96">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" placeholder="Search by medicine name or batch ID..." 
                    value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-600 text-sm font-bold flex items-center gap-2 hover:bg-slate-50"><Filter size={16}/> Filters</button>
                </div>
              </div>

              {/* Inventory Table */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50/50 text-[11px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Medicine & Category</th>
                      <th className="px-6 py-4">Batch Details</th>
                      <th className="px-6 py-4">Current Stock</th>
                      <th className="px-6 py-4">Expiry Tracking</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredInventory.map((med) => (
                      <React.Fragment key={med.id}>
                        <tr className="group hover:bg-slate-50/80 transition-colors">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-4">
                              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Package size={20}/></div>
                              <div>
                                <p className="font-bold text-slate-900">{med.name}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{med.category}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-xs font-bold text-slate-700">{med.batches.length} Active Batches</p>
                            <p className="text-[10px] text-slate-400">ID: {med.id}</p>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                               <span className={`font-black text-lg ${med.totalStock < 50 ? 'text-rose-600' : 'text-slate-900'}`}>{med.totalStock}</span>
                               <span className="text-[10px] font-bold text-slate-400 uppercase">{med.unit}</span>
                            </div>
                            <div className="w-24 bg-slate-100 h-1 rounded-full mt-1 overflow-hidden">
                               <div className={`h-full rounded-full ${med.totalStock < 50 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min((med.totalStock / 500) * 100, 100)}%` }}></div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            {med.batches.map((b, i) => {
                              const { label, style } = ExpiryBadge(b.exp);
                              return (
                                <div key={i} className="flex items-center gap-2 mb-1 last:mb-0">
                                   <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${style}`}>{label}</span>
                                   <span className="text-[10px] font-bold text-slate-500">{b.exp}</span>
                                </div>
                              );
                            })}
                          </td>
                          <td className="px-6 py-5 text-right">
                            <div className="flex justify-end gap-2">
                               <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="Edit Medicine"><Edit3 size={18}/></button>
                               <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="View History"><History size={18}/></button>
                            </div>
                          </td>
                        </tr>
                        {/* Sub-table for Batch Tracking (Detailed View) */}
                        <tr className="bg-slate-50/30">
                          <td colSpan="5" className="px-8 py-0">
                            <div className="border-l-4 border-indigo-200 py-3 px-6 my-2 space-y-2">
                               {med.batches.map((batch, idx) => (
                                 <div key={idx} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                    <div className="flex items-center gap-8">
                                      <div className="flex items-center gap-2">
                                        <Tag size={14} className="text-slate-400"/>
                                        <span className="text-xs font-bold text-slate-700">Batch: {batch.no}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Factory size={14} className="text-slate-400"/>
                                        <span className="text-xs text-slate-500">Mfg: {batch.mfg}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Database size={14} className="text-slate-400"/>
                                        <span className="text-xs text-slate-500">Qty: {batch.qty}</span>
                                      </div>
                                    </div>
                                    <button className="text-[10px] font-bold text-indigo-600 hover:underline">Update Stock</button>
                                 </div>
                               ))}
                            </div>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            renderAddMedicine()
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MedicineInventory;