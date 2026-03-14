import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileSignature, Search, Pill, CheckCircle2, 
  Clock, User, Stethoscope, AlertCircle, 
  ShoppingCart, PackageCheck, Printer, Check,
  Box, XCircle, FileText
} from 'lucide-react';

// --- Mock Data ---
const PRESCRIPTION_QUEUE = [
  { 
    id: 'RX-8801', patient: 'Vikram Malhotra', uhid: 'UHID-3391', age: '45y', gender: 'M',
    doctor: 'Dr. Rahul Verma', department: 'Internal Medicine', time: '10:15 AM', status: 'Pending',
    priority: 'Routine',
    medicines: [
      { id: 'm1', name: 'Amoxicillin + Clavulanate 625mg', dosage: '1-0-1', instruction: 'After Meals', duration: '5 Days', qty: 10, stock: 145 },
      { id: 'm2', name: 'Paracetamol 650mg', dosage: '1-1-1', instruction: 'After Meals', duration: '3 Days', qty: 9, stock: 850 },
      { id: 'm3', name: 'Pantoprazole 40mg', dosage: '1-0-0', instruction: 'Empty Stomach', duration: '5 Days', qty: 5, stock: 120 }
    ]
  },
  { 
    id: 'RX-8802', patient: 'Ananya Joshi', uhid: 'UHID-7721', age: '28y', gender: 'F',
    doctor: 'Dr. Priya Singh', department: 'Endocrinology', time: '10:45 AM', status: 'Pending',
    priority: 'Routine',
    medicines: [
      { id: 'm4', name: 'Levothyroxine 50mcg', dosage: '1-0-0', instruction: 'Empty Stomach', duration: '30 Days', qty: 30, stock: 12 }, // Low Stock Scenario
      { id: 'm5', name: 'Vitamin D3 60K', dosage: '1 per week', instruction: 'With Milk', duration: '4 Weeks', qty: 4, stock: 210 }
    ]
  },
  { 
    id: 'RX-8803', patient: 'David D Souza', uhid: 'UHID-2204', age: '62y', gender: 'M',
    doctor: 'Dr. Sarah Jenkins', department: 'Cardiology', time: '11:15 AM', status: 'Partial',
    priority: 'Urgent',
    medicines: [
      { id: 'm6', name: 'Atorvastatin 40mg', dosage: '0-0-1', instruction: 'After Dinner', duration: '30 Days', qty: 30, stock: 400 },
      { id: 'm7', name: 'Clopidogrel 75mg', dosage: '1-0-0', instruction: 'After Breakfast', duration: '30 Days', qty: 30, stock: 0 } // Out of Stock
    ]
  },
  { 
    id: 'RX-8804', patient: 'Smriti Irani', uhid: 'UHID-1120', age: '54y', gender: 'F',
    doctor: 'Dr. Vikram Das', department: 'Orthopedics', time: '11:30 AM', status: 'Pending',
    priority: 'Routine',
    medicines: [
      { id: 'm8', name: 'Etoricoxib 90mg', dosage: '1-0-0', instruction: 'After Meals', duration: '7 Days', qty: 7, stock: 85 },
      { id: 'm9', name: 'Calcium Carbonate + D3', dosage: '1-0-1', instruction: 'After Meals', duration: '30 Days', qty: 60, stock: 1200 }
    ]
  }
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

const PrescriptionManagement = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRxId, setActiveRxId] = useState(PRESCRIPTION_QUEUE[0].id);
  const [packedItems, setPackedItems] = useState(new Set()); // Tracks which specific medicines have been picked
  const [completedOrders, setCompletedOrders] = useState(new Set());
  const [isProcessing, setIsProcessing] = useState(false);

  const activeRx = useMemo(() => PRESCRIPTION_QUEUE.find(r => r.id === activeRxId), [activeRxId]);

  const filteredQueue = useMemo(() => {
    return PRESCRIPTION_QUEUE.filter(r => !completedOrders.has(r.id)).filter(r => {
      const matchesSearch = r.patient.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || r.status === filter || r.priority === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, completedOrders]);

  const togglePackItem = (medicineId) => {
    const newPacked = new Set(packedItems);
    if (newPacked.has(medicineId)) {
      newPacked.delete(medicineId);
    } else {
      newPacked.add(medicineId);
    }
    setPackedItems(newPacked);
  };

  const handleDispense = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      
      const newCompleted = new Set(completedOrders);
      newCompleted.add(activeRxId);
      setCompletedOrders(newCompleted);
      
      // Reset packed items for the next selection
      setPackedItems(new Set());
      setActiveRxId(null);
      
      alert(`Prescription ${activeRx.id} successfully dispensed and routed to billing.`);
    }, 1200);
  };

  // Determine button state based on packed items
  const totalItems = activeRx?.medicines.length || 0;
  let packableItemsCount = 0;
  activeRx?.medicines.forEach(m => {
    if (m.stock >= m.qty) packableItemsCount++;
  });
  
  const currentPackedCount = Array.from(packedItems).filter(id => activeRx?.medicines.some(m => m.id === id)).length;
  const isFullyPacked = currentPackedCount === packableItemsCount && currentPackedCount > 0;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dispense Prescriptions</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Review doctor orders, pick medicines, and mark prescriptions as fulfilled.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Printer size={18} /> Print Labels
          </button>
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <ShoppingCart size={18} /> Send to POS Billing
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="In Queue" value={filteredQueue.length} subtitle="Awaiting Dispensing" icon={Clock} color="bg-blue-500" />
          <StatCard title="Urgent / STAT" value={filteredQueue.filter(r => r.priority === 'Urgent').length} subtitle="Priority Orders" icon={AlertCircle} color="bg-rose-500" />
          <StatCard title="Completed Today" value={completedOrders.size + 142} subtitle="Fully Dispensed" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Stock Warnings" value="12" subtitle="Items Low/Empty" icon={Box} color="bg-amber-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Rx Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient Name or Rx ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Pending', 'Partial', 'Urgent'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Queue List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[550px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Prescriptions</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredQueue.length} Waiting</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredQueue.map(rx => {
                    const isActive = activeRxId === rx.id;
                    return (
                      <motion.button
                        key={rx.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => { setActiveRxId(rx.id); setPackedItems(new Set()); }}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            rx.priority === 'Urgent' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <FileSignature size={20}/>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{rx.patient}</h3>
                              {rx.priority === 'Urgent' && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${isActive ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600 animate-pulse'}`}>Urgent</span>}
                            </div>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{rx.medicines.length} Medicines</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{rx.doctor}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            rx.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-blue-50 text-blue-600 border-blue-200'
                          }`}>
                            {rx.status}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{rx.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>

                {filteredQueue.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <CheckCircle2 size={40} className="mx-auto mb-3 opacity-20 text-emerald-500" />
                    <p className="font-bold text-slate-600">Queue Cleared!</p>
                    <p className="text-xs mt-1">All prescriptions have been dispensed.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Dispensing Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeRx ? (
                <motion.div
                  key={activeRx.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeRx.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        }`}>
                          DIGITAL PRESCRIPTION
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeRx.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2">{activeRx.patient}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeRx.uhid} • {activeRx.age}/{activeRx.gender}</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activeRx.doctor}</span>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <div className="absolute -bottom-6 -right-6 text-white/5 font-serif italic text-9xl font-black select-none pointer-events-none rotate-12">Rx</div>
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Pick & Pack Checklist</h3>
                      <span className="text-xs font-bold px-3 py-1 bg-white border border-slate-200 rounded-lg text-slate-600 shadow-sm">
                        {currentPackedCount} / {totalItems} Packed
                      </span>
                    </div>

                    {/* Medicines Interactive List */}
                    <div className="space-y-4 mb-8">
                      {activeRx.medicines.map((med) => {
                        const isPacked = packedItems.has(med.id);
                        const isOutOfStock = med.stock === 0;
                        const isLowStock = med.stock > 0 && med.stock < med.qty;

                        return (
                          <div 
                            key={med.id} 
                            onClick={() => !isOutOfStock && togglePackItem(med.id)}
                            className={`p-5 rounded-3xl transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-2 ${
                              isPacked ? 'bg-emerald-50 border-emerald-500 shadow-sm ring-4 ring-emerald-50/50' : 
                              isOutOfStock ? 'bg-rose-50/50 border-rose-200 opacity-75 cursor-not-allowed' : 
                              isLowStock ? 'bg-white border-amber-300 hover:border-amber-400 shadow-sm' :
                              'bg-white border-slate-200 hover:border-indigo-300 shadow-sm'
                            }`}
                          >
                            <div className="flex items-start gap-4 w-full sm:w-auto">
                              {/* Checkbox Icon */}
                              <div className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                isPacked ? 'bg-emerald-500 border-emerald-500 text-white' : 
                                isOutOfStock ? 'bg-rose-100 border-rose-300 text-rose-500' :
                                'bg-slate-100 border-slate-300 text-transparent'
                              }`}>
                                {isPacked ? <Check size={14} strokeWidth={4}/> : isOutOfStock ? <XCircle size={16}/> : <Check size={14}/>}
                              </div>
                              
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className={`font-black text-base ${isPacked ? 'text-emerald-900' : isOutOfStock ? 'text-rose-900 line-through' : 'text-slate-900'}`}>
                                    {med.name}
                                  </h4>
                                  {isOutOfStock && <span className="text-[9px] font-black uppercase text-rose-600 bg-rose-100 px-1.5 py-0.5 rounded border border-rose-200 tracking-wider">Out of Stock</span>}
                                </div>
                                
                                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                  <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                                    isPacked ? 'bg-emerald-100/50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                                  }`}>
                                    {med.dosage}
                                  </span>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                    isPacked ? 'bg-emerald-100/50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                                  }`}>
                                    {med.instruction}
                                  </span>
                                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1 ml-2">
                                    <Clock size={12}/> {med.duration}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            {/* Stock & Quantity Requirements */}
                            <div className="w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-200/60 sm:pl-6 shrink-0 flex flex-row sm:flex-col items-center sm:items-end justify-between">
                              <div className="text-left sm:text-right">
                                <p className={`text-[10px] font-black uppercase tracking-widest mb-0.5 ${isPacked ? 'text-emerald-600/70' : 'text-slate-400'}`}>Dispense Qty</p>
                                <p className={`text-xl font-black ${isPacked ? 'text-emerald-700' : 'text-slate-800'}`}>{med.qty} <span className={`text-xs ${isPacked ? 'text-emerald-600/70' : 'text-slate-500'}`}>Units</span></p>
                              </div>
                              
                              {/* Stock Level Warning */}
                              {isOutOfStock ? null : isLowStock ? (
                                <span className="flex items-center gap-1 text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded mt-2 uppercase border border-amber-200">
                                  <AlertCircle size={12}/> Stock: {med.stock}
                                </span>
                              ) : (
                                <span className={`text-[10px] font-bold mt-2 ${isPacked ? 'text-emerald-600' : 'text-slate-400'}`}>In Stock: {med.stock}</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action Area */}
                    <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                      
                      <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2 sm:col-span-1">
                        Hold / Out of Stock
                      </button>
                      
                      <button 
                        onClick={handleDispense} 
                        disabled={isProcessing || currentPackedCount === 0}
                        className={`py-4 rounded-2xl font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2 sm:col-span-2 ${
                          isFullyPacked 
                          ? 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700' 
                          : 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700 disabled:bg-slate-300 disabled:shadow-none disabled:text-slate-500'
                        }`}
                      >
                        {isProcessing ? (
                          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : isFullyPacked ? (
                          <><PackageCheck size={18}/> Mark Fully Dispensed</>
                        ) : (
                          <><PackageCheck size={18}/> Dispense Partial Order</>
                        )}
                      </button>

                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileText size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Prescription Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a prescription from the queue to pick medicines and mark them as dispensed.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrescriptionManagement;