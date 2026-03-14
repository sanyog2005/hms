import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Microscope, FlaskConical, TestTube2, Droplets, 
  Search, Filter, CheckCircle2, AlertCircle, 
  Clock, ArrowRight, Activity, Printer, 
  User, Calendar, FileText, ChevronRight
} from 'lucide-react';

// --- Mock Data ---
const LAB_QUEUE = [
  { 
    id: 'LAB-2026-881', patient: 'Vikram Malhotra', uhid: 'UHID-3391', 
    testName: 'Complete Blood Count (CBC)', category: 'Hematology', priority: 'STAT', 
    status: 'Awaiting Report', time: '10:15 AM', doctor: 'Dr. Rahul Verma',
    specimen: 'Whole Blood (EDTA)',
    parameters: [
      { name: 'Hemoglobin (Hb)', unit: 'g/dL', ref: '13.0 - 17.0', value: '' },
      { name: 'WBC Count', unit: 'thou/µL', ref: '4.0 - 11.0', value: '' },
      { name: 'Platelet Count', unit: 'thou/µL', ref: '150 - 400', value: '' }
    ]
  },
  { 
    id: 'LAB-2026-882', patient: 'Ananya Joshi', uhid: 'UHID-7721', 
    testName: 'Lipid Profile', category: 'Biochemistry', priority: 'Routine', 
    status: 'Pending Collection', time: '10:45 AM', doctor: 'Dr. Priya Singh',
    specimen: 'Serum (SST)', requirements: '12-hour fasting required.'
  },
  { 
    id: 'LAB-2026-883', patient: 'David D Souza', uhid: 'UHID-2204', 
    testName: 'HbA1c', category: 'Biochemistry', priority: 'Routine', 
    status: 'Processing', time: '11:00 AM', doctor: 'Dr. Sarah Jenkins',
    specimen: 'Whole Blood (EDTA)', analyzer: 'Cobas Integra 400'
  },
  { 
    id: 'LAB-2026-884', patient: 'Sarah Williams', uhid: 'UHID-1056', 
    testName: 'Thyroid Panel (T3, T4, TSH)', category: 'Endocrinology', priority: 'Urgent', 
    status: 'Awaiting Report', time: '09:30 AM', doctor: 'Dr. Sarah Jenkins',
    specimen: 'Serum (SST)',
    parameters: [
      { name: 'TSH', unit: 'mIU/L', ref: '0.4 - 4.0', value: '' },
      { name: 'Free T4', unit: 'ng/dL', ref: '0.8 - 1.8', value: '' }
    ]
  },
  { 
    id: 'LAB-2026-885', patient: 'Rajesh Kumar', uhid: 'UHID-8842', 
    testName: 'Urinalysis Routine', category: 'Clinical Pathology', priority: 'Routine', 
    status: 'Pending Collection', time: '12:15 PM', doctor: 'Dr. Vikram Das',
    specimen: 'Urine (Sterile Container)'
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

const LabTechnicianDashboard = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTestId, setActiveTestId] = useState(LAB_QUEUE[0].id);
  const [isProcessing, setIsProcessing] = useState(false);

  const activeTest = useMemo(() => LAB_QUEUE.find(t => t.id === activeTestId), [activeTestId]);

  const filteredQueue = useMemo(() => {
    return LAB_QUEUE.filter(t => {
      const matchesSearch = t.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.testName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || t.status === filter || t.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  const handleAction = (actionName) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`${actionName} completed for ${activeTest.id}.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 max-w-[1500px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Pathology Laboratory</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage sample collections, analyzer tracking, and clinical reporting.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Printer size={18} /> Print Barcodes
          </button>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="To Collect" value="12" subtitle="Samples Pending" icon={TestTube2} color="bg-rose-500" />
          <StatCard title="In Analyzer" value="08" subtitle="Currently Processing" icon={Activity} color="bg-amber-500" />
          <StatCard title="Reports Pending" value="15" subtitle="Requires Verification" icon={FileText} color="bg-indigo-500" />
          <StatCard title="Completed Today" value="142" subtitle="Published Reports" icon={CheckCircle2} color="bg-emerald-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Test Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient, UHID, or Test..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Pending Collection', 'Processing', 'Awaiting Report'].map(t => (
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
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Test Queue</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredQueue.length} Active</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredQueue.map(req => {
                    const isActive = activeTestId === req.id;
                    return (
                      <motion.button
                        key={req.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveTestId(req.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            req.status === 'Pending Collection' ? 'bg-rose-50 text-rose-600' : 
                            req.status === 'Processing' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                          }`}>
                            {req.status === 'Pending Collection' ? <TestTube2 size={20}/> : req.status === 'Processing' ? <Activity size={20}/> : <FileText size={20}/>}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{req.patient}</h3>
                              {req.priority === 'STAT' && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${isActive ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600 animate-pulse'}`}>STAT</span>}
                            </div>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{req.testName}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{req.id} • {req.category}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            req.status === 'Pending Collection' ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                            req.status === 'Processing' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-blue-50 text-blue-600 border-blue-200'
                          }`}>
                            {req.status.split(' ')[0]}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{req.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeTest ? (
                <motion.div
                  key={activeTest.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeTest.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        }`}>
                          {activeTest.category}
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeTest.id}</span>
                      </div>
                      
                      <h2 className="text-2xl font-black mb-1">{activeTest.testName}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeTest.patient} ({activeTest.uhid})</span>
                         <span className="flex items-center gap-1.5"><Activity size={16} className="text-slate-500"/> {activeTest.doctor}</span>
                      </div>
                    </div>
                    <FlaskConical size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* STATE 1: PENDING COLLECTION */}
                    {activeTest.status === 'Pending Collection' && (
                      <div className="flex-1 flex flex-col">
                        <div className="bg-white border border-slate-200 p-6 rounded-3xl mb-8 shadow-sm">
                          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Droplets className="text-indigo-600" size={18} /> Specimen Requirements
                          </h3>
                          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-indigo-500">
                               <TestTube2 size={24} />
                             </div>
                             <div>
                               <p className="font-bold text-slate-900">{activeTest.specimen}</p>
                               <p className="text-xs text-slate-500 mt-0.5">Generate barcode and attach to vial before collection.</p>
                             </div>
                          </div>
                          {activeTest.requirements && (
                            <div className="mt-4 flex items-start gap-3 bg-amber-50 p-4 rounded-xl border border-amber-100">
                              <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Pre-analytical Note</p>
                                <p className="text-sm text-amber-900 font-medium">{activeTest.requirements}</p>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="mt-auto grid grid-cols-2 gap-4">
                          <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                            <Printer size={18} /> Print Barcode
                          </button>
                          <button 
                            onClick={() => handleAction('Sample Collection')} disabled={isProcessing}
                            className="py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><CheckCircle2 size={18}/> Mark Collected</>}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STATE 2: PROCESSING IN ANALYZER */}
                    {activeTest.status === 'Processing' && (
                      <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-6 animate-pulse">
                          <Microscope size={48} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-2">Sample Processing</h3>
                        <p className="text-slate-500 text-sm max-w-sm mb-8">This sample is currently loaded in <span className="font-bold text-slate-700">{activeTest.analyzer}</span>. Awaiting bidirectional sync.</p>
                        
                        <button 
                          onClick={() => handleAction('Manual Override')} disabled={isProcessing}
                          className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all"
                        >
                          Manual Result Entry (Override)
                        </button>
                      </div>
                    )}

                    {/* STATE 3: AWAITING REPORT (RESULT ENTRY) */}
                    {activeTest.status === 'Awaiting Report' && (
                      <div className="flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-4 px-2">
                          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                            <FileText className="text-indigo-600" size={18} /> Enter Parameters
                          </h3>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm mb-6">
                          <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                              <tr>
                                <th className="px-6 py-4">Parameter</th>
                                <th className="px-6 py-4">Result Value</th>
                                <th className="px-6 py-4 text-right">Reference Range</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {activeTest.parameters?.map((param, idx) => (
                                <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4 font-bold text-slate-800">{param.name}</td>
                                  <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                      <input 
                                        type="text" placeholder="Value"
                                        className="w-24 p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 font-bold text-slate-900 transition-all"
                                      />
                                      <span className="text-xs text-slate-400 font-bold">{param.unit}</span>
                                    </div>
                                  </td>
                                  <td className="px-6 py-4 text-right text-xs font-mono text-slate-500">
                                    {param.ref}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-auto">
                          <button 
                            onClick={() => handleAction('Report Verification')} disabled={isProcessing}
                            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><CheckCircle2 size={18}/> Verify & Publish Report</>}
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <Microscope size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Test Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a test from the queue to manage collection or enter reports.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LabTechnicianDashboard;