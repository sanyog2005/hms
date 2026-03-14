import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pill, Search, Download, Calendar, 
  Stethoscope, ShoppingCart, Clock, 
  CheckCircle2, AlertCircle, Share2, 
  FileSignature, ChevronRight, Info, ShieldCheck
} from 'lucide-react';

// --- Mock Data ---
const PRESCRIPTIONS = [
  { 
    id: 'RX-2026-092', doctor: 'Dr. Rahul Verma', department: 'Neurology',
    date: 'Mar 14, 2026', status: 'Active', diagnosis: 'Migraine Management',
    notes: 'Avoid bright lights and loud noises during an episode. Drink plenty of water.',
    medicines: [
      { name: 'Sumatriptan 50mg', dosage: '1-0-0', timing: 'When required (SOS)', duration: 'As needed', type: 'Tablet' },
      { name: 'Naproxen 500mg', dosage: '1-0-1', timing: 'After Meals', duration: '3 Days', type: 'Tablet' },
      { name: 'Pantoprazole 40mg', dosage: '1-0-0', timing: 'Empty Stomach', duration: '5 Days', type: 'Capsule' }
    ]
  },
  { 
    id: 'RX-2026-085', doctor: 'Dr. Sarah Jenkins', department: 'Cardiology',
    date: 'Feb 10, 2026', status: 'Active', diagnosis: 'Mild Hypertension',
    notes: 'Monitor blood pressure weekly. Reduce salt intake.',
    medicines: [
      { name: 'Amlodipine 5mg', dosage: '1-0-0', timing: 'After Breakfast', duration: '30 Days', type: 'Tablet', refillNeeded: true },
      { name: 'Atorvastatin 20mg', dosage: '0-0-1', timing: 'After Dinner', duration: '30 Days', type: 'Tablet', refillNeeded: true }
    ]
  },
  { 
    id: 'RX-2025-442', doctor: 'Dr. Priya Singh', department: 'General Medicine',
    date: 'Nov 22, 2025', status: 'Completed', diagnosis: 'Viral Infection',
    notes: 'Complete the full course of antibiotics even if you feel better.',
    medicines: [
      { name: 'Amoxicillin 500mg', dosage: '1-0-1', timing: 'After Meals', duration: '5 Days', type: 'Capsule' },
      { name: 'Paracetamol 650mg', dosage: '1-1-1', timing: 'After Meals', duration: '3 Days', type: 'Tablet' },
      { name: 'Cough Syrup (Dextromethorphan)', dosage: '10ml', timing: 'Night', duration: '5 Days', type: 'Syrup' }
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
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const PatientPrescriptions = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRxId, setActiveRxId] = useState(PRESCRIPTIONS[0].id);
  const [isOrdering, setIsOrdering] = useState(false);

  const activeRx = useMemo(() => PRESCRIPTIONS.find(r => r.id === activeRxId), [activeRxId]);

  const filteredRx = useMemo(() => {
    return PRESCRIPTIONS.filter(r => {
      const matchesSearch = r.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.doctor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || r.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  // Derived KPIs
  const activeMedsCount = PRESCRIPTIONS.filter(r => r.status === 'Active').reduce((sum, r) => sum + r.medicines.length, 0);
  const refillCount = PRESCRIPTIONS.flatMap(r => r.medicines).filter(m => m.refillNeeded).length;

  const handleOrderPharmacy = () => {
    setIsOrdering(true);
    setTimeout(() => {
      setIsOrdering(false);
      alert(`Prescription ${activeRx.id} has been securely forwarded to the In-House Pharmacy for delivery.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Prescriptions</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Review your medications, dosage instructions, and order refills easily.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <ShoppingCart size={18} /> Order All Active Meds
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Active Medications" value={`0${activeMedsCount}`} subtitle="Currently taking" icon={Pill} color="bg-indigo-500" />
          <StatCard title="Refills Needed" value={`0${refillCount}`} subtitle="Running low" icon={AlertCircle} color={refillCount > 0 ? "bg-amber-500" : "bg-slate-400"} />
          <StatCard title="Past Prescriptions" value="12" subtitle="Historical records" icon={FileSignature} color="bg-blue-500" />
          <StatCard title="Adherence Rate" value="98%" subtitle="Based on refills" icon={CheckCircle2} color="bg-emerald-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Prescription List (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search by condition or doctor..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Active', 'Completed'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Ledger List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Digital Prescriptions</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredRx.length} Records</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredRx.map(rx => {
                    const isActive = activeRxId === rx.id;
                    const isCurrent = rx.status === 'Active';

                    return (
                      <motion.button
                        key={rx.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveRxId(rx.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            isCurrent ? 'bg-indigo-50 text-indigo-500' : 'bg-slate-100 text-slate-400'
                          }`}>
                            <FileSignature size={20}/>
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{rx.diagnosis}</h3>
                            <p className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{rx.doctor}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{rx.date}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            isCurrent ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}>
                            {rx.status}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Prescription Viewer (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeRx ? (
                <motion.div
                  key={activeRx.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  
                  {/* Rx Header */}
                  <div className={`p-8 text-white relative overflow-hidden shrink-0 ${activeRx.status === 'Active' ? 'bg-indigo-900' : 'bg-slate-800'}`}>
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeRx.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-white/10 text-slate-300 border-white/20'
                          }`}>
                            {activeRx.status} PRESCRIPTION
                          </span>
                          <span className="text-sm font-mono text-white/50">{activeRx.id}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1 leading-tight pr-8">{activeRx.diagnosis}</h2>
                        <p className="text-sm font-medium flex items-center gap-2 mt-2 text-white/80">
                           <Stethoscope size={14}/> {activeRx.doctor} • {activeRx.department}
                        </p>
                      </div>
                      <div className="text-right">
                         <p className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-1 flex items-center justify-end gap-1"><Calendar size={12}/> Issued On</p>
                         <p className="text-lg font-bold text-white/90">{activeRx.date}</p>
                      </div>
                    </div>
                    {/* Background Rx Graphic */}
                    <div className="absolute -bottom-6 -right-6 text-white/5 font-serif italic text-9xl font-black select-none pointer-events-none rotate-12">Rx</div>
                  </div>

                  {/* Toolbar */}
                  <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center px-8">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <ShieldCheck size={16} className="text-emerald-500"/> Digitally Signed
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-100 shadow-sm transition-colors" title="Share">
                        <Share2 size={16} />
                      </button>
                      <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-2">
                        <Download size={14} /> Download PDF
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col p-8 overflow-y-auto bg-white">
                    
                    {/* Doctor's Advice Note */}
                    {activeRx.notes && (
                      <div className="bg-amber-50 border border-amber-100 p-5 rounded-2xl mb-8 flex items-start gap-3">
                         <Info className="text-amber-500 shrink-0 mt-0.5" size={20}/>
                         <div>
                           <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Doctor's Advice & Instructions</p>
                           <p className="text-sm font-medium text-amber-900 leading-relaxed">{activeRx.notes}</p>
                         </div>
                      </div>
                    )}

                    <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                       <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Prescribed Medicines</h3>
                       <span className="text-xs font-bold text-slate-500">{activeRx.medicines.length} Items</span>
                    </div>

                    {/* Patient-Friendly Medicines List */}
                    <div className="space-y-4 mb-8">
                      {activeRx.medicines.map((med, idx) => (
                        <div key={idx} className={`p-5 rounded-3xl border-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                          med.refillNeeded ? 'bg-rose-50/30 border-rose-200' : 'bg-slate-50 border-slate-100 hover:border-indigo-100'
                        }`}>
                          <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-xl shadow-sm mt-0.5 ${med.type === 'Syrup' ? 'bg-amber-100 text-amber-600' : 'bg-white text-indigo-500'}`}>
                              <Pill size={20}/>
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-slate-900 text-base">{med.name}</h4>
                                {med.refillNeeded && <span className="text-[9px] font-black uppercase text-rose-600 bg-rose-100 px-1.5 py-0.5 rounded border border-rose-200 tracking-wider animate-pulse">Refill Needed</span>}
                              </div>
                              
                              <div className="flex flex-wrap items-center gap-3 mt-2">
                                {/* Translating clinical dosage to friendly UI */}
                                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-1 rounded border border-indigo-100">
                                  Dosage: {med.dosage}
                                </span>
                                <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                                  <Clock size={12} className="text-slate-400"/> {med.timing}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="w-full sm:w-auto mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-200 sm:pl-6 shrink-0 text-left sm:text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Duration</p>
                            <p className="text-lg font-black text-slate-800">{med.duration.split(' ')[0]} <span className="text-xs text-slate-500 font-medium">{med.duration.split(' ').slice(1).join(' ')}</span></p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Quick Actions (Order to Pharmacy) */}
                    {activeRx.status === 'Active' && (
                      <div className="mt-auto pt-6 border-t border-slate-100">
                        <button 
                          onClick={handleOrderPharmacy} disabled={isOrdering}
                          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          {isOrdering ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><ShoppingCart size={18}/> Order Home Delivery via Pharmacy</>}
                        </button>
                        <p className="text-center text-[10px] font-bold text-slate-400 mt-3 uppercase tracking-widest">Medicines will be dispatched from the hospital pharmacy</p>
                      </div>
                    )}

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileSignature size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Prescription Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a prescription from the left to view medication details and instructions.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PatientPrescriptions;