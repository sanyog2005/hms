import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ClipboardList, Search, Filter, AlertCircle, 
  CheckCircle2, Clock, User, Stethoscope, 
  TestTube, Activity, ChevronRight, FileSignature,
  Syringe, Info, X
} from 'lucide-react';

// --- Mock Data ---
const INCOMING_ORDERS = [
  { 
    id: 'ORD-9901', patient: 'Vikram Malhotra', uhid: 'UHID-3391', 
    source: 'Surgical ICU (Bed 04)', doctor: 'Dr. Rahul Verma', priority: 'STAT', 
    requestedAt: 'Today, 09:15 AM', status: 'Unaccepted',
    clinicalNotes: 'Post-op day 1. Check for infection markers and electrolyte imbalance.',
    tests: [
      { name: 'Complete Blood Count (CBC)', sample: 'EDTA (Purple)', department: 'Hematology' },
      { name: 'Comprehensive Metabolic Panel', sample: 'SST (Gold)', department: 'Biochemistry' },
      { name: 'Procalcitonin (PCT)', sample: 'SST (Gold)', department: 'Immunology' }
    ]
  },
  { 
    id: 'ORD-9902', patient: 'Ananya Joshi', uhid: 'UHID-7721', 
    source: 'OPD (Neurology)', doctor: 'Dr. Priya Singh', priority: 'Routine', 
    requestedAt: 'Today, 10:30 AM', status: 'Unaccepted',
    clinicalNotes: 'Routine annual checkup. Patient is fasting for 12 hours.',
    tests: [
      { name: 'Lipid Profile', sample: 'SST (Gold)', department: 'Biochemistry' },
      { name: 'Fasting Blood Sugar (FBS)', sample: 'Fluoride (Grey)', department: 'Biochemistry' },
      { name: 'Thyroid Panel (T3, T4, TSH)', sample: 'SST (Gold)', department: 'Endocrinology' }
    ]
  },
  { 
    id: 'ORD-9903', patient: 'David D Souza', uhid: 'UHID-2204', 
    source: 'General Ward (Bed 12)', doctor: 'Dr. Sarah Jenkins', priority: 'Urgent', 
    requestedAt: 'Today, 11:45 AM', status: 'Unaccepted',
    clinicalNotes: 'Fever of unknown origin. Rule out malaria/dengue.',
    tests: [
      { name: 'Malarial Parasite (MP) Smear', sample: 'EDTA (Purple)', department: 'Hematology' },
      { name: 'Dengue NS1 Antigen', sample: 'SST (Gold)', department: 'Serology' },
      { name: 'Urine Routine & Microscopy', sample: 'Sterile Container', department: 'Clinical Pathology' }
    ]
  },
  { 
    id: 'ORD-9904', patient: 'Smriti Irani', uhid: 'UHID-1120', 
    source: 'OPD (Orthopedics)', doctor: 'Dr. Vikram Das', priority: 'Routine', 
    requestedAt: 'Today, 12:10 PM', status: 'Unaccepted',
    clinicalNotes: 'Joint pain and morning stiffness.',
    tests: [
      { name: 'Rheumatoid Factor (RA)', sample: 'SST (Gold)', department: 'Immunology' },
      { name: 'C-Reactive Protein (CRP)', sample: 'SST (Gold)', department: 'Immunology' },
      { name: 'Serum Uric Acid', sample: 'SST (Gold)', department: 'Biochemistry' }
    ]
  },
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

const TestRequests = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReqId, setActiveReqId] = useState(INCOMING_ORDERS[0].id);
  const [isAccepting, setIsAccepting] = useState(false);
  const [acceptedOrders, setAcceptedOrders] = useState([]);

  const activeReq = useMemo(() => INCOMING_ORDERS.find(s => s.id === activeReqId), [activeReqId]);

  // Filter out orders that have already been accepted
  const filteredRequests = useMemo(() => {
    return INCOMING_ORDERS.filter(req => !acceptedOrders.includes(req.id)).filter(s => {
      const matchesSearch = s.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || s.priority === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, acceptedOrders]);

  const handleAcceptOrder = (e) => {
    e.preventDefault();
    setIsAccepting(true);
    setTimeout(() => {
      setIsAccepting(false);
      setAcceptedOrders([...acceptedOrders, activeReqId]);
      setActiveReqId(null);
      alert(`Order ${activeReq.id} accepted. Barcodes generated and sent to collection queue.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Lab Order Requests</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Review incoming physician orders, verify clinical requirements, and accept tests into the lab.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <ClipboardList size={18} /> View Active Collection Queue
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="New Orders" value={filteredRequests.length} subtitle="Requires Review" icon={FileSignature} color="bg-blue-500" />
          <StatCard title="STAT Priority" value={filteredRequests.filter(r => r.priority === 'STAT').length} subtitle="Immediate Action" icon={AlertCircle} color="bg-rose-500" />
          <StatCard title="Accepted Today" value={acceptedOrders.length + 84} subtitle="Sent to Collection" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Avg. Intake Time" value="4m 12s" subtitle="Order to Acceptance" icon={Clock} color="bg-indigo-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Order Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient Name or Order ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'STAT', 'Urgent', 'Routine'].map(t => (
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
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Incoming Orders Inbox</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredRequests.length} Pending</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredRequests.map(req => {
                    const isActive = activeReqId === req.id;
                    return (
                      <motion.button
                        key={req.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveReqId(req.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            req.priority === 'STAT' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <FileSignature size={20}/>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{req.patient}</h3>
                              {req.priority === 'STAT' && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${isActive ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600 animate-pulse'}`}>STAT</span>}
                            </div>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{req.tests.length} Tests Requested</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{req.doctor}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            req.priority === 'STAT' ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                            req.priority === 'Urgent' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}>
                            {req.priority}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{req.requestedAt.split(', ')[1]}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
                
                {/* Empty State */}
                {filteredRequests.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <CheckCircle2 size={40} className="mx-auto mb-3 opacity-20 text-emerald-500" />
                    <p className="font-bold text-slate-600">Inbox Zero!</p>
                    <p className="text-xs mt-1">All current test orders have been accepted.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Order Review Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeReq ? (
                <motion.div
                  key={activeReq.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeReq.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        }`}>
                          LABORATORY ORDER
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeReq.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2">{activeReq.patient}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeReq.uhid}</span>
                         <span className="flex items-center gap-1.5"><Activity size={16} className="text-slate-500"/> {activeReq.source}</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activeReq.doctor}</span>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <TestTube size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* Clinical Details */}
                    <div className="flex items-start gap-3 bg-amber-50 p-4 rounded-2xl border border-amber-200 mb-6 shadow-sm">
                      <Info size={20} className="text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Doctor's Clinical Notes / Indication</p>
                        <p className="text-sm text-amber-900 font-medium leading-relaxed">"{activeReq.clinicalNotes}"</p>
                      </div>
                    </div>

                    {/* Tests Requested Breakdown */}
                    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm mb-8">
                      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Tests & Vials Required</h3>
                        <span className="text-xs font-bold text-slate-500">{activeReq.tests.length} Items</span>
                      </div>
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                          <tr>
                            <th className="px-6 py-3">Test Name & Dept</th>
                            <th className="px-6 py-3">Sample Container (Vacutainer)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeReq.tests.map((test, idx) => (
                            <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="px-6 py-4">
                                <p className="font-bold text-slate-800">{test.name}</p>
                                <p className="text-[10px] font-black text-indigo-500 uppercase mt-0.5">{test.department}</p>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <Syringe size={14} className="text-slate-400"/>
                                  <span className="font-bold text-slate-700">{test.sample}</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Action Area */}
                    <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2 sm:col-span-1">
                        Reject / Query
                      </button>
                      
                      <button 
                        onClick={handleAcceptOrder} 
                        disabled={isAccepting}
                        className="py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 disabled:shadow-none sm:col-span-2"
                      >
                        {isAccepting ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <><CheckCircle2 size={18}/> Accept Order & Generate Barcodes</>
                        )}
                      </button>
                    </div>

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileSignature size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Order Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a pending test request from the inbox to review details and accept it into the lab queue.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TestRequests;