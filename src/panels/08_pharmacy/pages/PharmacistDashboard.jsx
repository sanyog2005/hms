import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pill, AlertTriangle, FileText, Search, 
  ShoppingCart, Activity, CheckCircle2, User, 
  Stethoscope, Clock, ArrowRight, Package,
  ShieldAlert, RefreshCcw, FileSignature, Receipt
} from 'lucide-react';

// --- Mock Data ---
const PRESCRIPTIONS = [
  { 
    id: 'RX-2026-881', patient: 'Vikram Malhotra', uhid: 'UHID-3391', 
    doctor: 'Dr. Rahul Verma', time: '10:15 AM', status: 'Pending Dispense',
    medicines: [
      { name: 'Amoxicillin 500mg', dosage: '1-1-1', duration: '5 Days', qty: 15, inStock: 450 },
      { name: 'Paracetamol 650mg', dosage: '1-0-1', duration: '3 Days', qty: 6, inStock: 1200 },
      { name: 'Pantoprazole 40mg', dosage: '1-0-0 (Fasting)', duration: '5 Days', qty: 5, inStock: 80 }
    ]
  },
  { 
    id: 'RX-2026-882', patient: 'Ananya Joshi', uhid: 'UHID-7721', 
    doctor: 'Dr. Priya Singh', time: '10:45 AM', status: 'Pending Dispense',
    medicines: [
      { name: 'Levothyroxine 50mcg', dosage: '1-0-0 (Fasting)', duration: '30 Days', qty: 30, inStock: 2 }, // Low stock simulated
      { name: 'Vitamin D3 60K', dosage: '1 per week', duration: '4 Weeks', qty: 4, inStock: 150 }
    ]
  },
  { 
    id: 'RX-2026-883', patient: 'David D Souza', uhid: 'UHID-2204', 
    doctor: 'Dr. Sarah Jenkins', time: '11:10 AM', status: 'Ready for Pickup',
    medicines: [
      { name: 'Atorvastatin 40mg', dosage: '0-0-1', duration: '30 Days', qty: 30, inStock: 340 }
    ]
  }
];

const STOCK_ALERTS = [
  { id: 'MED-101', name: 'Insulin Glargine Vials', category: 'Antidiabetic', currentStock: 2, minThreshold: 15, status: 'Critical Low', supplier: 'Bio-Gen Logistics' },
  { id: 'MED-102', name: 'Levothyroxine 50mcg', category: 'Endocrinology', currentStock: 2, minThreshold: 50, status: 'Critical Low', supplier: 'Global Pharma Corp' },
  { id: 'MED-103', name: 'Azithromycin 250mg', category: 'Antibiotic', currentStock: 0, minThreshold: 100, status: 'Out of Stock', supplier: 'Global Pharma Corp' },
  { id: 'MED-104', name: 'Amlodipine 20mg', category: 'Cardiology', currentStock: 25, minThreshold: 50, status: 'Low Stock', supplier: 'Lifeline Med-Tech' }
];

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

const PharmacistDashboard = () => {
  const [viewMode, setViewMode] = useState('prescriptions'); // 'prescriptions' | 'alerts'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRxId, setActiveRxId] = useState(PRESCRIPTIONS[0].id);
  const [activeAlertId, setActiveAlertId] = useState(STOCK_ALERTS[0].id);
  const [isProcessing, setIsProcessing] = useState(false);

  const activeRx = useMemo(() => PRESCRIPTIONS.find(r => r.id === activeRxId), [activeRxId]);
  const activeAlert = useMemo(() => STOCK_ALERTS.find(a => a.id === activeAlertId), [activeAlertId]);

  const filteredRx = useMemo(() => PRESCRIPTIONS.filter(r => r.patient.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase())), [searchQuery]);
  const filteredAlerts = useMemo(() => STOCK_ALERTS.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase())), [searchQuery]);

  const handleDispense = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Prescription ${activeRx.id} processed and sent to POS billing.`);
    }, 1000);
  };

  const handleRestock = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Purchase Order drafted for ${activeAlert.name} and sent to procurement.`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Pharmacy Dashboard</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage incoming e-prescriptions and monitor real-time inventory alerts.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Receipt size={18} /> Point of Sale (POS)
          </button>
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <ShoppingCart size={18} /> Restock Inventory
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Pending Rx" value="12" subtitle="To be dispensed" icon={FileSignature} color="bg-blue-500" />
          <StatCard title="Dispensed Today" value="184" subtitle="Successful orders" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Low Stock Items" value="28" subtitle="Below threshold" icon={AlertTriangle} color="bg-amber-500" />
          <StatCard title="Out of Stock" value="04" subtitle="Action Required" icon={ShieldAlert} color="bg-rose-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Dual Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Context Switcher & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setViewMode('prescriptions')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${viewMode === 'prescriptions' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <FileText size={16}/> E-Prescriptions
                </button>
                <button 
                  onClick={() => setViewMode('alerts')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${viewMode === 'alerts' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <AlertTriangle size={16}/> Stock Alerts
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder={viewMode === 'prescriptions' ? "Search Patient or Rx ID..." : "Search Medicine Name..."}
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
            </div>

            {/* Dynamic List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  {viewMode === 'prescriptions' ? 'Incoming Orders' : 'Inventory Warnings'}
                </span>
                <span className={`py-0.5 px-2 rounded-full text-[10px] font-bold ${viewMode === 'prescriptions' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}`}>
                  {viewMode === 'prescriptions' ? filteredRx.length : filteredAlerts.length} Items
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence mode="wait">
                  
                  {/* PRESCRIPTIONS LIST */}
                  {viewMode === 'prescriptions' && (
                    <motion.div key="rx-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                      {filteredRx.map(rx => {
                        const isActive = activeRxId === rx.id;
                        return (
                          <button
                            key={rx.id} onClick={() => setActiveRxId(rx.id)}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                              isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl shrink-0 transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                <User size={20}/>
                              </div>
                              <div>
                                <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{rx.patient}</h3>
                                <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{rx.medicines.length} Medicines</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{rx.id}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                rx.status === 'Pending Dispense' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                              }`}>
                                {rx.status}
                              </span>
                              <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{rx.time}</p>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {/* ALERTS LIST */}
                  {viewMode === 'alerts' && (
                    <motion.div key="alert-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                      {filteredAlerts.map(alert => {
                        const isActive = activeAlertId === alert.id;
                        const isOut = alert.currentStock === 0;
                        return (
                          <button
                            key={alert.id} onClick={() => setActiveAlertId(alert.id)}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                              isActive ? (isOut ? 'bg-rose-50/50 border-rose-600 shadow-sm ring-2 ring-rose-50' : 'bg-amber-50/50 border-amber-500 shadow-sm ring-2 ring-amber-50') 
                              : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                                isActive ? (isOut ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white') : (isOut ? 'bg-rose-100 text-rose-500' : 'bg-amber-100 text-amber-500')
                              }`}>
                                <Package size={20}/>
                              </div>
                              <div>
                                <h3 className={`font-black text-sm mb-0.5 ${isActive ? (isOut ? 'text-rose-900' : 'text-amber-900') : 'text-slate-900'}`}>{alert.name}</h3>
                                <p className={`text-xs font-bold ${isActive ? (isOut ? 'text-rose-700' : 'text-amber-700') : 'text-slate-600'} mb-1`}>Stock: {alert.currentStock}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{alert.id}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                isOut ? 'bg-rose-50 text-rose-600 border-rose-200 animate-pulse' : 'bg-amber-50 text-amber-600 border-amber-200'
                              }`}>
                                {alert.status}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Action Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              
              {/* PRESCRIPTION WORKSPACE */}
              {viewMode === 'prescriptions' && activeRx && (
                <motion.div
                  key={`rx-${activeRx.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  {/* Rx Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          E-PRESCRIPTION
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeRx.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2">{activeRx.patient}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeRx.uhid}</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activeRx.doctor}</span>
                      </div>
                    </div>
                    {/* Background Rx Graphic */}
                    <div className="absolute -bottom-6 -right-6 text-white/5 font-serif italic text-9xl font-black select-none pointer-events-none rotate-12">Rx</div>
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-6 px-2">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Prescribed Medicines</h3>
                      <span className="text-xs font-bold text-slate-500">{activeRx.medicines.length} Items</span>
                    </div>

                    <div className="space-y-4 mb-8">
                      {activeRx.medicines.map((med, idx) => {
                        const isLowStock = med.inStock < med.qty;
                        return (
                          <div key={idx} className={`bg-white border p-5 rounded-3xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${isLowStock ? 'border-rose-200' : 'border-slate-200'}`}>
                            <div className="flex items-start gap-4">
                              <div className={`p-2 rounded-xl mt-1 ${isLowStock ? 'bg-rose-50 text-rose-500' : 'bg-indigo-50 text-indigo-500'}`}>
                                <Pill size={20} />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900 text-base">{med.name}</h4>
                                <div className="flex items-center gap-3 mt-1.5">
                                  <span className="text-[10px] font-black uppercase text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">{med.dosage}</span>
                                  <span className="text-xs font-bold text-slate-500">{med.duration}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="w-full sm:w-auto mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-100 sm:pl-6 shrink-0 flex flex-row sm:flex-col items-center sm:items-end justify-between">
                              <div className="text-left sm:text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Dispense Qty</p>
                                <p className="text-xl font-black text-slate-800">{med.qty} <span className="text-xs text-slate-500">Units</span></p>
                              </div>
                              {isLowStock ? (
                                <span className="flex items-center gap-1 text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-1 rounded mt-2 uppercase border border-rose-200"><AlertTriangle size={12}/> Stock: {med.inStock}</span>
                              ) : (
                                <span className="text-[10px] font-bold text-emerald-600 mt-2">In Stock: {med.inStock}</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-auto">
                      <button 
                        onClick={handleDispense} disabled={isProcessing}
                        className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><Package size={18}/> Pack & Send to POS</>}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ALERTS WORKSPACE */}
              {viewMode === 'alerts' && activeAlert && (
                <motion.div
                  key={`alert-${activeAlert.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  {/* Alert Header */}
                  <div className={`p-8 text-white relative overflow-hidden transition-colors ${activeAlert.currentStock === 0 ? 'bg-rose-600' : 'bg-amber-500'}`}>
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className="px-3 py-1 bg-white/20 border border-white/30 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          INVENTORY ALERT
                        </span>
                        <span className="text-sm font-mono text-white/70">{activeAlert.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-1">{activeAlert.name}</h2>
                      <p className="text-white/80 text-sm font-medium mt-2">{activeAlert.category}</p>
                    </div>
                    <AlertTriangle size={160} className="absolute -bottom-10 -right-10 text-white/10 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* Stock Metrics */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Current Stock</p>
                        <p className={`text-5xl font-black ${activeAlert.currentStock === 0 ? 'text-rose-600' : 'text-amber-600'}`}>{activeAlert.currentStock}</p>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Min. Threshold</p>
                        <p className="text-5xl font-black text-slate-800">{activeAlert.minThreshold}</p>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm mb-8">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">Supplier Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Primary Vendor</span>
                          <span className="font-bold text-slate-900">{activeAlert.supplier}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Last Restocked</span>
                          <span className="font-bold text-slate-900">Feb 15, 2026</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Avg. Monthly Usage</span>
                          <span className="font-bold text-slate-900">120 Units</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto grid grid-cols-1 gap-3">
                      <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                        Mark as Resolved (Count Adjusted)
                      </button>
                      <button 
                        onClick={handleRestock} disabled={isProcessing}
                        className="py-4 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><RefreshCcw size={18}/> Draft Purchase Order</>}
                      </button>
                    </div>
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

export default PharmacistDashboard;