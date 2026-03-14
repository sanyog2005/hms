import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pill, Package, AlertTriangle, CheckCircle2, 
  Search, Filter, Clock, Printer, 
  ArrowUpRight, ShoppingCart, Calendar, Trash2,
  ChevronRight, FileText, Beaker, ShieldAlert
} from 'lucide-react';

// --- Mock Data ---
const PRESCRIPTIONS = [
  { id: 'RX-9901', patient: 'Rajesh Kumar', doctor: 'Dr. Sarah Jenkins', time: '10:15 AM', priority: 'STAT', items: 3, status: 'Pending' },
  { id: 'RX-9902', patient: 'Smriti Irani', doctor: 'Dr. Rahul Verma', time: '10:30 AM', priority: 'Routine', items: 1, status: 'Preparing' },
  { id: 'RX-9903', patient: 'Amit Patel', doctor: 'Dr. Priya Singh', time: '10:45 AM', priority: 'Routine', items: 5, status: 'Ready' },
  { id: 'RX-9890', patient: 'Neha Sharma', doctor: 'Dr. Sarah Jenkins', time: '09:00 AM', priority: 'Routine', items: 2, status: 'Dispensed' },
];

const STOCK_ALERTS = [
  { name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 12, threshold: 50, expiry: 'Oct 2026', status: 'Low Stock' },
  { name: 'Paracetamol 650mg', category: 'Analgesic', stock: 5, threshold: 100, expiry: 'Jan 2027', status: 'Critical' },
  { name: 'Atorvastatin 40mg', category: 'Statin', stock: 240, threshold: 100, expiry: 'Apr 2026', status: 'Expiring Soon' },
  { name: 'Insulin Glargine', category: 'Antidiabetic', stock: 8, threshold: 20, expiry: 'Dec 2026', status: 'Low Stock' },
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

// --- Main Dashboard Component ---

const PharmacistDashboard = () => {
  const [activeTab, setActiveTab] = useState('prescriptions'); // 'prescriptions' | 'inventory'
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Pharmacy Operations</h1>
          <p className="text-slate-500 text-sm mt-1">Manage e-prescriptions, dispense medications, and monitor stock levels.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
            <ShoppingCart size={18} /> Purchase Order
          </button>
        </div>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Pending Rx" value="12" subtitle="4 urgent (STAT)" icon={FileText} color="bg-indigo-500" />
        <StatCard title="Dispensed Today" value="84" subtitle="+12% from yesterday" icon={CheckCircle2} color="bg-emerald-500" />
        <StatCard title="Low Stock Items" value="7" subtitle="Requires ordering" icon={AlertTriangle} color="bg-amber-500" />
        <StatCard title="Expiring Soon" value="3" subtitle="Within 30 days" icon={Clock} color="bg-rose-500" />
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
        
        {/* Sub-Navigation & Toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col xl:flex-row justify-between items-center gap-4">
          <div className="flex bg-slate-200/50 p-1 rounded-xl w-full xl:w-auto">
            <button 
              onClick={() => setActiveTab('prescriptions')}
              className={`flex-1 xl:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'prescriptions' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Pill size={16} /> Prescriptions
            </button>
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`flex-1 xl:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'inventory' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Package size={16} /> Stock Alerts
            </button>
          </div>

          <div className="flex items-center gap-3 w-full xl:w-auto">
            <div className="relative flex-1 xl:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder={activeTab === 'prescriptions' ? "Search Patient or Rx ID..." : "Search Medicine Name..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-white transition-colors bg-slate-50"><Filter size={18}/></button>
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-x-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'prescriptions' ? (
              <motion.div 
                key="prescriptions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="min-w-[1000px]"
              >
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 uppercase tracking-tighter text-[11px]">
                    <tr>
                      <th className="p-4 pl-8">Rx ID & Priority</th>
                      <th className="p-4">Patient Name</th>
                      <th className="p-4">Requested By</th>
                      <th className="p-4">Items</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right pr-8">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PRESCRIPTIONS.map((rx) => (
                      <tr key={rx.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="p-4 pl-8">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-slate-600">{rx.id}</span>
                            {rx.priority === 'STAT' && (
                              <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-600 text-[9px] font-black animate-pulse">STAT</span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 font-medium mt-1">Received at {rx.time}</p>
                        </td>
                        <td className="p-4 font-bold text-slate-900">{rx.patient}</td>
                        <td className="p-4 text-slate-600 font-medium">{rx.doctor}</td>
                        <td className="p-4">
                          <span className="bg-slate-100 px-2 py-1 rounded-md font-bold text-slate-600 text-xs">
                            {rx.items} Meds
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border w-max flex items-center gap-1.5 ${
                            rx.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            rx.status === 'Ready' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            rx.status === 'Dispensed' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                            'bg-blue-50 text-blue-700 border-blue-200'
                          }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                               rx.status === 'Pending' ? 'bg-amber-500' : rx.status === 'Ready' ? 'bg-emerald-500' : 'bg-blue-500'
                            }`} />
                            {rx.status}
                          </span>
                        </td>
                        <td className="p-4 text-right pr-8">
                          <div className="flex justify-end gap-2">
                            <button className="px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-sm transition-all">
                              {rx.status === 'Pending' ? 'Start' : rx.status === 'Ready' ? 'Dispense' : 'View'}
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-slate-600"><Printer size={16}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            ) : (
              <motion.div 
                key="inventory"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="min-w-[1000px]"
              >
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 uppercase tracking-tighter text-[11px]">
                    <tr>
                      <th className="p-4 pl-8">Medicine Name</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Stock Level</th>
                      <th className="p-4">Batch Expiry</th>
                      <th className="p-4">Alert Type</th>
                      <th className="p-4 text-right pr-8">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {STOCK_ALERTS.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="p-4 pl-8 font-bold text-slate-900">{item.name}</td>
                        <td className="p-4">
                          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{item.category}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col gap-1 w-32">
                             <div className="flex justify-between text-[10px] font-bold text-slate-400">
                               <span>{item.stock} Units</span>
                               <span>Threshold: {item.threshold}</span>
                             </div>
                             <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                               <div 
                                className={`h-full rounded-full ${item.stock < (item.threshold * 0.2) ? 'bg-rose-500' : 'bg-amber-500'}`} 
                                style={{ width: `${Math.min((item.stock / item.threshold) * 100, 100)}%` }}
                               />
                             </div>
                          </div>
                        </td>
                        <td className="p-4 font-medium text-slate-600">{item.expiry}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase flex items-center gap-1.5 w-max border ${
                            item.status === 'Critical' ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                          }`}>
                            <ShieldAlert size={12} /> {item.status}
                          </span>
                        </td>
                        <td className="p-4 text-right pr-8">
                          <button className="px-4 py-1.5 border border-indigo-200 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-50 transition-all">
                            Order Now
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FOOTER PAGINATION (Mock) */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center px-8">
           <p className="text-xs text-slate-500 font-medium italic">Auto-refreshing queue every 30s...</p>
           <div className="flex gap-2">
             <button className="px-3 py-1 border border-slate-200 rounded bg-white text-xs font-bold text-slate-400">Prev</button>
             <button className="px-3 py-1 border border-indigo-200 rounded bg-indigo-50 text-xs font-bold text-indigo-600">1</button>
             <button className="px-3 py-1 border border-slate-200 rounded bg-white text-xs font-bold text-slate-600">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacistDashboard;