import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, Plus, Search, AlertTriangle, 
  Calendar, Layers, ShieldAlert, CheckCircle2, 
  Pill, Activity, X, Database, Edit3, 
  ArrowRight, RefreshCcw, Box, UploadCloud
} from 'lucide-react';

// --- Mock Data ---
// Note: Current simulated year is 2026
const INVENTORY_DB = [
  { 
    id: 'MED-1042', name: 'Amoxicillin + Clavulanate 625mg', category: 'Antibiotic', 
    unit: 'Strip (10 tabs)', minThreshold: 50,
    batches: [
      { batchNo: 'BTH-9921', expiry: '2028-11', stock: 120, location: 'Rack A1' },
      { batchNo: 'BTH-8804', expiry: '2026-05', stock: 45, location: 'Rack A1' } // Near Expiry
    ]
  },
  { 
    id: 'MED-1043', name: 'Atorvastatin 40mg', category: 'Cardiology', 
    unit: 'Strip (15 tabs)', minThreshold: 100,
    batches: [
      { batchNo: 'BTH-7732', expiry: '2027-08', stock: 340, location: 'Rack C4' }
    ]
  },
  { 
    id: 'MED-1044', name: 'Insulin Glargine Vials 100IU/ml', category: 'Antidiabetic', 
    unit: 'Vial (10ml)', minThreshold: 20,
    batches: [
      { batchNo: 'BTH-6610', expiry: '2026-02', stock: 2, location: 'Cold Storage 1' } // Expired & Low Stock
    ]
  },
  { 
    id: 'MED-1045', name: 'Pantoprazole 40mg', category: 'Gastroenterology', 
    unit: 'Strip (10 tabs)', minThreshold: 200,
    batches: [
      { batchNo: 'BTH-5591', expiry: '2029-01', stock: 850, location: 'Rack B2' }
    ]
  },
  { 
    id: 'MED-1046', name: 'Azithromycin 500mg', category: 'Antibiotic', 
    unit: 'Strip (3 tabs)', minThreshold: 100,
    batches: [
      { batchNo: 'BTH-4421', expiry: '2027-12', stock: 0, location: 'Rack A2' } // Out of Stock
    ]
  }
];

// Helper to determine expiry status
const getExpiryStatus = (expiryDateStr) => {
  const currentDate = new Date('2026-03-14'); // Fixed current date for context
  const expDate = new Date(`${expiryDateStr}-01`);
  const monthsDiff = (expDate.getFullYear() - currentDate.getFullYear()) * 12 + (expDate.getMonth() - currentDate.getMonth());
  
  if (monthsDiff < 0) return { label: 'Expired', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' };
  if (monthsDiff <= 3) return { label: 'Expiring Soon', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
  return { label: 'Good', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
};

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const MedicineInventory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [activeMedId, setActiveMedId] = useState(null); // null = Add Medicine Mode
  const [isProcessing, setIsProcessing] = useState(false);

  // Computed Properties
  const enrichedInventory = useMemo(() => {
    return INVENTORY_DB.map(med => {
      const totalStock = med.batches.reduce((sum, b) => sum + b.stock, 0);
      const isLowStock = totalStock > 0 && totalStock <= med.minThreshold;
      const isOutOfStock = totalStock === 0;
      
      let worstExpiry = 'Good';
      med.batches.forEach(b => {
        if (b.stock > 0) {
          const status = getExpiryStatus(b.expiry).label;
          if (status === 'Expired') worstExpiry = 'Expired';
          else if (status === 'Expiring Soon' && worstExpiry !== 'Expired') worstExpiry = 'Expiring Soon';
        }
      });

      return { ...med, totalStock, isLowStock, isOutOfStock, expiryAlert: worstExpiry };
    });
  }, []);

  const activeMed = useMemo(() => enrichedInventory.find(m => m.id === activeMedId), [activeMedId, enrichedInventory]);

  const filteredInventory = useMemo(() => {
    return enrichedInventory.filter(med => {
      const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || med.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = 
        filterType === 'All' || 
        (filterType === 'Low Stock' && med.isLowStock) ||
        (filterType === 'Out of Stock' && med.isOutOfStock) ||
        (filterType === 'Expiry Alerts' && (med.expiryAlert === 'Expired' || med.expiryAlert === 'Expiring Soon'));
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterType, enrichedInventory]);

  const handleAction = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(activeMed ? `Inventory updated for ${activeMed.name}.` : "New medicine added to catalog.");
      if(!activeMed) setActiveMedId(enrichedInventory[0].id);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Inventory & Batch Tracking</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage stock levels, audit batches, and track upcoming expirations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveMedId(null)}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <Plus size={18} /> Add New Medicine
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Catalog" value="1,245" subtitle="Unique Medicines" icon={Database} color="bg-blue-500" />
          <StatCard title="Low Stock Alerts" value="28" subtitle="Requires Restock" icon={AlertTriangle} color="bg-amber-500" />
          <StatCard title="Expiring Soon" value="12" subtitle="Within 90 Days" icon={Calendar} color="bg-orange-500" />
          <StatCard title="Expired Stock" value="03" subtitle="Requires Disposal" icon={ShieldAlert} color="bg-rose-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Inventory Ledger (7 cols) */}
          <div className="xl:col-span-7 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Medicine Name, Category, or ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Low Stock', 'Out of Stock', 'Expiry Alerts'].map(t => (
                  <button 
                    key={t} onClick={() => setFilterType(t)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filterType === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Ledger List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Master Inventory Ledger</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredInventory.length} Items</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredInventory.map(med => {
                    const isActive = activeMedId === med.id;

                    return (
                      <motion.button
                        key={med.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveMedId(med.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            med.isOutOfStock ? 'bg-rose-50 text-rose-500' :
                            med.isLowStock ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'
                          }`}>
                            {med.isOutOfStock ? <ShieldAlert size={20}/> : med.isLowStock ? <AlertTriangle size={20}/> : <Box size={20}/>}
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{med.name}</h3>
                            <div className="flex items-center gap-2 mb-1">
                              <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-600' : 'text-slate-500'} uppercase tracking-wider`}>{med.category}</p>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{med.id}</p>
                            </div>
                            
                            {/* Expiry Warning Tags */}
                            {med.expiryAlert !== 'Good' && (
                              <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                med.expiryAlert === 'Expired' ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                              }`}>
                                <Calendar size={10}/> {med.expiryAlert} Batch Detected
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-4">
                          <p className={`text-[10px] font-black uppercase tracking-widest mb-0.5 ${med.isOutOfStock ? 'text-rose-400' : 'text-slate-400'}`}>Total Stock</p>
                          <p className={`text-xl font-black ${med.isOutOfStock ? 'text-rose-600' : med.isLowStock ? 'text-amber-600' : 'text-slate-800'}`}>
                            {med.totalStock} <span className="text-xs text-slate-500 font-medium ml-0.5">{med.unit.split(' ')[0]}</span>
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Action Console (5 cols) */}
          <div className="xl:col-span-5">
            <AnimatePresence mode="wait">
              
              {/* STATE 1: VIEW/UPDATE SPECIFIC MEDICINE BATCHES */}
              {activeMed ? (
                <motion.div
                  key={`view-${activeMed.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${
                            activeMed.isOutOfStock ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 
                            activeMed.isLowStock ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          }`}>
                            {activeMed.isOutOfStock ? 'OUT OF STOCK' : activeMed.isLowStock ? 'LOW STOCK' : 'IN STOCK'}
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeMed.id}</span>
                        </div>
                        <h2 className="text-2xl font-black mb-1 leading-tight pr-8">{activeMed.name}</h2>
                        <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
                          <Activity size={14}/> {activeMed.category}
                        </p>
                      </div>
                      <button onClick={() => setActiveMedId(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors absolute top-0 right-0">
                        <X size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* Batch Tracking Section */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                        <Layers className="text-indigo-600" size={18} /> Batch Tracking
                      </h3>
                      <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg flex items-center gap-1">
                        <Plus size={14}/> Receive Batch
                      </button>
                    </div>

                    <div className="space-y-3 mb-8">
                      {activeMed.batches.map((batch, idx) => {
                        const status = getExpiryStatus(batch.expiry);
                        return (
                          <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm group hover:border-indigo-200 transition-colors">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Batch No.</p>
                                <p className="font-mono font-bold text-sm text-slate-900">{batch.batchNo}</p>
                              </div>
                              <span className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-wider border flex items-center gap-1 ${status.bg} ${status.color} ${status.border}`}>
                                <Calendar size={10}/> Exp: {batch.expiry}
                              </span>
                            </div>
                            
                            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                              <p className="text-xs font-bold text-slate-500">Loc: {batch.location}</p>
                              <div className="flex items-center gap-3">
                                <p className="text-sm font-black text-slate-800">{batch.stock} <span className="text-[10px] text-slate-500 uppercase tracking-widest">{activeMed.unit.split(' ')[0]}s</span></p>
                                <button className="p-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-indigo-100 hover:text-indigo-600 transition-colors" title="Adjust Stock">
                                  <Edit3 size={14}/>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Stock Adjustment Quick Form */}
                    <div className="mt-auto bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Quick Adjust / Discard</h4>
                      <form onSubmit={handleAction} className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <select className="col-span-2 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-700">
                            <option>Select Batch to Adjust...</option>
                            {activeMed.batches.map(b => <option key={b.batchNo}>{b.batchNo} (Exp: {b.expiry})</option>)}
                          </select>
                          <input type="number" placeholder="Qty to remove" className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-900" />
                          <select className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-700">
                            <option>Reason: Dispensed</option>
                            <option>Reason: Expired/Damage</option>
                            <option>Reason: Correction</option>
                          </select>
                        </div>
                        <button 
                          type="submit" disabled={isProcessing}
                          className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-black text-sm shadow-md hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                        >
                          {isProcessing ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><RefreshCcw size={16}/> Update Ledger</>}
                        </button>
                      </form>
                    </div>

                  </div>
                </motion.div>
              ) : 
              
              /* STATE 2: ADD NEW MEDICINE FORM */
              (
                <motion.div
                  key="add-form"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Plus size={20} className="text-indigo-600" /> Catalog New Medicine
                    </h2>
                  </div>

                  <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
                    <form onSubmit={handleAction} className="space-y-6">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Generic / Brand Name *</label>
                        <input type="text" placeholder="e.g., Paracetamol 650mg" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Category *</label>
                          <select required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-700 appearance-none">
                            <option value="">Select...</option>
                            <option value="Antibiotic">Antibiotic</option>
                            <option value="Cardiology">Cardiology</option>
                            <option value="Endocrinology">Endocrinology</option>
                            <option value="Pain Management">Pain Management</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Unit Type *</label>
                          <select required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-700 appearance-none">
                            <option value="Strip">Strip</option>
                            <option value="Vial">Vial / Ampoule</option>
                            <option value="Bottle">Bottle (Syrup)</option>
                            <option value="Box">Box</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-4 border-t border-slate-100">
                        <label className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                          <Layers size={14} className="text-indigo-500"/> Initial Batch Receipt
                        </label>
                        <div className="grid grid-cols-2 gap-3 mt-2">
                          <input type="text" placeholder="Batch Number *" required className="p-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-900 shadow-sm" />
                          <input type="month" required className="p-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-700 shadow-sm" />
                          <input type="number" placeholder="Initial Stock Qty" required className="p-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-900 shadow-sm" />
                          <input type="text" placeholder="Storage Location" className="p-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold text-slate-900 shadow-sm" />
                        </div>
                      </div>

                      <button 
                        type="submit" disabled={isProcessing}
                        className="w-full py-4 mt-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                      >
                        {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Save to Inventory Catalog'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MedicineInventory;